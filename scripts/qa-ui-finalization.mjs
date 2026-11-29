const base = 'http://127.0.0.1:8765';
const pages = [
  '/',
  '/projects/devops-toolkit/',
  '/projects/cicd-release-engineering/',
  '/projects/monitoring-observability/',
  '/projects/backup-recovery-documentation/',
];
const widths = [360, 390, 768, 1024, 1440, 1920];
const themes = ['light', 'dark'];
const targets = await (await fetch('http://127.0.0.1:9222/json')).json();
const target = targets.find((item) => item.type === 'page');
if (!target) throw new Error('No Edge page target found on CDP port 9222');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
let nextId = 0;
const pending = new Map();
const events = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  } else events.push(message);
});
function command(method, params = {}) {
  const id = ++nextId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    pending.set(id, (message) => message.error ? reject(new Error(message.error.message)) : resolve(message.result));
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error(`Timed out: ${method}`)); } }, 10000);
  });
}
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
await command('Page.enable');
await command('Runtime.enable');
await command('Network.enable');
await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
const errors = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
  if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text);
});
let combinations = 0;
const issues = [];
const diagramChecks = [];
for (const path of pages) for (const width of widths) for (const theme of themes) {
  await command('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 600 });
  await command('Page.navigate', { url: `${base}${path}` });
  await new Promise((resolve) => setTimeout(resolve, 170));
  await evaluate(`document.documentElement.dataset.theme='${theme}'`);
  await new Promise((resolve) => setTimeout(resolve, 60));
  const state = await evaluate(`(async () => {
    const d=document.documentElement, images=[...document.images];
    images.forEach(i=>i.loading='eager');
    await Promise.all(images.map(i=>i.decode().then(()=>true).catch(()=>false)));
    const internal=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1))));
    const toggle=document.querySelector('.theme-toggle'),initial=d.dataset.theme;
    toggle?.click(); const themeControl=!!toggle&&d.dataset.theme!==(initial); toggle?.click();
    return {width:innerWidth,client:d.clientWidth,scroll:d.scrollWidth,theme:d.dataset.theme,title:document.title,themeControl,images:images.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,alt:!!i.alt})),badAnchors:internal,crumb:!!document.querySelector('.case-study-breadcrumb'),pagination:!!document.querySelector('.case-study-pagination'),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,figures:[...document.querySelectorAll('.technical-figure')].map(f=>({scroll:f.scrollWidth>f.clientWidth,hint:getComputedStyle(f,'::before').content}))};
  })()`);
  combinations++;
  if (state.scroll > state.client + 1) issues.push(`${path} ${width}/${theme}: overflow ${state.scroll}/${state.client}`);
  if (state.images.some((i) => !i.loaded || !i.alt)) issues.push(`${path} ${width}/${theme}: image load or alt failure`);
  if (state.badAnchors.length) issues.push(`${path}: broken fragments ${state.badAnchors.join(',')}`);
  if (!state.reduced) issues.push(`${path}: reduced-motion media preference missing`);
  if (!state.themeControl) issues.push(`${path}: theme control did not toggle`);
  if (path !== '/' && (!state.crumb || !state.pagination)) issues.push(`${path}: missing breadcrumb or pagination`);
  if (width === 390 && theme === 'dark' && state.figures.length) {
    const scrollable = state.figures.filter((f) => f.scroll);
    diagramChecks.push({ path, figures: state.figures.length, scrollable: scrollable.length, hint: scrollable.every((f) => f.hint.includes('SWIPE OR SCROLL')) });
  }
  if (path === '/' && width === 390 && theme === 'dark') {
    const open = await evaluate(`(() => { const b=document.querySelector('.nav-toggle'); if(!b)return 'missing'; b.click(); const m=document.getElementById('site-nav'); const was=m?.classList.contains('is-open')&&b.getAttribute('aria-expanded')==='true'; document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); return {was,closed:b.getAttribute('aria-expanded')!=='true'&&!m?.classList.contains('is-open')}; })()`);
    if (!open || open === 'missing' || (typeof open === 'object' && (!open.was || !open.closed))) issues.push('Landing mobile menu keyboard interaction failed');
  }
}
await new Promise((resolve) => setTimeout(resolve, 300));
if (errors.length) issues.push(...errors.map((error) => `Browser error: ${error}`));
console.log(JSON.stringify({ combinations, pages: pages.length, widths, themes, diagramChecks, errors, issues }, null, 2));
socket.close();
if (issues.length) process.exitCode = 1;
