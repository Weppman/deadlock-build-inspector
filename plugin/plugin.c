/* The OBS plugin. It starts the item reader (app/live.py) together with OBS, stops it with OBS,
 * and adds the sidebar to the Docks menu. Recognising the items happens in the item reader, so
 * a problem there can never freeze or crash OBS.
 *
 * Installed, the folder looks like this:
 *   build-inspector/bin/64bit/build-inspector.dll   this file
 *   build-inspector/data/app/                       the item reader and the sidebar
 *   build-inspector/data/python/                    Python, only for the item reader
 *
 * OBS functions are looked up while running, so one file works with several versions of OBS.
 */
#include <shlobj.h>
#include <stdarg.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <windows.h>

#define EXPORT __declspec(dllexport)
#define COUNT(list) (sizeof(list) / sizeof((list)[0]))
#define OLDEST_OBS (28u << 24) /* OBS refuses a plugin that says it needs a newer OBS */
#define LOG_WARNING 200
#define LOG_INFO 300

#define TITLE "Build Inspector"
#define OLD_TITLE "Item Finder"
#define PAGE "/dock/dock.html"
#define DOCK_ID "7c1f0a52d6b94e3c8f2ab90d35e6471b" /* lua/dock.lua uses the same one */

/* ---- OBS functions ------------------------------------------------------------------- */

typedef struct obs_module obs_module_t;
typedef struct obs_data obs_data_t;
typedef struct obs_data_array obs_data_array_t;
typedef struct config_data config_t;

static struct {
	void (*blog)(int level, const char *format, ...);
	const char *(*config_get_string)(config_t *, const char *section, const char *name);
	void (*config_set_string)(config_t *, const char *section, const char *name, const char *value);
	obs_data_t *(*data_create)(void);
	obs_data_t *(*data_from_json)(const char *json);
	const char *(*data_to_json)(obs_data_t *);
	void (*data_release)(obs_data_t *);
	const char *(*data_get_string)(obs_data_t *, const char *name);
	void (*data_set_string)(obs_data_t *, const char *name, const char *value);
	obs_data_array_t *(*data_get_array)(obs_data_t *, const char *name);
	void (*data_set_array)(obs_data_t *, const char *name, obs_data_array_t *);
	obs_data_array_t *(*array_create)(void);
	size_t (*array_count)(obs_data_array_t *);
	obs_data_t *(*array_item)(obs_data_array_t *, size_t index);
	size_t (*array_push_back)(obs_data_array_t *, obs_data_t *);
	void (*array_release)(obs_data_array_t *);
	config_t *(*user_config)(void);
	void (*add_tools_menu_item)(const char *name, void (*callback)(void *), void *);
} obs;

static bool find_function(const wchar_t *library, const char *name, void *where)
{
	HMODULE module = GetModuleHandleW(library);
	FARPROC function = module ? GetProcAddress(module, name) : NULL;
	memcpy(where, &function, sizeof(function));
	return function != NULL;
}

static bool find_obs_functions(void)
{
	const wchar_t *core = L"obs.dll", *frontend = L"obs-frontend-api.dll";
	/* OBS 31 moved the list of sidebars to another settings file. */
	bool config = find_function(frontend, "obs_frontend_get_user_config", &obs.user_config) ||
		      find_function(frontend, "obs_frontend_get_global_config", &obs.user_config);
	return find_function(core, "blog", &obs.blog) && config &&
	       find_function(core, "config_get_string", &obs.config_get_string) &&
	       find_function(core, "config_set_string", &obs.config_set_string) &&
	       find_function(core, "obs_data_create", &obs.data_create) &&
	       find_function(core, "obs_data_create_from_json", &obs.data_from_json) &&
	       find_function(core, "obs_data_get_json", &obs.data_to_json) &&
	       find_function(core, "obs_data_release", &obs.data_release) &&
	       find_function(core, "obs_data_get_string", &obs.data_get_string) &&
	       find_function(core, "obs_data_set_string", &obs.data_set_string) &&
	       find_function(core, "obs_data_get_array", &obs.data_get_array) &&
	       find_function(core, "obs_data_set_array", &obs.data_set_array) &&
	       find_function(core, "obs_data_array_create", &obs.array_create) &&
	       find_function(core, "obs_data_array_count", &obs.array_count) &&
	       find_function(core, "obs_data_array_item", &obs.array_item) &&
	       find_function(core, "obs_data_array_push_back", &obs.array_push_back) &&
	       find_function(core, "obs_data_array_release", &obs.array_release) &&
	       find_function(frontend, "obs_frontend_add_tools_menu_item", &obs.add_tools_menu_item);
}

