document.body.classList.add('screens');
/* RENDERER */
const groups = BOARD.groups;
const states = groups.flatMap((g) => g.states.map((s) => ({ ...s, group: g })));
const icon = (kind) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="8"/>' +
  (kind === 'done'
    ? '<path d="m8 12 3 3 5-6"/>'
    : kind === 'partial'
      ? '<path d="M8 12h8"/>'
      : '') +
  '</svg>';
const chevron =
  '<svg class="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
const key = 'userflow-review:' + BOARD.id + ':v1';
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
const settled = new Set(
  (Array.isArray(saved.settled)
    ? saved.settled
    : states.filter((s) => s.settled).map((s) => s.id)
  ).filter((id) => states.some((s) => s.id === id)),
);
let selected =
  states.find((s) => s.id === location.hash.slice(1)) ||
  states.find((s) => s.id === saved.selected) ||
  states.find((s) => s.id === BOARD.initialState) ||
  states[0];
const expanded = new Set(
  (Array.isArray(saved.expanded) ? saved.expanded : [selected.group.id]).filter(
    (id) => groups.some((g) => g.id === id),
  ),
);
if (
  location.hash &&
  (!Array.isArray(saved.expanded) || selected.id !== saved.selected)
)
  expanded.add(selected.group.id);
let instance = 0,
  language = selected.language || BOARD.language || 'en',
  sidebarCollapsed = saved.sidebarCollapsed ?? narrow.matches,
  viewMode = saved.view === 'mobile' ? 'mobile' : 'desktop';
const variants = ['desktop', 'mobile'].map((id) => ({
  id,
  ...{
    desktop: { width: 1280, height: 900 },
    mobile: { width: 390, height: 844 },
  }[id],
  ...BOARD.viewports?.[id],
  frame: $('preview-' + id),
  figure: document.querySelector('[data-variant="' + id + '"]'),
}));
function persist() {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        settled: [...settled],
        expanded: [...expanded],
        selected: selected.id,
        sidebarCollapsed,
        view: viewMode,
      }),
    );
  } catch {
    $('storage-note').hidden = false;
  }
}
function renderSidebar(focusId) {
  $('progress').textContent = settled.size + ' / ' + states.length + ' settled';
  const offset = $('sidebar').scrollTop;
  $('sections').innerHTML = groups
    .map((g) => {
      const count = g.states.filter((s) => settled.has(s.id)).length,
        done = count === g.states.length;
      return (
        '<section class="section" data-group="' +
        g.id +
        '" data-current="' +
        (selected.group.id === g.id) +
        '" data-settled="' +
        done +
        '"><div class="section-row"><button class="section-button" id="group-' +
        g.id +
        '" data-expand="' +
        g.id +
        '" aria-expanded="' +
        expanded.has(g.id) +
        '" aria-controls="states-' +
        g.id +
        '">' +
        chevron +
        '<span class="section-name">' +
        safe(g.title) +
        '</span></button><button id="all-' +
        g.id +
        '" class="settle" data-all="' +
        g.id +
        '" aria-pressed="' +
        (done ? 'true' : count ? 'mixed' : 'false') +
        '" aria-label="' +
        safe((done ? 'Reopen all in ' : 'Settle all in ') + g.title) +
        '" title="' +
        safe((done ? 'Reopen all' : 'Settle all') + ' · ' + g.title) +
        '">' +
        icon(done ? 'done' : count ? 'partial' : 'open') +
        '</button></div><div class="states" id="states-' +
        g.id +
        '" ' +
        (expanded.has(g.id) ? '' : 'hidden') +
        '>' +
        g.states
          .map(
            (s) =>
              '<div class="state-row" data-settled="' +
              settled.has(s.id) +
              '"><button class="state-button" id="state-' +
              s.id +
              '" data-state="' +
              s.id +
              '" aria-current="' +
              (s.id === selected.id) +
              '">' +
              safe(s.name) +
              '</button><button class="settle" id="settle-' +
              s.id +
              '" data-settle="' +
              s.id +
              '" aria-pressed="' +
              settled.has(s.id) +
              '" aria-label="' +
              safe((settled.has(s.id) ? 'Reopen ' : 'Settle ') + s.name) +
              '" title="' +
              safe(settled.has(s.id) ? 'Reopen state' : 'Settle state') +
              '">' +
              icon(settled.has(s.id) ? 'done' : 'open') +
              '</button></div>',
          )
          .join('') +
        '</div></section>'
      );
    })
    .join('');
  $('sidebar').scrollTop = offset;
  if (focusId) $(focusId)?.focus({ preventScroll: true });
}
function scalePreviews() {
  const pane = $('preview-pane'),
    style = getComputedStyle(pane),
    availableWidth = Math.max(
      1,
      pane.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight),
    ),
    availableHeight = Math.max(
      1,
      pane.clientHeight -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom),
    );
  for (const v of variants) {
    const stage = v.figure.querySelector('.stage'),
      shell = v.figure.querySelector('.frame-shell'),
      desktop = v.id === 'desktop';
    const width = desktop ? Math.max(v.width, availableWidth) : v.width,
      scale = desktop
        ? availableWidth / width
        : Math.max(
            0.01,
            Math.min(1, availableWidth / width, availableHeight / v.height),
          ),
      height = desktop ? availableHeight / scale : v.height;
    v.figure.style.width = width * scale + 'px';
    stage.style.width = width * scale + 'px';
    stage.style.height = height * scale + 'px';
    shell.style.width = width + 'px';
    shell.style.height = height + 'px';
    shell.style.transform = 'scale(' + scale + ')';
  }
}
function protectedDocument(html) {
  const csp =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'\">";
  return /<head\b[^>]*>/i.test(html)
    ? html.replace(/<head\b[^>]*>/i, (m) => m + csp)
    : '<head>' + csp + '</head>' + html;
}
function renderBreadcrumb() {
  $('section').textContent = selected.group.title;
  $('change-title').textContent = selected.name;
  $('position').textContent =
    states.indexOf(selected) + 1 + ' / ' + states.length;
}
function renderPreviews() {
  for (const v of variants) {
    clearTimeout(v.timeout);
    v.instance = ++instance;
    v.figure.dataset.state = 'rendering';
    v.figure.querySelector('.preview-status').textContent = '';
    const previous = v.frame;
    v.frame = previous.cloneNode(false);
    v.frame.title =
      (v.id === 'desktop' ? 'Desktop' : 'Mobile') + ' · ' + selected.name;
    const token = v.instance;
    v.frame.onload = () => {
      if (v.instance === token && !BOARD.readyMessages)
        v.figure.dataset.state = 'ready';
    };
    v.timeout = setTimeout(() => {
      if (v.instance === token && v.figure.dataset.state === 'rendering') {
        v.figure.dataset.state = 'error';
        v.figure.querySelector('.preview-status').textContent =
          'Preview did not finish loading. Select the state again to retry.';
      }
    }, 12000);
    try {
      v.frame.srcdoc = protectedDocument(
        renderPreview({ ...selected, language }, v, v.instance),
      );
      previous.replaceWith(v.frame);
    } catch (error) {
      v.figure.dataset.state = 'error';
      v.figure.querySelector('.preview-status').textContent = error.message;
    }
  }
  scalePreviews();
  renderBreadcrumb();
  $('announcement').textContent =
    selected.group.title + ' · ' + selected.name + ' · ' + viewMode;
}
function choose(id, mode = 'push') {
  const next = states.find((s) => s.id === id);
  if (!next) return;
  selected = next;
  language = selected.language || language;
  expanded.add(selected.group.id);
  if (mode === 'push' && location.hash !== '#' + id)
    history.pushState(null, '', '#' + id);
  renderSidebar();
  persist();
  renderPreviews();
}
$('sections').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.expand) {
    const id = b.dataset.expand;
    expanded.has(id) ? expanded.delete(id) : expanded.add(id);
    renderSidebar(b.id);
    persist();
  }
  if (b.dataset.state) {
    choose(b.dataset.state);
    $('state-' + selected.id)?.focus({ preventScroll: true });
  }
  if (b.dataset.settle) {
    const id = b.dataset.settle;
    settled.has(id) ? settled.delete(id) : settled.add(id);
    renderSidebar(b.id);
    persist();
  }
  if (b.dataset.all) {
    const g = groups.find((g) => g.id === b.dataset.all),
      done = g.states.every((s) => settled.has(s.id));
    g.states.forEach((s) => (done ? settled.delete(s.id) : settled.add(s.id)));
    done ? expanded.add(g.id) : expanded.delete(g.id);
    renderSidebar(b.id);
    persist();
  }
});
function renderSidebarVisibility() {
  showSidebar(!sidebarCollapsed);
  scalePreviews();
}
$('menu').onclick = () => {
  sidebarCollapsed = !sidebarCollapsed;
  renderSidebarVisibility();
  persist();
};
function renderViewMode() {
  document.body.classList.toggle('mobile-view', viewMode === 'mobile');
  for (const v of variants) {
    const active = v.id === viewMode;
    v.figure.dataset.active = String(active);
    v.figure.inert = !active;
    v.figure.setAttribute('aria-hidden', String(!active));
  }
  showDevice(viewMode);
  $('preview-pane').setAttribute(
    'aria-label',
    mobile ? 'Mobile preview' : 'Desktop preview',
  );
  scalePreviews();
  $('announcement').textContent =
    selected.group.title + ' · ' + selected.name + ' · ' + viewMode;
}
function switchDevice(name) {
  viewMode = name;
  renderViewMode();
  persist();
}
for (const name of ['desktop', 'mobile'])
  $(name).onclick = () => switchDevice(name);
