; Makes the installer. build.py fills in VERSION, FILES and OUTPUT.
Unicode true
!include "MUI2.nsh"
!include "x64.nsh"
!include "LogicLib.nsh"

Name "Build Inspector for Deadlock"
OutFile "${OUTPUT}"
RequestExecutionLevel admin   ; the folder where OBS looks for plugins is shared by all users
SetCompressor /SOLID lzma
BrandingText "Build Inspector ${VERSION}"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Build Inspector for Deadlock"
VIAddVersionKey "FileDescription" "Build Inspector for Deadlock installer"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" ""

!define UNINSTALL "Software\Microsoft\Windows\CurrentVersion\Uninstall\BuildInspectorDeadlock"

!define MUI_ICON "${FILES}\..\icon.ico"
!define MUI_UNICON "${FILES}\..\icon.ico"
!define MUI_WELCOMEPAGE_TITLE "Build Inspector for Deadlock ${VERSION}"
!define MUI_WELCOMEPAGE_TEXT "This adds Build Inspector to OBS, so your Twitch viewers can see your Deadlock items.$\r$\n$\r$\nClose OBS before you continue."
!define MUI_FINISHPAGE_TITLE "Build Inspector is installed"
!define MUI_FINISHPAGE_TEXT "1. Open OBS.$\r$\n2. Choose Tools > WebSocket Server Settings and tick Enable WebSocket server.$\r$\n3. Choose Docks > Build Inspector.$\r$\n4. Press Connect with Twitch.$\r$\n$\r$\nYou do this once. If you used the script before, remove it in Tools > Scripts."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

; Wait until OBS is closed, because Windows does not let us replace files that are in use.
!macro WAIT_FOR_OBS un
Function ${un}WaitForObs
  again:
    nsExec::ExecToStack 'cmd /c tasklist /NH /FI "IMAGENAME eq obs64.exe" | find /I "obs64.exe"'
    Pop $0
    Pop $1
    StrCmp $0 "0" 0 closed
    MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION "OBS is open. Close it, then press OK." /SD IDCANCEL IDOK again
    Abort "OBS is still open."
  closed:
FunctionEnd
!macroend
!insertmacro WAIT_FOR_OBS ""
!insertmacro WAIT_FOR_OBS "un."

; The item reader closes a few seconds after OBS. Until then, its python.exe cannot be deleted.
!macro REMOVE_FILES
  StrCpy $2 0
  ${Do}
    ClearErrors
    Delete "$INSTDIR\data\python\python.exe"
    ${IfNot} ${Errors}
      ${Break}
    ${EndIf}
    Sleep 500
    IntOp $2 $2 + 1
  ${LoopUntil} $2 > 40
  RMDir /r "$INSTDIR\bin"
  RMDir /r "$INSTDIR\data"
!macroend

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "Build Inspector needs 64-bit Windows." /SD IDOK
    Abort
  ${EndIf}
  SetShellVarContext all
  StrCpy $INSTDIR "$APPDATA\obs-studio\plugins\build-inspector"   ; C:\ProgramData\...
FunctionEnd

Function un.onInit
  SetShellVarContext all
  StrCpy $INSTDIR "$APPDATA\obs-studio\plugins\build-inspector"
FunctionEnd

Section
  SetRegView 64
  Call WaitForObs
  !insertmacro REMOVE_FILES
  SetOutPath "$INSTDIR"
  ClearErrors
  File /r "${FILES}\*"
  IfErrors 0 +2
    Abort "Some files could not be written. Close OBS and try again."
  WriteUninstaller "$INSTDIR\uninstall.exe"
  WriteRegStr HKLM "${UNINSTALL}" "DisplayName" "Build Inspector for Deadlock"
  WriteRegStr HKLM "${UNINSTALL}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKLM "${UNINSTALL}" "DisplayIcon" "$INSTDIR\uninstall.exe"
  WriteRegStr HKLM "${UNINSTALL}" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegDWORD HKLM "${UNINSTALL}" "NoModify" 1
  WriteRegDWORD HKLM "${UNINSTALL}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  SetRegView 64
  Call un.WaitForObs
  !insertmacro REMOVE_FILES
  Delete "$INSTDIR\uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKLM "${UNINSTALL}"
SectionEnd