/* ---- Folders ------------------------------------------------------------------------- */

static wchar_t data_folder[MAX_PATH];   /* ...\build-inspector\data */
static wchar_t runtime_folder[MAX_PATH]; /* where the log goes: the plugin's folder is read-only */
static HINSTANCE this_dll;

static bool join(wchar_t *result, const wchar_t *folder, const wchar_t *rest)
{
	int length = _snwprintf(result, MAX_PATH, L"%ls%ls", folder, rest);
	return length > 0 && length < MAX_PATH;
}

static bool find_folders(void)
{
	wchar_t path[MAX_PATH], local[MAX_PATH];
	DWORD length = GetModuleFileNameW(this_dll, path, MAX_PATH);
	if (!length || length >= MAX_PATH) {
		return false;
	}
	for (int i = 0; i < 3; i++) { /* go up from bin\64bit\build-inspector.dll */
		wchar_t *end = wcsrchr(path, L'\\');
		if (!end) {
			return false;
		}
		*end = 0;
	}
	if (FAILED(SHGetFolderPathW(NULL, CSIDL_LOCAL_APPDATA, NULL, 0, local))) {
		return false;
	}
	if (!join(data_folder, path, L"\\data") || !join(runtime_folder, local, L"\\DeadlockItemFinder\\runtime")) {
		return false;
	}
	int made = SHCreateDirectoryExW(NULL, runtime_folder, NULL);
	return made == ERROR_SUCCESS || made == ERROR_ALREADY_EXISTS || made == ERROR_FILE_EXISTS;
}

/* ---- The item reader ----------------------------------------------------------------- */

static HANDLE reader;
static wchar_t stop_file[MAX_PATH];

static void start_reader(void)
{
	wchar_t python[MAX_PATH], app[MAX_PATH], name[64], command[4 * MAX_PATH];
	_snwprintf(name, COUNT(name), L"\\live-%lu-%llu.stop", GetCurrentProcessId(), GetTickCount64());
	if (!join(stop_file, runtime_folder, name) || !join(python, data_folder, L"\\python\\python.exe") ||
	    !join(app, data_folder, L"\\app")) {
		return;
	}
	_snwprintf(command, COUNT(command), L"\"%ls\" \"%ls\\run_in_background.py\" %lu \"%ls\"", python, app,
		   GetCurrentProcessId(), stop_file);
	command[COUNT(command) - 1] = 0;

	STARTUPINFOW start = {.cb = sizeof(start)};
	PROCESS_INFORMATION process;
	/* Below normal, so the game always goes first. */
	DWORD flags = CREATE_NO_WINDOW | BELOW_NORMAL_PRIORITY_CLASS;
	if (!CreateProcessW(python, command, NULL, NULL, FALSE, flags, NULL, app, &start, &process)) {
		obs.blog(LOG_WARNING, "[Build Inspector] The item reader did not start (Windows error %lu).",
			 GetLastError());
		return;
	}
	CloseHandle(process.hThread);
	reader = process.hProcess;
	obs.blog(LOG_INFO, "[Build Inspector] Started. Its log is in %ls.", runtime_folder);
}

/* Ask it to stop. It first tells the viewers to hide the items, and then closes by itself. */
static void stop_reader(void)
{
	if (!reader) {
		return;
	}
	if (WaitForSingleObject(reader, 0) == WAIT_TIMEOUT) {
		HANDLE file = CreateFileW(stop_file, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, 0, NULL);
		if (file != INVALID_HANDLE_VALUE) {
			CloseHandle(file);
		}
	}
	CloseHandle(reader);
	reader = NULL;
}

static void restart_reader(void *unused)
{
	(void)unused;
	stop_reader();
	start_reader(); /* the new one waits until the old one has closed */
}

/* ---- The sidebar --------------------------------------------------------------------- */

/* The sidebar's address: the folder as a file:/// link. */
static bool make_link(char *link, size_t size)
{
	char folder[3 * MAX_PATH];
	if (!WideCharToMultiByte(CP_UTF8, 0, data_folder, -1, folder, sizeof(folder), NULL, NULL)) {
		return false;
	}
	size_t used = (size_t)snprintf(link, size, "file:///");
	for (const unsigned char *c = (const unsigned char *)folder; *c; c++) {
		if (used + sizeof("/app" PAGE) + 4 > size) {
			return false;
		}
		bool plain = (*c >= 'a' && *c <= 'z') || (*c >= 'A' && *c <= 'Z') || (*c >= '0' && *c <= '9');
		if (*c == '\\') {
			link[used++] = '/';
		} else if (plain || strchr("-._~/:", *c)) {
			link[used++] = (char)*c;
		} else {
			used += (size_t)snprintf(link + used, size - used, "%%%02X", *c);
		}
	}
	strcpy(link + used, "/app" PAGE);
	return true;
}