document.addEventListener('keydown', (e) => {
  if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'm')
    switchDevice(viewMode === 'desktop' ? 'mobile' : 'desktop');
});
window.addEventListener('resize', scalePreviews);
window.addEventListener('hashchange', () =>
  choose(location.hash.slice(1), 'none'),
);
window.addEventListener('message', (e) => {
  const m = e.data,
    v = variants.find((v) => v.frame.contentWindow === e.source);
  if (!v || !m?.review || m.screen !== selected.id || m.instance !== v.instance)
    return;
  if (m.type === 'ready') {
    clearTimeout(v.timeout);
    v.figure.dataset.state = 'ready';
    v.figure.querySelector('.preview-status').textContent = '';
  }
  if (m.type === 'error') {
    clearTimeout(v.timeout);
    v.figure.dataset.state = 'error';
    v.figure.querySelector('.preview-status').textContent =
      m.text || 'Preview unavailable';
  }
  if (m.type === 'confirmation')
    v.figure.querySelector('.preview-status').textContent = m.text;
  if (m.type === 'reset') renderPreviews();
  if (m.type === 'language') {
    language = m.value;
    renderPreviews();
  }
  if (m.type === 'navigate') {
    const target = states.find(
      (s) => s.id === m.state || (m.action && s.action === m.action),
    );
    if (target) choose(target.id);
  }
});
document.title = BOARD.title;
new ResizeObserver(scalePreviews).observe($('preview-pane'));
if (!location.hash) history.replaceState(null, '', '#' + selected.id);
renderSidebar();
renderSidebarVisibility();
renderViewMode();
renderPreviews();
persist();
