/* lib-dom.cjs — testler için küçük sahte DOM: index.html'deki betikleri (app.js dışında) Node içinde yükler.
   const w = require('./lib-dom.cjs').load();  w.Play, w.Regions, w.CountryPacks … */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

class Text { constructor(t) { this.nodeType = 3; this.data = String(t); this.parentNode = null; } get textContent() { return this.data; } }
class El {
  constructor(tag) { this.nodeType = 1; this.tagName = String(tag).toUpperCase(); this.attrs = {}; this.childNodes = []; this.parentNode = null; this.style = { setProperty() {} }; this.dataset = {}; this.on = {}; this.hidden = false; this.value = ''; this.scrollTop = 0; }
  get children() { return this.childNodes.filter(c => c.nodeType === 1); }
  get firstChild() { return this.childNodes[0] || null; }
  get className() { return this.attrs.class || ''; } set className(v) { this.attrs.class = v; }
  get classList() { const el = this, get = () => (el.attrs.class || '').split(/\s+/).filter(Boolean), set = a => { el.attrs.class = a.join(' '); };
    return { add(...c) { set([...new Set(get().concat(c))]); }, remove(...c) { set(get().filter(x => !c.includes(x))); }, contains: c => get().includes(c), toggle(c, f) { const has = get().includes(c), want = f === undefined ? !has : !!f; if (want && !has) set(get().concat(c)); if (!want && has) set(get().filter(x => x !== c)); return want; } }; }
  setAttribute(k, v) { this.attrs[k] = String(v); } getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; } hasAttribute(k) { return k in this.attrs; } removeAttribute(k) { delete this.attrs[k]; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); this.childNodes.push(c); c.parentNode = this; return c; }
  insertBefore(c, r) { const i = this.childNodes.indexOf(r); if (i < 0) return this.appendChild(c); this.childNodes.splice(i, 0, c); c.parentNode = this; return c; }
  removeChild(c) { const i = this.childNodes.indexOf(c); if (i >= 0) this.childNodes.splice(i, 1); c.parentNode = null; return c; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  replaceChild(n, o) { const i = this.childNodes.indexOf(o); this.childNodes[i] = n; n.parentNode = this; o.parentNode = null; return o; }
  addEventListener(t, f) { (this.on[t] = this.on[t] || []).push(f); } removeEventListener() {}
  click() { (this.on.click || []).forEach(f => f({ target: this, preventDefault() {}, stopPropagation() {} })); }
  focus() {} blur() {} getBoundingClientRect() { return { width: 0, height: 0, left: 0, top: 0, right: 0, bottom: 0 }; }
  get textContent() { return this.childNodes.map(c => c.textContent).join(''); } set textContent(v) { this.childNodes = v === '' ? [] : [new Text(v)]; }
  set innerHTML(v) { this.childNodes = [new Text(String(v).replace(/<[^>]+>/g, ''))]; }
  _m(sel) { return sel.split(',').some(s => { s = s.trim().split(/\s+/).pop(); const m = /^([a-z0-9]*)((?:[.#][\w-]+)*)(?:\[([\w-]+)(?:="([^"]*)")?\])?$/i.exec(s); if (!m) return false;
    if (m[1] && this.tagName !== m[1].toUpperCase()) return false; if (m[3] && !(m[3] in this.attrs && (m[4] === undefined || this.attrs[m[3]] === m[4]))) return false;
    return (m[2].match(/[.#][\w-]+/g) || []).every(x => x[0] === '.' ? this.classList.contains(x.slice(1)) : this.attrs.id === x.slice(1)); }); }
  querySelectorAll(sel) { const out = []; (function walk(n) { n.children.forEach(c => { if (c._m(sel)) out.push(c); walk(c); }); })(this); return out; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { let e = this; while (e && e.nodeType === 1) { if (e._m(sel)) return e; e = e.parentNode; } return null; }
}
/* ayrı metin parçalarını araya boşluk koyarak birleştirir (yan yana kutular "UşakManisa" gibi yapışmasın) */
function text(el) { return el == null ? '' : typeof el === 'string' ? el : el.nodeType === 3 ? el.data : el.childNodes.map(text).join(' ').replace(/\s+/g, ' ').trim(); }

/* js/lazy.js'in ülke açılınca indirdiği dosyalar */
function lazyFiles(root) { return [...fs.readFileSync(path.join(root || ROOT, 'js/lazy.js'), 'utf8').matchAll(/'((?:geo|world-geo|routes-|places-)[\w-]*\.js)'/g)].map(m => 'js/' + m[1]); }

/* o.skip: yüklenmeyecek betikler (düzenli ifade) */
function load(root, o) {
  root = root || ROOT;
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), files = [...html.matchAll(/<script src="([^"?]+)[^"]*"/g)].map(m => m[1]).filter(f => !/(^|\/)app\.js$/.test(f) && !(o && o.skip && o.skip.test(f)));
  files.unshift(...lazyFiles(root).filter(f => !(o && o.skip && o.skip.test(f))));      // uygulamada ülke açılınca inen harita verisi, testte baştan yüklenir
  const doc = { createElement: t => new El(t), createElementNS: (n, t) => new El(t), createTextNode: t => new Text(t), documentElement: new El('html'), body: new El('body'), head: new El('head'), addEventListener() {}, removeEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, getElementById() { return null; }, title: '' };
  const mem = {}, w = { document: doc, console, navigator: {}, location: { hash: '', protocol: 'https:', origin: 'https://ornek', pathname: '/' }, localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem(k, v) { mem[k] = String(v); }, removeItem(k) { delete mem[k]; } },
    addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame() { return 0; }, cancelAnimationFrame() {}, getComputedStyle: () => ({ getPropertyValue: () => '' }), innerWidth: 1280, innerHeight: 800 };
  w.window = w; w.globalThis = w; vm.createContext(w);
  files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), w, { filename: f }));
  return w;
}
module.exports = { lazyFiles, load, text, El };
