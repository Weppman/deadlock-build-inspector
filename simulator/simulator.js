'use strict';

// Plays the part of Twitch: sends messages, delays the picture and shows the controls.

const $ = (id) => document.getElementById(id);
const PICTURES = { match1: 'match1', match2: 'match2', sold: 'match1', none: 'match1' };
let scene = 'match1';
let hideBar = 0;

const pretend = () => $('extension').contentWindow.pretend;
const latency = () => Number($('latency').value) || 0;

async function send() {
  const reply = await fetch(`/message?scene=${scene}`);
  pretend()?.message(await reply.json());
}

function resize() {
  const [width, height] = $('size').value.split('x');
  Object.assign($('player').style, { width: `${width}px`, height: `${height}px` });
}

function showBar() {
  clearTimeout(hideBar);
  $('bar').classList.add('visible');
  pretend()?.context({ arePlayerControlsVisible: true });
  hideBar = setTimeout(() => {
    $('bar').classList.remove('visible');
    pretend()?.context({ arePlayerControlsVisible: false });
  }, 3000);
}

for (const button of document.querySelectorAll('[data-scene]')) {
  button.onclick = () => {
    scene = button.dataset.scene;
    send();
    const picture = `/test_data/${PICTURES[scene]}.png`;
    $('state').textContent = `Happening now. Viewers see it in ${latency()} seconds.`;
    setTimeout(() => {
      $('picture').src = picture;
      $('state').textContent = 'Viewers see it now.';
    }, latency() * 1000);
  };
}
$('size').onchange = resize;
$('latency').onchange = () => pretend()?.context({ hlsLatencyBroadcaster: latency() });
$('player').onmousemove = showBar;

addEventListener('message', (event) => {
  if (event.origin !== location.origin || event.data !== 'extension ready') {
    return;
  }
  $('extension').contentWindow.addEventListener('mousemove', showBar);
  // The overlay first loads its data, so give it a moment, like on Twitch.
  setTimeout(() => {
    pretend().authorize({ channelId: '123456789', clientId: 'simulator' });
    pretend().context({ hlsLatencyBroadcaster: latency(), theme: 'dark' });
    send();
  }, 800);
});
setInterval(send, 8000);
resize();
