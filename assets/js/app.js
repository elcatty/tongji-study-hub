// 同济学习中心 · 入口站
import { SITE, PROJECTS, ROUTES, NAV } from './data.js?v=20261228-1';
import { Store } from './store.js';
import { icon, esc, toast } from './ui.js';
import { PALETTES, PALETTE_MAP, DEFAULT_PALETTE } from './themes.js';

const projectMap = new Map(PROJECTS.map((p) => [p.id, p]));
const appEl = document.getElementById('app');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebarBackdrop');
const menuBtn = document.getElementById('menuBtn');
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themePanel = document.getElementById('themePanel');
const paletteBtnTop = document.getElementById('paletteBtnTop');
const paletteBtnSide = document.getElementById('paletteBtnSide');
const paletteBtnLabel = document.getElementById('paletteBtnLabel');

const ui = { category: '全部', query: '' };
let lastThemeKey = '';
let searchHits = [];
let searchIndex = 0;
const RECENT_KEY = 'tongji_hub_recent_v1';

function getRecent() {
  try { const a = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function pushRecent(id) {
  const list = getRecent().filter((x) => x.id !== id);
  list.unshift({ id, at: new Date().toISOString() });
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 8))); } catch (e) { /* noop */ }
}
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
  return { pageId: segments[0] || 'home', segments: segments.slice(1), query: Object.fromEntries(new URLSearchParams(queryPart)) };
}
function navigate(path) { const clean = String(path || '').replace(/^#?\/?/, ''); location.hash = '#/' + clean; }
function pageHead(eyebrow, title, desc, aside = '') {
  return `<header class="page-head"><div class="page-head__eyebrow">${esc(eyebrow)}</div><h1>${title}</h1><p>${desc}</p>${aside ? `<div class="page-head__aside">${aside}</div>` : ''}</header>`;
}
function projectCard(p) {
  const bm = Store.get().bookmarks.includes(p.id);
  return `<article class="res-card">
    <div class="res-card__top"><div class="res-card__badges"><span class="badge badge--soft">${esc(p.category)}</span><span class="badge badge--soft">${esc(p.status)}</span></div><button class="res-card__bookmark ${bm ? 'is-on' : ''}" type="button" data-fav="${esc(p.id)}" aria-label="${bm ? '取消收藏' : '收藏'}">${icon('bookmark', 16)}</button></div>
    <h3><a href="${esc(p.url)}" target="_blank" rel="noopener" data-project-link="${esc(p.id)}">${esc(p.name)}</a></h3>
    <p class="res-card__why">${esc(p.desc)}</p>
    <div class="chip-row" style="margin:10px 0;">${p.tags.map((t) => `<span class="chip chip--muted">${esc(t)}</span>`).join('')}</div>
    <div class="res-card__how"><strong>适合 · FOR</strong>${esc(p.for)}</div>
    <div class="res-card__foot"><a class="res-card__link" href="${esc(p.url)}" target="_blank" rel="noopener" data-project-link="${esc(p.id)}">打开网站 ${icon('arrowUpRight', 14)}</a><a class="res-card__link" href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub ${icon('arrowUpRight', 14)}</a></div>
  </article>`;
}
function renderHome() {
  const recent = getRecent().map((x) => projectMap.get(x.id)).filter(Boolean).slice(0, 4);
  const featured = PROJECTS.slice(0, 3);
  return `
  <section class="hero">
    <div>
      <div class="hero__eyebrow"><span class="dot"></span>${esc(SITE.eyebrow)} · 统一入口 · 本地保存进度</div>
      <h1 class="hero__title">${esc(SITE.heroTitle)}<br><em>${esc(SITE.heroAccent)}</em>。</h1>
      <p class="hero__lead">${esc(SITE.description)}</p>
      <div class="hero__actions"><a class="btn btn--accent btn--lg" href="#/projects">${icon('layers', 17)} 浏览全部项目</a><a class="btn btn--ghost btn--lg" href="#/routes">${icon('route', 17)} 看学习路线</a><a class="btn btn--soft btn--lg" href="${esc(SITE.repoUrl)}" target="_blank" rel="noopener">${icon('github', 17)} GitHub 仓库</a></div>
      <div class="hero__meta"><span>${icon('checkCircle', 14)} ${PROJECTS.length} 个项目 · ${PROJECTS.filter((p) => p.category === '复习站').length} 个复习站</span><span>${icon('checkCircle', 14)} 每个站点独立运行</span><span>${icon('checkCircle', 14)} 从任一站点都能回到这里</span></div>
    </div>
    <div class="dossier" aria-label="学习中心概览">
      <div class="dossier__sheet">
        <div class="dossier__top"><span>TONGJI STUDY HUB</span><strong>STUDY MAP</strong></div>
        <div class="dossier__count"><div class="dossier__count-label"><span class="pulse"></span>当前收录</div><div class="dossier__digits"><span class="num">${PROJECTS.length}</span><span class="unit">个</span><span class="sub"><span>学习项目</span><small>覆盖复习 / 竞赛 / 工具</small></span></div></div>
        <div class="dossier__timeline"><div class="dossier__tl-item"><span>复习站</span><strong>${PROJECTS.filter((p) => p.category === '复习站').length} 个</strong></div><div class="dossier__tl-arrow">${icon('arrowRight', 16)}</div><div class="dossier__tl-item dossier__tl-item--right"><span>竞赛 / 工具</span><strong>${PROJECTS.filter((p) => p.category !== '复习站').length} 个</strong></div></div>
        <div class="dossier__pages" aria-hidden="true">${PROJECTS.slice(0, 4).map((p, i) => `<div class="dossier__page-row"><span>${String(i + 1).padStart(2, '0')}</span><span class="bar"><i style="width:${[100, 82, 64, 46][i]}%"></i></span><span class="pg">${esc(p.short)}</span></div>`).join('')}</div>
        <div class="dossier__ai"><span><strong>LATEST</strong> · 线代 / 高数 / 大物 B 复习站已上线</span><span>${icon('arrowRight', 13)}</span></div>
      </div>
      <div class="dossier__stamp" aria-hidden="true">HUB<small>STUDY MAP</small></div>
      <div class="dossier__note"><span>${icon('shield', 13)} 各站点进度保存在各自浏览器本地</span><span>更新于 ${esc(SITE.updatedAt)}</span></div>
    </div>
  </section>
  <section class="fact-strip" aria-label="站点数据">
    <div class="fact"><div class="fact__label">${icon('book', 14)} 复习站</div><div class="fact__value">${PROJECTS.filter((p) => p.category === '复习站').length}</div><div class="fact__sub">线代 / 高数 / 大物 B / 化学 / 跨文化 / 口试</div></div>
    <div class="fact"><div class="fact__label">${icon('target', 14)} 题库总量</div><div class="fact__value">490+</div><div class="fact__sub">线代 251 + 高数 60 + 大物 186</div></div>
    <div class="fact"><div class="fact__label">${icon('file', 14)} 模拟卷</div><div class="fact__value">9</div><div class="fact__sub">线代 3 + 高数 3 + 大物 3</div></div>
    <div class="fact"><div class="fact__label">${icon('clock', 14)} 更新</div><div class="fact__value">${esc(SITE.updatedAt)}</div><div class="fact__sub">持续补充内容</div></div>
  </section>
  <section class="section"><div class="section-head"><div class="section-head__left"><div class="section-head__kicker">NEW REVIEW SITES</div><h2>期末复习站</h2><p>三个按同济课程整理的新站点：全书知识点、题库、模拟卷、错题本与免费资源。</p></div><a class="section-head__link" href="#/projects">全部项目 ${icon('arrowRight', 14)}</a></div><div class="home-paths">${featured.map(projectCard).join('')}</div></section>
  ${recent.length ? `<section class="section"><div class="section-head"><div class="section-head__left"><div class="section-head__kicker">RECENT</div><h2>最近访问</h2></div></div><div class="grid grid--2">${recent.map(projectCard).join('')}</div></section>` : ''}
  <section class="section"><div class="section-head"><div class="section-head__left"><div class="section-head__kicker">ROUTES</div><h2>从哪开始？</h2><p>先选一门课，按“知识点 → 刷题 → 模拟卷 → 错题回看”的顺序走。</p></div><a class="section-head__link" href="#/routes">完整路线 ${icon('arrowRight', 14)}</a></div><div class="grid grid--2">${ROUTES.slice(0, 3).map((r, i) => `<a class="path-card" href="${esc(PROJECTS[i].url)}" target="_blank" rel="noopener" data-project-link="${esc(PROJECTS[i].id)}"><span class="path-card__no">ROUTE 0${i + 1}</span><h3>${esc(r.title)}</h3><p>${esc(r.steps.join(' → '))}</p><div class="path-card__foot"><span>打开 ${esc(PROJECTS[i].short)}</span>${icon('arrowRight', 16)}</div></a>`).join('')}</div></section>`;
}
function renderProjects() {
  const cats = ['全部', ...new Set(PROJECTS.map((p) => p.category))];
  const kw = ui.query.trim().toLowerCase();
  const list = PROJECTS.filter((p) => {
    if (ui.category !== '全部' && p.category !== ui.category) return false;
    if (kw) { const hay = `${p.name} ${p.desc} ${p.tags.join(' ')} ${p.for} ${p.category}`.toLowerCase(); if (!kw.split(/\s+/).every((w) => hay.includes(w))) return false; }
    return true;
  });
  return `${pageHead('ALL PROJECTS', '全部项目', `共 ${PROJECTS.length} 个项目。每个项目独立运行；点击卡片打开对应 GitHub Pages 站点或仓库。`, `<a class="btn btn--soft btn--sm" href="${esc(SITE.repoUrl)}" target="_blank" rel="noopener">${icon('github', 14)} 学习中心仓库</a>`)}
  <div class="res-toolbar"><div class="res-search">${icon('search', 17)}<input class="input" id="projSearch" type="search" placeholder="搜索项目、标签、用途…" value="${esc(ui.query)}" autocomplete="off"></div><div class="res-filter-row"><span class="res-filter-label">分类</span><div class="res-chips">${cats.map((c) => `<button type="button" class="filter-chip ${ui.category === c ? 'is-active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div></div><div class="res-meta-row"><span class="res-count"><strong>${list.length}</strong> / ${PROJECTS.length} 个项目 · 已收藏 <strong>${Store.get().bookmarks.filter((id) => projectMap.has(id)).length}</strong></span></div></div>
  <div class="grid grid--2" id="projGrid">${list.length ? list.map(projectCard).join('') : `<div class="empty"><div class="empty__icon">${icon('search', 26)}</div><div><strong>没有匹配的项目</strong><p>试试减少筛选条件或清空搜索词。</p></div></div>`}</div>`;
}
function renderFavorites() {
  const list = PROJECTS.filter((p) => Store.get().bookmarks.includes(p.id));
  return `${pageHead('FAVORITES', '我的收藏', '收藏会保存在本机浏览器；在项目卡片右上角点书签即可收藏。')}<div class="grid grid--2">${list.length ? list.map(projectCard).join('') : `<div class="empty"><div class="empty__icon">${icon('bookmark', 26)}</div><div><strong>还没有收藏</strong><p>去“全部项目”挑几个常用的站点收藏起来。</p></div></div>`}</div>`;
}
function renderRoutes() {
  return `${pageHead('STUDY ROUTES', '学习路线', '每门课都按“知识点 → 刷题 → 模拟卷 → 错题回看”的顺序推进。路线不是死的，按自己的考试时间调整。')}<div class="grid grid--2">${ROUTES.map((r, i) => { const p = PROJECTS[i]; return `<article class="card"><div class="card__label">ROUTE 0${i + 1}</div><h2 class="card__title">${esc(r.title)}</h2><div class="stack" style="margin:12px 0;">${r.steps.map((s, j) => `<div class="today-task"><span class="num">0${j + 1}</span><span>${esc(s)}</span></div>`).join('')}</div>${p ? `<a class="btn btn--accent btn--sm" href="${esc(p.url)}" target="_blank" rel="noopener" data-project-link="${esc(p.id)}">打开 ${esc(p.short)} ${icon('arrowRight', 14)}</a>` : ''}</article>`; }).join('')}</div>`;
}
function renderAbout() {
  return `${pageHead('ABOUT', '关于学习中心', '这是一个静态入口站：不登录、不收集数据，只负责把各个学习站串起来。')}
  <div class="grid grid--2"><article class="card"><div class="card__label">WHAT</div><h2 class="card__title">一个入口，多个独立站点</h2><p class="muted">线代、高数、大物 B 三个复习站按同济课程内容整理；MCM、化学、跨文化是已有站点；elctranslate 是 Edge 翻译扩展。每个站点独立部署在 GitHub Pages，学习进度保存在各自浏览器的 localStorage。</p></article>
  <article class="card"><div class="card__label">HOW</div><h2 class="card__title">怎么用</h2><p class="muted">从首页或“全部项目”进入对应站点；在复习站内按“知识点 → 题库 → 模拟卷”学习；每个站点侧边栏和页脚都有“← 学习中心”返回入口。</p></article>
  <article class="card"><div class="card__label">DATA</div><h2 class="card__title">数据说明</h2><p class="muted">本站只保存主题偏好、收藏与最近访问；各复习站的进度、错题、笔记保存在各自站点下。清除浏览器数据会丢失本机进度，建议在各站“我的复习档案”里导出 JSON 备份。</p></article>
  <article class="card"><div class="card__label">SOURCE</div><h2 class="card__title">源码与更新</h2><p class="muted">学习中心仓库：<a href="${esc(SITE.repoUrl)}" target="_blank" rel="noopener">github.com/elcatty/tongji-study-hub</a><br>GitHub 主页：<a href="https://github.com/elcatty" target="_blank" rel="noopener">github.com/elcatty</a><br>最近更新：${esc(SITE.updatedAt)}</p></article></div>`;
}
const PAGES = {
  home: { title: '总览', render: renderHome },
  projects: { title: '全部项目', render: renderProjects },
  routes: { title: '学习路线', render: renderRoutes },
  favorites: { title: '我的收藏', render: renderFavorites },
  about: { title: '关于', render: renderAbout },
};
function renderRoute() {
  const route = parseHash();
  const pageId = PAGES[route.pageId] ? route.pageId : 'home';
  const page = PAGES[pageId];
  appEl.innerHTML = `<div class="page-enter">${page.render(route)}</div>`;
  setActiveNav(pageId);
  document.getElementById('crumbCurrent').textContent = page.title;
  document.title = `${page.title} · ${SITE.name}`;
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'auto' });
}
function buildNav() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = NAV.map((g) => `<div class="nav__group"><div class="nav__label">${esc(g.label)}</div>${g.items.map((it) => `<a class="nav__item" href="#/${esc(it.path)}" data-nav="${esc(it.id)}">${icon(it.icon, 18)}<span class="nav__item-text"><span class="nav__item-title">${esc(it.label)}</span><span class="nav__item-desc">${esc(it.desc)}</span></span></a>`).join('')}</div>`).join('');
}
function setActiveNav(id) { document.querySelectorAll('[data-nav]').forEach((el) => { const on = el.dataset.nav === id; el.classList.toggle('is-active', on); if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current'); }); }
function closeSidebar() { sidebar.classList.remove('is-open'); backdrop.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
function openSidebar() { sidebar.classList.add('is-open'); backdrop.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
function currentTheme() { const st = Store.get(); return { mode: st.theme === 'dark' ? 'dark' : 'light', palette: PALETTE_MAP[st.palette] ? st.palette : DEFAULT_PALETTE }; }
function buildThemePanel() {
  if (!themePanel) return;
  themePanel.innerHTML = `<div class="theme-panel__head"><div><strong>主题与配色</strong><span>明暗模式 + 四套配色，选择会保存在本机</span></div><button class="theme-panel__close" type="button" data-theme-close aria-label="关闭主题面板">${icon('x', 14)}</button></div><div class="theme-panel__modes" role="group" aria-label="明暗模式"><button class="theme-mode" type="button" data-theme-mode="light" aria-pressed="false">${icon('sun', 15)} 日间</button><button class="theme-mode" type="button" data-theme-mode="dark" aria-pressed="false">${icon('moon', 15)} 夜间</button></div><div class="theme-panel__label">配色方案 · PALETTE</div><div class="theme-panel__grid">${PALETTES.map((p) => `<button class="palette-opt" type="button" data-palette-option="${p.id}" aria-pressed="false" title="${esc(p.desc)}"><span class="palette-opt__swatch" aria-hidden="true">${p.swatch.map((c) => `<i style="background:${c}"></i>`).join('')}</span><span><span class="palette-opt__name">${esc(p.name)}</span><span class="palette-opt__en">${esc(p.en)}</span></span><span class="palette-opt__check" aria-hidden="true">${icon('check', 12)}</span></button>`).join('')}</div><p class="theme-panel__hint">${icon('checkCircle', 13)} 已自动保存到 localStorage，刷新后保持</p>`;
}
function syncThemePanel() { if (!themePanel) return; const { mode, palette } = currentTheme(); themePanel.querySelectorAll('[data-theme-mode]').forEach((b) => { const on = b.dataset.themeMode === mode; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); }); themePanel.querySelectorAll('[data-palette-option]').forEach((b) => { const on = b.dataset.paletteOption === palette; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); }); }
function openThemePanel() { if (!themePanel) return; syncThemePanel(); themePanel.classList.add('is-open'); themePanel.setAttribute('aria-hidden', 'false'); paletteBtnTop?.setAttribute('aria-expanded', 'true'); paletteBtnSide?.setAttribute('aria-expanded', 'true'); }
function closeThemePanel() { if (!themePanel) return; themePanel.classList.remove('is-open'); themePanel.setAttribute('aria-hidden', 'true'); paletteBtnTop?.setAttribute('aria-expanded', 'false'); paletteBtnSide?.setAttribute('aria-expanded', 'false'); }
function applyTheme() {
  const { mode, palette } = currentTheme(); lastThemeKey = `${mode}|${palette}`;
  document.documentElement.dataset.theme = mode; document.documentElement.dataset.palette = palette;
  const ic = icon(mode === 'dark' ? 'sun' : 'moon', 16);
  const sideBtn = document.getElementById('themeBtnSide'); const topBtn = document.getElementById('themeBtnTop');
  if (sideBtn) { sideBtn.innerHTML = ic; sideBtn.title = mode === 'dark' ? '切换到日间模式' : '切换到夜间模式'; }
  if (topBtn) topBtn.innerHTML = ic;
  if (paletteBtnSide) paletteBtnSide.innerHTML = icon('palette', 16);
  const pal = PALETTE_MAP[palette]; if (paletteBtnLabel) paletteBtnLabel.textContent = pal.name;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pal.meta[mode]);
  syncThemePanel();
}
function buildSearchIndex() {
  const items = [];
  NAV.flatMap((g) => g.items).forEach((it) => items.push({ group: '页面', title: it.label, sub: it.desc, href: `#/${it.path}`, icon: it.icon, keys: `${it.label} ${it.desc}` }));
  PROJECTS.forEach((p) => items.push({ group: '项目', title: p.name, sub: `${p.category} · ${p.desc}`, href: p.url, icon: 'layers', external: true, keys: `${p.name} ${p.desc} ${p.tags.join(' ')} ${p.for}` }));
  ROUTES.forEach((r) => items.push({ group: '路线', title: r.title, sub: r.steps.join(' → '), href: '#/routes', icon: 'route', keys: `${r.title} ${r.steps.join(' ')}` }));
  return items;
}
function openSearch() { searchModal.classList.add('is-open'); searchInput.value = ''; renderSearch(''); setTimeout(() => searchInput.focus(), 30); }
function closeSearch() { searchModal.classList.remove('is-open'); }
function renderSearch(q) {
  const term = q.trim().toLowerCase(); const idx = buildSearchIndex(); let hits;
  if (!term) hits = idx.slice(0, 16);
  else { const words = term.split(/\s+/).filter(Boolean); hits = idx.map((i) => { const hay = `${i.title} ${i.sub} ${i.keys}`.toLowerCase(); let score = 0; words.forEach((w) => { if (hay.includes(w)) score += 1; if (i.title.toLowerCase().includes(w)) score += 3; }); return { i, score }; }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 20).map((x) => x.i); }
  searchHits = hits; searchIndex = 0;
  if (!hits.length) { searchResults.innerHTML = `<div class="search-empty">没有找到“${esc(q)}”。试试“线性代数”“物理”“MCM”“翻译”。</div>`; return; }
  let html = ''; let lastGroup = '';
  hits.forEach((h, i) => { if (h.group !== lastGroup) { html += `<div class="search-group__label">${esc(h.group)}</div>`; lastGroup = h.group; } html += `<a class="search-hit ${i === 0 ? 'is-selected' : ''}" href="${esc(h.href)}" ${h.external ? 'target="_blank" rel="noopener"' : 'data-search-internal'} data-idx="${i}"><span class="search-hit__icon">${icon(h.icon, 16)}</span><span class="search-hit__text"><strong>${esc(h.title)}</strong><span>${esc(h.sub)}</span></span><span class="search-hit__type">${esc(h.group)}${h.external ? ' ↗' : ''}</span></a>`; });
  searchResults.innerHTML = html;
}
function moveSearch(delta) { if (!searchHits.length) return; searchIndex = (searchIndex + delta + searchHits.length) % searchHits.length; searchResults.querySelectorAll('.search-hit').forEach((el, i) => el.classList.toggle('is-selected', i === searchIndex)); searchResults.querySelector('.search-hit.is-selected')?.scrollIntoView({ block: 'nearest' }); }

menuBtn.addEventListener('click', () => sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar());
backdrop.addEventListener('click', closeSidebar);
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.getElementById('themeBtnSide').addEventListener('click', () => { Store.setTheme(Store.get().theme === 'dark' ? 'light' : 'dark'); applyTheme(); });
document.getElementById('themeBtnTop').addEventListener('click', () => { Store.setTheme(Store.get().theme === 'dark' ? 'light' : 'dark'); applyTheme(); });
paletteBtnTop?.addEventListener('click', (e) => { e.stopPropagation(); themePanel?.classList.contains('is-open') ? closeThemePanel() : openThemePanel(); });
paletteBtnSide?.addEventListener('click', (e) => { e.stopPropagation(); themePanel?.classList.contains('is-open') ? closeThemePanel() : openThemePanel(); });
themePanel?.addEventListener('click', (e) => {
  if (e.target.closest('[data-theme-close]')) { closeThemePanel(); return; }
  const modeBtn = e.target.closest('[data-theme-mode]'); if (modeBtn) { Store.setTheme(modeBtn.dataset.themeMode); applyTheme(); return; }
  const palBtn = e.target.closest('[data-palette-option]'); if (palBtn) { Store.setPalette(palBtn.dataset.paletteOption); applyTheme(); toast(`已切换配色：${PALETTE_MAP[palBtn.dataset.paletteOption].name}`, 'success'); }
});
document.addEventListener('click', (e) => { if (!themePanel?.classList.contains('is-open')) return; if (themePanel.contains(e.target) || e.target.closest('#paletteBtnTop') || e.target.closest('#paletteBtnSide')) return; closeThemePanel(); });
searchModal.addEventListener('click', (e) => { if (e.target.closest('[data-search-close]')) closeSearch(); if (e.target.closest('[data-search-internal]')) closeSearch(); });
searchInput.addEventListener('input', () => renderSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1); } else if (e.key === 'Enter') { e.preventDefault(); const hit = searchHits[searchIndex]; if (!hit) return; if (hit.external) window.open(hit.href, '_blank', 'noopener'); else navigate(hit.href.replace(/^#\/?/, '')); closeSearch(); } else if (e.key === 'Escape') closeSearch(); });
document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) { e.preventDefault(); openSearch(); } else if (e.key === 'Escape') { closeSearch(); closeSidebar(); closeThemePanel(); } });

appEl.addEventListener('click', (e) => {
  const fav = e.target.closest('[data-fav]');
  if (fav) { Store.toggleBookmark(fav.dataset.fav); toast(Store.get().bookmarks.includes(fav.dataset.fav) ? '已收藏' : '已取消收藏', 'success'); renderRoute(); return; }
  const cat = e.target.closest('[data-cat]');
  if (cat) { ui.category = cat.dataset.cat; renderRoute(); return; }
  const link = e.target.closest('[data-project-link]');
  if (link) { pushRecent(link.dataset.projectLink); }
});
appEl.addEventListener('input', (e) => {
  if (e.target.id !== 'projSearch') return;
  const val = e.target.value; ui.query = val; const y = window.scrollY; renderRoute(); window.scrollTo(0, y); const el = document.getElementById('projSearch'); if (el) { el.focus(); try { el.setSelectionRange(val.length, val.length); } catch (err) { /* noop */ } }
});
window.addEventListener('hashchange', () => { closeSearch(); renderRoute(); });

buildNav();
const sideRepo = document.getElementById('sideRepo'); const footerRepo = document.getElementById('footerRepo');
if (sideRepo) sideRepo.href = SITE.repoUrl; if (footerRepo) footerRepo.href = SITE.repoUrl;
const hubLink = document.getElementById('hubLink'); if (hubLink) hubLink.href = '#/';
buildThemePanel(); applyTheme();
Store.subscribe(() => { const { mode, palette } = currentTheme(); if (`${mode}|${palette}` !== lastThemeKey) applyTheme(); });
renderRoute();
window.HUB = { navigate };
