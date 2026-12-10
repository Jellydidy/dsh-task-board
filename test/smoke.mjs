import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

// 1. Manifest & file structure checks
const pkg = JSON.parse(read('package.json'));
assert.equal(pkg.name, '@jellywong/dsh-task-board');
assert.equal(pkg.version, '0.2.3');
assert.equal(pkg.type, 'module');
assert.equal(pkg.publishConfig?.access, 'public');
assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
assert.equal(pkg.dsh?.client?.platform, 'web');
assert.equal(pkg.dsh?.client?.immediately, true);
assert.ok(Array.isArray(pkg.dsh?.client?.inject) && pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar'));
assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-layout'));
assert.equal(pkg.exports?.['.'], './index.js');
assert.equal(pkg.exports?.['./client'], './client.js');

const patchYml = read('cordis.patch.yml');
assert.match(patchYml, /id:\s*dsh-task-board/);
assert.match(patchYml, /name:\s*['"]?@jellywong\/dsh-task-board['"]?/);

assert.ok(fs.existsSync(path.join(ROOT, 'index.html')), 'GitHub Pages index.html must exist');
assert.ok(fs.existsSync(path.join(ROOT, 'icon.svg')), 'icon.svg must exist');
const pngBuf = fs.readFileSync(path.join(ROOT, 'assets/icon-180.png'));
assert.equal(pngBuf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'icon-180.png must be valid PNG');
assert.equal(pngBuf.readUInt32BE(16), 180, 'icon-180.png width must be 180');
assert.equal(pngBuf.readUInt32BE(20), 180, 'icon-180.png height must be 180');

// 2. Host entry check
const hostMod = await import(path.join(ROOT, 'index.js'));
assert.equal(typeof hostMod.apply, 'function');
hostMod.apply({});

// 3. Desensitization & BOARD_HTML sync check
const boardHtml = read('board.html');
const clientJs = read('client.js');
const boardLiteralMatch = clientJs.match(/const BOARD_HTML = (".*?");/s);
assert.ok(boardLiteralMatch, 'client.js must embed BOARD_HTML');
assert.equal(JSON.parse(boardLiteralMatch[1]), boardHtml, 'client.js BOARD_HTML must match board.html exactly');
assert.equal(boardHtml.includes('.task.pop'), false, 'board.html must not use .task.pop (collides with .pop)');
assert.equal(boardHtml.includes("classList.add('pop')"), false, 'board.html must not add pop class to tasks');
assert.ok(boardHtml.includes('check-pop'), 'board.html must use check-pop class for checkbox animation');
assert.ok(boardHtml.includes('function isBoardTask'), 'board.html must filter board tasks via isBoardTask');
assert.ok(boardHtml.includes('function setShelved'), 'board.html must support shelving tasks');
assert.ok(boardHtml.includes('shelved-list'), 'board.html must render shelved-list drawer');

const sensitivePattern = /车来了|chelaile|旺脉|佳投|依彤|inpush|数维|路线规划|换核|双十一|支付宝|\bapollo\b|\bhive\b|\bcaid\b/;
for (const file of ['board.html', 'client.js', 'README.md', 'package.json', 'index.js', 'cordis.patch.yml']) {
  assert.equal(sensitivePattern.test(read(file)), false, `${file} must not contain personal/company terms`);
}

// 4. Simulated DSH runtime test for client.js
const storageMap = new Map([
  ['dsh-task-board.v1', JSON.stringify({
    version: 1,
    modules: [
      { id: 'm1', title: 'A', tasks: [{ id: 't1', text: 'One', done: false }, { id: 't2', text: 'Two', done: true }, { id: 't3', text: 'Three', done: false }, { id: 't4', text: 'Paused', done: false, shelved: true }] },
    ],
  })],
]);

const winListeners = new Map();
const fakeWindow = {
  localStorage: {
    getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
    setItem: (k, v) => storageMap.set(k, String(v)),
  },
  addEventListener: (type, fn) => {
    if (!winListeners.has(type)) winListeners.set(type, new Set());
    winListeners.get(type).add(fn);
  },
  removeEventListener: (type, fn) => {
    winListeners.get(type)?.delete(fn);
  },
  setTimeout,
  clearTimeout,
};

let hookStates = [];
let hookIdx = 0;
let effectList = [];
let refMap = new Map();

function createReactMock() {
  return {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) {
      return { type, props: props || {}, children: children.flat() };
    },
    useState(init) {
      const i = hookIdx++;
      if (!(i in hookStates)) hookStates[i] = typeof init === 'function' ? init() : init;
      return [hookStates[i], (val) => {
        hookStates[i] = typeof val === 'function' ? val(hookStates[i]) : val;
      }];
    },
    useRef(init) {
      const i = hookIdx++;
      if (!refMap.has(i)) refMap.set(i, { current: init });
      return refMap.get(i);
    },
    useEffect(fn, deps) {
      effectList.push({ fn, deps });
    },
  };
}

const ReactMock = createReactMock();
let loadedModule = null;
fakeWindow.__ModuleLoader__ = {
  load(spec) { loadedModule = spec; },
};

const sandbox = {
  window: fakeWindow,
  console,
  setTimeout,
  clearTimeout,
};
vm.runInNewContext(clientJs, sandbox, { filename: 'client.js' });

assert.ok(loadedModule && loadedModule.id === '@jellywong/dsh-task-board');
const pluginDef = loadedModule.factory((id) => {
  if (id === 'react') return ReactMock;
  throw new Error('Unexpected require: ' + id);
});
assert.deepEqual([...pluginDef.inject], ['slots', 'locale']);

// Build mock DSH ctx
const disposers = [];
const localeStores = {};
const registeredTabs = [];
const registeredSlots = [];
let openedTab = null;
let selectedPanel = null;
let expandedSidebar = false;

const localeSvc = {
  register(ns, dicts) {
    localeStores[ns] = dicts;
    return () => { delete localeStores[ns]; };
  },
  bind(ns) {
    return (key) => localeStores[ns]?.zh?.[key] || key;
  },
};

const tabsSvc = {
  register(def) {
    registeredTabs.push(def);
    return () => {
      const idx = registeredTabs.indexOf(def);
      if (idx >= 0) registeredTabs.splice(idx, 1);
    };
  },
};

const sidebarRightSvc = {
  isExpanded: () => expandedSidebar,
  toggleExpanded: () => { expandedSidebar = !expandedSidebar; },
  openTab: (kind, opts) => { openedTab = { kind, opts }; },
};

const layoutSvc = {
  selectPanel: (id) => { selectedPanel = id; },
};

const slotsSvc = {
  inject(_slotName, factory) {
    return factory();
  },
  register(meta, component) {
    registeredSlots.push({ meta, component });
    return () => {};
  },
};

const services = new Map([
  ['locale', localeSvc],
  ['layout', layoutSvc],
  ['sidebarRightTabs', tabsSvc],
  ['sidebarRight', sidebarRightSvc],
  ['slots', slotsSvc],
]);

const ctx = {
  get: (name) => services.get(name),
  slots: slotsSvc,
  effect(fn) {
    const dispose = fn();
    if (typeof dispose === 'function') disposers.push(dispose);
    return dispose;
  },
  inject(deps, cb) {
    assert.deepEqual([...deps], ['sidebarRightTabs']);
    cb(ctx);
  },
};

pluginDef.apply(ctx);

assert.ok(localeStores.taskBoard?.zh?.['panel.title'] === '任务看板');
assert.ok(localeStores.taskBoard?.en?.['panel.title'] === 'Task Board');
assert.equal(registeredTabs.length, 1);
assert.equal(registeredTabs[0].id, 'dsh-task-board:board');
assert.equal(registeredTabs[0].kind, 'task-board');
assert.equal(registeredTabs[0].title(), '任务看板');
assert.equal(registeredSlots.length, 5);

const mainSlot = registeredSlots.find((s) => s.meta.name === 'main');
const panellistSlot = registeredSlots.find((s) => s.meta.name === 'sidebar.panellist');
const trailingSlot = registeredSlots.find((s) => s.meta.name === 'sidebar.panellist.trailing');
const tabSlot = registeredSlots.find((s) => s.meta.name === 'sidebar.right.pane.tab');
const headerSlot = registeredSlots.find((s) => s.meta.name === 'conversation.session.header.utilities');
assert.ok(mainSlot && panellistSlot && trailingSlot && tabSlot && headerSlot);
assert.equal(mainSlot.meta.key, 'dsh-task-board');
assert.equal(panellistSlot.meta.id, 'dsh-task-board');
assert.equal(panellistSlot.meta.label(), '任务看板');

// Verify SidebarBoardIcon renders direct <svg> element and trailing renders count badge
const iconEl = panellistSlot.component({ size: 18 });
const svgEl = typeof iconEl.type === 'function' ? iconEl.type(iconEl.props) : iconEl;
assert.equal(svgEl.type, 'svg');
assert.equal(svgEl.props.width, 18);

hookStates = []; hookIdx = 0; effectList = []; refMap = new Map();
const trailingBadge = trailingSlot.component();
assert.equal(trailingBadge.type, 'span');
assert.equal(trailingBadge.children[0], '2');

// Render HeaderBoardButton and verify initial todo count = 2 & click opens tab
hookStates = []; hookIdx = 0; effectList = []; refMap = new Map();
const headerTree = headerSlot.component();
const headerBtn = headerTree.children.find((c) => c && c.type === 'button');
assert.ok(headerBtn);
const badge = headerBtn.children.find((c) => c && c.props?.className === 'dtb-badge');
assert.equal(badge.children[0], '2');
headerBtn.props.onClick();
assert.equal(expandedSidebar, true);
assert.equal(openedTab?.kind, 'task-board');

// Render BoardPanel, attach mock iframe contentWindow, test toggle-expand & todo-count postMessage
hookStates = []; hookIdx = 0; effectList = []; refMap = new Map();
let panelTree = tabSlot.component();
const iframeNode = panelTree.children.find((c) => c.type === 'div').children.find((c) => c.type === 'iframe');
assert.equal(iframeNode.props.srcDoc, boardHtml);

const postedToIframe = [];
const mockContentWindow = { postMessage: (msg) => postedToIframe.push(msg) };
const frameRef = [...refMap.values()][0];
frameRef.current = { contentWindow: mockContentWindow };

const cleanups = effectList.map((e) => e.fn()).filter((fn) => typeof fn === 'function');
for (const listener of winListeners.get('message') || []) {
  listener({ source: mockContentWindow, data: { type: 'dsh-task-board:toggle-expand' } });
  listener({ source: mockContentWindow, data: { type: 'dsh-task-board:todo-count', count: 7 } });
}

hookIdx = 0; effectList = [];
panelTree = tabSlot.component();
const wrapDiv = panelTree.children.find((c) => c.type === 'div');
assert.equal(wrapDiv.props.className, 'dtb-wrap dtb-expanded');
effectList.forEach((e) => e.fn());
assert.ok(postedToIframe.some((m) => m.type === 'dsh-task-board:expanded' && m.expanded === true));

// Dispose cleanly
cleanups.forEach((fn) => fn());
disposers.forEach((fn) => fn());
assert.equal(registeredTabs.length, 0);

// Fallback test: when sidebarRight/sidebarRightTabs are absent, main + left sidebar still register and header opens main panel
const fallbackSlots = [];
const fallbackCtx = {
  get: (name) => (name === 'locale' ? localeSvc : name === 'layout' ? layoutSvc : undefined),
  slots: {
    inject: (_n, f) => f(),
    register: (meta, component) => { fallbackSlots.push({ meta, component }); return () => {}; },
  },
  effect: (fn) => fn(),
  inject: () => {},
};
pluginDef.apply(fallbackCtx);
assert.ok(fallbackSlots.some((s) => s.meta.name === 'main' && s.meta.key === 'dsh-task-board'));
assert.ok(fallbackSlots.some((s) => s.meta.name === 'sidebar.panellist' && s.meta.id === 'dsh-task-board'));
const fbHeader = fallbackSlots.find((s) => s.meta.name === 'conversation.session.header.utilities');
hookStates = []; hookIdx = 0; effectList = []; refMap = new Map();
const fbBtn = fbHeader.component().children.find((c) => c && c.type === 'button');
fbBtn.props.onClick();
assert.equal(selectedPanel, 'dsh-task-board');

console.log('ALL SMOKE TESTS PASSED');
