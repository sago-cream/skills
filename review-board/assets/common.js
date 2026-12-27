'use strict';
const BOARD = JSON.parse(document.getElementById('board-data').textContent);
const $ = (id) => document.getElementById(id);
function fitViewport() {
  if (window.self === window.top) {
    document.documentElement.style.setProperty(
      '--dg-viewport',
      window.innerHeight + 'px',
    );
    document.body.classList.add('viewport-page');
  }
}
fitViewport();
window.addEventListener('resize', fitViewport);
const safe = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ],
  );
$('board-title').textContent = BOARD.title;
document.title = BOARD.title;

const narrow = matchMedia('(max-width: 1000px)');
function showSidebar(open) {
  document.body.classList.toggle('sidebar-open', open);
  document.body.classList.toggle('sidebar-hidden', !open);
  $('menu').setAttribute('aria-expanded', String(open));
}
function showDevice(device) {
  for (const name of ['desktop', 'mobile']) {
    $(name).setAttribute('aria-pressed', String(device === name));
  }
}