/* Also recognises the sidebar of the script version, in any folder. */
static bool is_our_dock(obs_data_t *dock)
{
	const char *title = obs.data_get_string(dock, "title");
	const char *url = obs.data_get_string(dock, "url");
	size_t length = strlen(url), end = strlen(PAGE);
	bool our_title = !_stricmp(title, TITLE) || !_stricmp(title, OLD_TITLE);
	bool our_page = length >= end && !_stricmp(url + length - end, PAGE);
	return !strcmp(obs.data_get_string(dock, "uuid"), DOCK_ID) || (our_title && our_page);
}

static void add_our_dock(obs_data_array_t *docks, const char *link)
{
	obs_data_t *dock = obs.data_create();
	obs.data_set_string(dock, "title", TITLE);
	obs.data_set_string(dock, "url", link);
	obs.data_set_string(dock, "uuid", DOCK_ID);
	obs.array_push_back(docks, dock);
	obs.data_release(dock);
}

/* OBS keeps its browser sidebars as a JSON list in its settings. It loads plugins before it reads
 * that list, so the sidebar is right the first time. */
static void add_dock(void)
{
	char link[4 * MAX_PATH];
	config_t *config = obs.user_config();
	if (!config || !make_link(link, sizeof(link))) {
		return;
	}
	const char *saved = obs.config_get_string(config, "BasicWindow", "ExtraBrowserDocks");
	if (!saved || !*saved) {
		saved = "[]";
	}
	/* OBS can only read objects, so put the list inside one. */
	size_t size = strlen(saved) + 16;
	char *json = malloc(size);
	if (!json) {
		return;
	}
	snprintf(json, size, "{\"docks\":%s}", saved);
	obs_data_t *before = obs.data_from_json(json);
	free(json);
	obs_data_array_t *old = before ? obs.data_get_array(before, "docks") : NULL;
	if (!old) {
		obs.blog(LOG_WARNING, "[Build Inspector] Could not read the list of docks, so it was left alone.");
		obs.data_release(before);
		return;
	}

	/* Copy the list. Our own dock keeps its place, and extra copies of it are left out. */
	obs_data_array_t *docks = obs.array_create();
	bool added = false;
	for (size_t i = 0; i < obs.array_count(old); i++) {
		obs_data_t *dock = obs.array_item(old, i);
		if (!is_our_dock(dock)) {
			obs.array_push_back(docks, dock);
		} else if (!added) {
			add_our_dock(docks, link);
			added = true;
		}
		obs.data_release(dock);
	}
	if (!added) {
		add_our_dock(docks, link);
	}

	obs_data_t *after = obs.data_create();
	obs.data_set_array(after, "docks", docks);
	const char *text = obs.data_to_json(after);
	const char *first = text ? strchr(text, '[') : NULL;
	const char *last = text ? strrchr(text, ']') : NULL;
	if (first && last) {
		char *list = _strdup(first);
		if (list) {
			list[last - first + 1] = 0;
			obs.config_set_string(config, "BasicWindow", "ExtraBrowserDocks", list);
			free(list);
		}
	}
	obs.data_release(after);
	obs.array_release(docks);
	obs.array_release(old);
	obs.data_release(before);
}

/* ---- What OBS calls ------------------------------------------------------------------ */

BOOL WINAPI DllMain(HINSTANCE dll, DWORD reason, LPVOID reserved)
{
	(void)reserved;
	if (reason == DLL_PROCESS_ATTACH) {
		this_dll = dll;
		DisableThreadLibraryCalls(dll);
	}
	return TRUE;
}

EXPORT void obs_module_set_pointer(obs_module_t *module)
{
	(void)module;
}

EXPORT uint32_t obs_module_ver(void)
{
	return OLDEST_OBS;
}

EXPORT const char *obs_module_name(void)
{
	return "Build Inspector for Deadlock";
}

EXPORT const char *obs_module_description(void)
{
	return "Shows your Deadlock items to your Twitch viewers.";
}

EXPORT bool obs_module_load(void)
{
	if (!find_obs_functions()) {
		return false;
	}
	if (!find_folders()) {
		obs.blog(LOG_WARNING, "[Build Inspector] Could not find its folders.");
		return false;
	}
	add_dock();
	obs.add_tools_menu_item("Restart Build Inspector", restart_reader, NULL);
	start_reader();
	return true;
}

EXPORT void obs_module_unload(void)
{
	stop_reader();
}
