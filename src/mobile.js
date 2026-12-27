/* =====================================================================
   Windows Editions Guide — Normal Mobile Website (Fluent 2 Skin)
   Natural document flow, sticky header + slide-down drawer, zero app trap.
   Shares ONLY window.WE_DATA (src/data.js). Exact 2026-12-26 verified data.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.WE_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICONS = {
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8 8"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>'
  };

  const ROLE_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    pro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12.5" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/></svg>',
    workstations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="7" rx="1.8"/><rect x="3.5" y="13" width="17" height="7" rx="1.8"/><path d="M7.5 7.5h.01M7.5 16.5h.01M11.5 7.5h5M11.5 16.5h5"/></svg>',
    enterprise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V20"/><path d="M16 10h3a1 1 0 0 1 1 1v9"/><path d="M2.5 20h19"/><path d="M8 8h1.5M11.5 8H13M8 12h1.5M11.5 12H13M8 16h1.5M11.5 16H13"/></svg>',
    education: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14Z"/><path d="M6 11.5V16c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.5"/><path d="M21 10v5"/></svg>',
    proedu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v16H5.5A2.5 2.5 0 0 1 3 17.5Z"/><path d="M21 6.5A2.5 2.5 0 0 0 18.5 4H12v16h6.5a2.5 2.5 0 0 0 2.5-2.5Z"/></svg>',
    ltsc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>',
    iot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".6"/><path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3"/></svg>'
  };

  const I18N = {
    zh: {
      brand: 'Windows 版本指南', navHome: '首页', navW11: 'Windows 11 版本', navW10: 'Windows 10 版本',
      navCompare: '版本对比', navWizard: '3 步选型向导', navSearch: '搜索版本与功能',
      themeSys: '外观：跟随系统', themeLight: '外观：浅色', themeDark: '外观：深色',
      langLbl: '语言', langNext: 'English', notesLbl: '数据说明与核对日期', desktopLbl: '切换到桌面版', msLbl: 'Microsoft 官网',
      eyebrow: '官方核对 2026-12-26 · 无虚构跑分',
      heroH1: '买电脑、装系统，该选哪个 Windows 版本？',
      heroLead: '不堆无意义跑分，只保留支持周期、真实功能差异、硬件上限与微软官方入口。',
      browseBtn: '浏览全部版本', compareBtn: '对比版本差异', wizardLink: '3 步选型向导 →',
      tlTitle: '支持周期速览', tlNow: '核对点 2026-12', tlHint: '注意：Windows 10 LTSC 2021 主流支持将于 2027-01-12 结束（付费 ESU 可延至 2030-01-08）。',
      tlW10: 'Win 10 常规', tlW10L: 'Win 10 LTSC', tlW11M: 'Win 11 家/专', tlW11E: 'Win 11 企/LTSC', tlW11I: 'Win 11 IoT',
      ended: '已止', until: '至',
      recTitle: '常见场景速选', seeAll: '查看全部 →',
      pairsTitle: '常见对比', faqTitle: '常见疑问',
      catAll: '全部', catCommon: '常见', catHome: '家庭', catPro: '专业', catEnt: '企业', catEdu: '教育', catLtsc: 'LTSC',
      grpPersonal: '个人与办公', grpOrg: '组织与教育', grpFixed: '长期固定通道',
      details: '查看详情', addCmp: '对比', picked: '已选', trayHint: '再选 1 个版本', trayGo: '去对比',
      ramLbl: '内存', chLbl: '渠道',
      cmpTitle: '版本对比', share: '复制链接', copied: '对比链接已复制', copyFail: '请复制地址栏链接',
      cmpDiffWord: '相差', cmpItemUnit: '项', cmpSameAll: '两个版本参数与功能完全一致',
      hwTitle: '硬件上限对比', hwNote: '内存按对数比例 · 非跑分',
      maxRam: '最大内存', sockets: 'CPU 插槽', cores: '逻辑核心', support: '支持状态', channel: '授权渠道', update: '更新节奏',
      modeDiff: '仅看差异', modeAll: '全部参数', modeSpec: '单项查看', pickEdition: '选择版本',
      yes: '✓ 支持', no: '— 不支持', sameFold: '其余相同项',
      back: '返回', cmpOther: '对比其他', fitYes: '适合场景', fitNo: '不包含',
      featList: '功能支持清单', reqTitle: '最低硬件要求', hwSrc: 'Microsoft Learn 官方上限',
      wizTitle: '3 步选型向导', restart: '重来', prev: '上一步', next: '下一步', seeRes: '查看推荐', recTag: '首选推荐', altTag: '备选方案', cmpPairBtn: '对比这两版',
      searchTitle: '搜索', searchPh: '搜索版本或功能（如 BitLocker、LTSC）', searchBtn: '搜索', hotTitle: '热门关键词', noRes: '未找到匹配版本，试试其他关键词。',
      footerNote: '非官方独立参考，与 Microsoft 无隶属关系 · 核对 2026-12-26', sockU: '路', coreU: '核'
    },
    en: {
      brand: 'Win Editions Guide', navHome: 'Home', navW11: 'Windows 11 Editions', navW10: 'Windows 10 Editions',
      navCompare: 'Compare', navWizard: '3-Step Advisor', navSearch: 'Search editions',
      themeSys: 'Theme: System', themeLight: 'Theme: Light', themeDark: 'Theme: Dark',
      langLbl: 'Language', langNext: '中文', notesLbl: 'Data notes & scope', desktopLbl: 'Desktop view', msLbl: 'Microsoft.com',
      eyebrow: 'Verified 2026-12-26 · No fake scores',
      heroH1: 'Which Windows edition should you pick?',
      heroLead: 'No fake benchmarks — just official lifecycles, real feature diffs, hardware limits, and Microsoft links.',
      browseBtn: 'Browse editions', compareBtn: 'Compare editions', wizardLink: '3-step advisor →',
      tlTitle: 'Support timeline', tlNow: 'Today 2026-12', tlHint: 'Note: Windows 10 LTSC 2021 mainstream ends 2027-01-12 (paid ESU up to 2030-01-08).',
      tlW10: 'Win 10 22H2', tlW10L: 'Win 10 LTSC', tlW11M: 'Win 11 Home/Pro', tlW11E: 'Win 11 Ent/LTSC', tlW11I: 'Win 11 IoT',
      ended: 'Ended', until: 'to',
      recTitle: 'Pick by scenario', seeAll: 'View all →',
      pairsTitle: 'Popular comparisons', faqTitle: 'FAQ',
      catAll: 'All', catCommon: 'Common', catHome: 'Home', catPro: 'Pro', catEnt: 'Enterprise', catEdu: 'Education', catLtsc: 'LTSC',
      grpPersonal: 'Personal & Work', grpOrg: 'Org & Education', grpFixed: 'Long-Term Fixed',
      details: 'Details', addCmp: 'Compare', picked: 'Added', trayHint: 'pick 1 more', trayGo: 'Compare',
      ramLbl: 'RAM', chLbl: 'Channel',
      cmpTitle: 'Compare', share: 'Copy link', copied: 'Link copied', copyFail: 'Copy URL from address bar',
      cmpDiffWord: 'differ in', cmpItemUnit: 'items', cmpSameAll: 'Both editions match on all specs & features',
      hwTitle: 'Hardware limits', hwNote: 'RAM log scale · Not benchmark',
      maxRam: 'Max RAM', sockets: 'CPU sockets', cores: 'Logical cores', support: 'Support', channel: 'Channel', update: 'Updates',
      modeDiff: 'Diffs', modeAll: 'All', modeSpec: 'By spec', pickEdition: 'Pick edition',
      yes: '✓ Yes', no: '— No', sameFold: 'Identical items',
      back: 'Back', cmpOther: 'Compare', fitYes: 'Best for', fitNo: 'Not included',
      featList: 'Feature checklist', reqTitle: 'Minimum specs', hwSrc: 'Microsoft Learn Limits',
      wizTitle: '3-Step Advisor', restart: 'Restart', prev: 'Back', next: 'Next', seeRes: 'See pick', recTag: 'Top pick', altTag: 'Alternative', cmpPairBtn: 'Compare these two',
      searchTitle: 'Search', searchPh: 'Search e.g. BitLocker, LTSC, 6 TB', searchBtn: 'Go', hotTitle: 'Popular', noRes: 'No matching editions found.',
      footerNote: 'Unofficial reference · Not affiliated with Microsoft · Verified 2026-12-26', sockU: 'sockets', coreU: 'logical'
    }
  };

  const FAQ = [
    { qZh: '普通家用电脑能装 LTSC 吗？', qEn: 'Should home PCs run LTSC?', aZh: '不建议。LTSC 没有 Microsoft Store 和年度功能更新，仅供医疗、工控、自助终端等固定设备；日常和游戏请选 Windows 11 Home 或 Pro。', aEn: 'No. LTSC omits the Microsoft Store and feature updates — it is meant for kiosks, medical, and industrial devices. Use Home or Pro for everyday PCs.' },
    { qZh: 'Windows 10 现在还能继续用吗？', qEn: 'Is Windows 10 still supported?', aZh: '常规 22H2 已于 2025-10-14 结束支持（消费级 ESU 至 2027-10-12，商业 ESU 最多至 2028-10-10）；LTSC 2021 主流支持将于 2027-01-12 结束。', aEn: 'Standard 22H2 ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10). LTSC 2021 mainstream ends 2027-01-12.' },
    { qZh: '哪个版本支持 4 路 CPU 与 ReFS？', qEn: 'Which edition supports 4 CPU sockets?', aZh: '仅 Windows 11 Pro for Workstations 支持 4 路 CPU 与 ReFS / SMB Direct；企业版、LTSC 和 IoT 最高 2 路 CPU（6 TB 内存、256 核）。', aEn: 'Only Windows 11 Pro for Workstations supports 4 sockets and ReFS / SMB Direct; Enterprise, LTSC & IoT max out at 2 sockets (6 TB RAM).' },
    { qZh: 'IoT Enterprise LTSC 与普通 LTSC 差在哪？', qEn: 'LTSC vs IoT Enterprise LTSC?', aZh: '核心二进制相同，主要区别是授权与周期：Win 11 IoT LTSC 支持 10 年至 2034-10-10（受限硬件可选 2 GB 内存启动），普通 LTSC 为 5 年至 2029-10-09。', aEn: 'Core binaries match. Key difference is licensing & support length: IoT LTSC 2024 gets 10 years (to 2034-10-10; optional 2 GB RAM) vs 5 years (to 2029-10-09).' }
  ];

  const WIZ = [
    { key: 'os', zh: '打算安装哪一代系统？', en: 'Which generation?', opts: [
      ['11', 'Windows 11（推荐）', 'Windows 11 (Recommended)', '主流支持至 2028–2034 年', 'Supported through 2028–2034'],
      ['10', 'Windows 10（旧机/维护）', 'Windows 10 (Legacy)', '22H2 已停更，仅评估 ESU 或 LTSC', '22H2 ended — ESU or LTSC only']
    ]},
    { key: 'use', zh: '主要用途是什么？', en: 'What is the main use?', opts: [
      ['daily', '日常办公、影音与游戏', 'Everyday & gaming', '个人电脑直接选 Home', 'Personal laptops & gaming'],
      ['dev', '开发、虚拟化与远程办公', 'Dev, VMs & remote work', '含 BitLocker、Hyper-V 与 RDP', 'BitLocker, Hyper-V & RDP Host'],
      ['ws', '多路 CPU 工作站', 'Multi-socket workstation', '4 路 CPU / 6 TB / ReFS', '4 sockets / 6 TB / ReFS'],
      ['org', '企业统一部署', 'Enterprise fleet', 'Credential Guard 与 36 个月周期', 'Compliance & 36-mo cycle'],
      ['edu', '学校机房 / 教学', 'Education & labs', '教育批量许可与教学工具', 'Academic volume & tools'],
      ['fixed', '医疗、工控或专用终端', 'Fixed-function device', '无需商店，仅收安全修复', 'No Store, security patches only']
    ]},
    { key: 'life', zh: '更新节奏偏好？', en: 'Update preference?', opts: [
      ['main', '正常接收年度功能更新', 'Annual feature updates', '主流通道，兼容最新应用与硬件', 'Store & full hardware support'],
      ['fixed', '功能固定不变（5–10 年）', 'Fixed features (5–10 yrs)', '无 Microsoft Store，仅安全修复', 'Security fixes only, no Store']
    ]}
  ];

  const STORE_KEY = 'we-guide-v4';
  const CATS = ['all', 'common', 'home', 'pro', 'enterprise', 'education', 'ltsc'];
  const HOT = ['BitLocker', 'Hyper-V', 'LTSC', 'ESU', 'ReFS', 'Sandbox', 'RDP', '6 TB', '2034'];
  const TL_START = Date.parse('2024-01-01');
  const TL_END = Date.parse('2035-01-01');
  const TL_TODAY = Date.parse(D.meta.snapshotDate);
  const pct = (ms) => Math.max(0, Math.min(100, ((ms - TL_START) / (TL_END - TL_START)) * 100));
  const parseEnd = (ed) => {
    const m = (ed.supportLabelZh || '').match(/\d{4}-\d{2}-\d{2}/);
    return m ? Date.parse(m[0]) : TL_TODAY;
  };

  const load = () => {
    const b = {
      lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
      themePref: 'system', os: '11', filter: 'all',
      pair: ['w11-home', 'w11-pro'], pending: null, cmpMode: 'diff',
      specKey: 'support', search: '', pickerSlot: null,
      wiz: { step: 0, answers: { os: '11' }, done: false }
    };
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      if (s.lang === 'zh' || s.lang === 'en') b.lang = s.lang;
      if (['system', 'light', 'dark'].includes(s.themePref)) b.themePref = s.themePref;
      if (s.os === '11' || s.os === '10') b.os = s.os;
      if (Array.isArray(s.mobilePair) && s.mobilePair.length === 2 && D.editions[s.mobilePair[0]] && D.editions[s.mobilePair[1]]) b.pair = s.mobilePair;
    } catch {}
    return b;
  };
  const state = Object.assign(load(), { view: 'home', detailId: null, prevView: 'home' });
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang, themePref: state.themePref, os: state.os, mobilePair: state.pair
      }));
    } catch {}
  };

  const t = (k) => I18N[state.lang][k] ?? k;
  const pick = (o, k) => state.lang === 'zh' ? o[k + 'Zh'] : o[k + 'En'];
  const fmtSockets = (n) => state.lang === 'zh' ? `${n} 路` : `${n} ${n === 1 ? 'socket' : 'sockets'}`;
  const listFor = (os = state.os) => D.order[os].map((id) => D.editions[id]);
  const allEds = () => [...listFor('11'), ...listFor('10')];
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');
  const mainEl = $('#main');

  let toastTimer;
  const hideToast = () => { clearTimeout(toastTimer); $('#toast').classList.remove('show'); };
  const notify = (msg) => {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  };

  const applyTheme = () => {
    const dark = state.themePref === 'dark' || (state.themePref === 'system' && sysDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1d222a' : '#f7f9fd');
  };

  const syncChrome = () => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('brand');
    $('#brandName').textContent = t('brand');
    $('#headerSearchInput').placeholder = t('searchPh');
    $('#headerSearchBtn').textContent = t('searchBtn');
    const showTray = Boolean(state.pending) && (state.view === 'store' || state.view === 'search');
    $('#cmpTray').hidden = !showTray;
    document.body.classList.toggle('tray-open', showTray);
    if (showTray) {
      const pe = D.editions[state.pending];
      $('#cmpTrayDot').style.setProperty('--dot', pe.color);
      $('#cmpTrayText').textContent = `W${pe.os} ${pick(pe, 'short')} · ${t('trayHint')}`;
      $('#cmpTrayGo').textContent = t('trayGo');
    }
    $('#siteFooter').innerHTML = `<div class="footer-inner">
      <span>${t('footerNote')}</span>
      <div class="footer-links">
        <button type="button" data-open-notes>${t('notesLbl')}</button>
        <a href="index.html?view=desktop${location.hash}">${t('desktopLbl')}</a>
        <a href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer">${t('msLbl')} ↗</a>
      </div>
    </div>`;
    applyTheme();
  };

  const syncLayerLock = () => {
    const open = !$('#menuDrawer').hidden || !$('#modalLayer').hidden;
    document.body.classList.toggle('layer-open', open);
  };

  const closeDrawer = () => { $('#menuDrawer').hidden = true; $('#menuToggle').setAttribute('aria-expanded', 'false'); syncLayerLock(); };
  const openDrawer = () => {
    closeSearchDrop();
    const th = state.themePref === 'system' ? t('themeSys') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    $('#drawerLinks').innerHTML = `
      <button type="button" class="${state.view === 'home' ? 'active' : ''}" data-go="home">${t('navHome')}</button>
      <button type="button" class="${state.view === 'store' && state.os === '11' ? 'active' : ''}" data-go-store="11">${t('navW11')}</button>
      <button type="button" class="${state.view === 'store' && state.os === '10' ? 'active' : ''}" data-go-store="10">${t('navW10')}</button>
      <button type="button" class="${state.view === 'compare' ? 'active' : ''}" data-go="compare">${t('navCompare')}</button>
      <button type="button" class="${state.view === 'wizard' ? 'active' : ''}" data-go="wizard">${t('navWizard')}</button>
      <button type="button" class="${state.view === 'search' ? 'active' : ''}" data-go="search">${t('navSearch')}</button>`;
    $('#drawerUtils').innerHTML = `
      <button type="button" data-cycle-theme><span>${th}</span><span>↻</span></button>
      <button type="button" data-toggle-lang><span>${t('langLbl')}</span><span>${t('langNext')}</span></button>
      <button type="button" data-open-notes><span>${t('notesLbl')}</span><span>›</span></button>
      <a href="index.html?view=desktop${location.hash}"><span>${t('desktopLbl')}</span><span>↗</span></a>`;
    $('#menuDrawer').hidden = false;
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    syncLayerLock();
  };

  const closeSearchDrop = () => { $('#searchDrop').hidden = true; $('#searchToggle').setAttribute('aria-expanded', 'false'); };
  const openSearchDrop = () => {
    closeDrawer();
    $('#searchDrop').hidden = false;
    $('#searchToggle').setAttribute('aria-expanded', 'true');
    const i = $('#headerSearchInput');
    i.value = state.search;
    $('#headerSearchClear').hidden = !state.search.length;
    i.focus();
  };

  const openModal = (title, html) => {
    closeDrawer();
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = html;
    $('#modalLayer').hidden = false;
    syncLayerLock();
  };
  const closeModal = () => { $('#modalLayer').hidden = true; state.pickerSlot = null; syncLayerLock(); };

  /* ---------------- Shared Card Templates (Fluent 2) ---------------- */
  const editionCardHTML = (e, showOs = false) => {
    const picked = state.pending === e.id;
    return `<article class="card ed-card">
      <div class="ed-top">
        <span class="role-icon" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
        <div class="ed-info">
          <div class="ed-title-row">
            <strong>${esc(showOs ? `Win ${e.os} ` : '')}${esc(e.name.replace(/^Windows \d+ /, ''))}</strong>
            <span class="badge ${e.supportState}">${esc(pick(e, 'supportShort'))}</span>
          </div>
          <p class="ed-desc">${esc(pick(e, 'desc'))}</p>
        </div>
      </div>
      <div class="ed-specs">
        <span>${t('ramLbl')} <strong>${e.ram}</strong></span>
        <span>${t('chLbl')} <strong>${esc(pick(e, 'channels'))}</strong></span>
      </div>
      <div class="ed-actions">
        <button class="btn btn-secondary" type="button" data-detail="${e.id}">${t('details')}</button>
        <button class="btn btn-ghost${picked ? ' picked' : ''}" type="button" data-queue="${e.id}">${picked ? t('picked') : `+ ${t('addCmp')}`}</button>
      </div>
    </article>`;
  };

  /* ---------------- View 1: Home (Normal Fluent Mobile Webpage) ---------------- */
  function renderHome() {
    const os = state.os;
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const tracks = [
      { id: 'w10-home', lbl: t('tlW10'), end: '2025-10-14', cls: 'bad', txt: `${t('ended')} 2025` },
      { id: 'w10-ltsc', lbl: t('tlW10L'), end: '2027-01-12', cls: 'warn', txt: `${t('until')} 2027-01` },
      { id: 'w11-home', lbl: t('tlW11M'), end: '2028-10-10', cls: 'ok', txt: `${t('until')} 2028-10` },
      { id: 'w11-enterprise', lbl: t('tlW11E'), end: '2029-10-09', cls: 'ok', txt: `${t('until')} 2029-10` },
      { id: 'w11-iot', lbl: t('tlW11I'), end: '2034-10-10', cls: 'iot', txt: `${t('until')} 2034-10` }
    ];
    const picks = os === '11' ? ['w11-home', 'w11-pro', 'w11-ltsc'] : ['w10-home', 'w10-pro', 'w10-ltsc'];
    const pairs = [
      ['w11-home', 'w11-pro', 'Win 11 Home vs Pro', '差 BitLocker、Hyper-V 与 2 TB 内存', 'BitLocker, Hyper-V & 2 TB RAM'],
      ['w11-pro', 'w10-pro', 'Win 11 vs Win 10 Pro', '功能接近，差 2028 安全更新周期', 'Main diff: active support to 2028'],
      ['w11-enterprise', 'w11-ltsc', 'Enterprise vs LTSC', '差 Microsoft Store 与功能更新方式', 'Store, Sandbox & update cadence'],
      ['w11-ltsc', 'w11-iot', 'LTSC vs IoT LTSC', '功能相同，支持期 5 年 vs 10 年', '5-year vs 10-year support length']
    ];

    mainEl.innerHTML = `<div class="page">
      <section class="hero-home">
        <div class="eyebrow">${t('eyebrow')}</div>
        <h1 class="page-h1">${t('heroH1')}</h1>
        <p class="page-lead">${t('heroLead')}</p>
        <div class="cta-row">
          <button class="btn btn-primary" type="button" data-go-store="${os}">${t('browseBtn')}</button>
          <button class="btn btn-secondary" type="button" data-go="compare">${t('compareBtn')}</button>
        </div>
        <div class="cta-link-row">
          <button class="inline-link" type="button" data-go="wizard">${t('wizardLink')}</button>
        </div>
      </section>

      <section class="section">
        <div class="sec-head"><h2>${t('tlTitle')}</h2><a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft ↗</a></div>
        <div class="card card-pad">
          <div class="tl-legend"><span>2024 – 2034</span><strong>${t('tlNow')}</strong></div>
          ${tracks.map((tr) => `<button type="button" class="tl-row" data-detail="${tr.id}">
            <span class="tl-meta"><strong>${tr.lbl}</strong><span class="tl-status ${tr.cls === 'iot' ? 'ok' : tr.cls}">${tr.txt}</span></span>
            <span class="tl-track"><span class="tl-fill ${tr.cls}" style="width:${pct(Date.parse(tr.end)).toFixed(1)}%"></span><span class="tl-now" style="left:${nowLeft}%" aria-hidden="true"></span></span>
          </button>`).join('')}
          <div class="tl-ticks"><span>24</span><span>26</span><span>28</span><span>30</span><span>32</span><span>34</span></div>
          <p class="tl-note">${t('tlHint')}</p>
        </div>
      </section>

      <section class="section">
        <div class="sec-head"><h2>${t('recTitle')}</h2><button type="button" data-go-store="${os}">${t('seeAll')}</button></div>
        <div class="os-switch" style="margin-top:0" role="group" aria-label="Windows version">
          <button type="button" class="${os === '11' ? 'active' : ''}" data-os="11" aria-pressed="${os === '11'}">Windows 11</button>
          <button type="button" class="${os === '10' ? 'active' : ''}" data-os="10" aria-pressed="${os === '10'}">Windows 10</button>
        </div>
        <div class="stack">${picks.map((id) => editionCardHTML(D.editions[id])).join('')}</div>
      </section>

      <section class="section">
        <div class="sec-head"><h2>${t('pairsTitle')}</h2><button type="button" data-go="compare">${t('navCompare')} →</button></div>
        <div class="card">
          ${pairs.map(([a, b, title, dz, de]) => `<button type="button" class="list-row" data-pair="${a},${b}">
            <span class="lr-body">
              <span class="lr-title"><i class="ed-dot" style="--dot:${D.editions[a].color}"></i>${title}<i class="ed-dot" style="--dot:${D.editions[b].color}"></i></span>
              <span class="lr-sub">${state.lang === 'zh' ? dz : de}</span>
            </span>
            <span class="lr-chev">${ICONS.chev}</span>
          </button>`).join('')}
        </div>
      </section>

      <section class="section">
        <div class="sec-head"><h2>${t('faqTitle')}</h2></div>
        <div class="card">
          ${FAQ.map((f) => `<div class="acc-item">
            <button type="button" class="acc-head" data-acc><span>${state.lang === 'zh' ? f.qZh : f.qEn}</span>${ICONS.down}</button>
            <div class="acc-body" hidden>${state.lang === 'zh' ? f.aZh : f.aEn}</div>
          </div>`).join('')}
        </div>
      </section>
    </div>`;
  }

  /* ---------------- View 2: Catalog / Editions ---------------- */
  function renderStore() {
    const os = state.os;
    const all = listFor(os);
    const list = state.filter === 'all' ? all : state.filter === 'common' ? all.filter((e) => e.common) : all.filter((e) => e.cat === state.filter);
    const catLbl = (c) => ({ all: t('catAll'), common: t('catCommon'), home: t('catHome'), pro: t('catPro'), enterprise: t('catEnt'), education: t('catEdu'), ltsc: t('catLtsc') })[c] || c;
    const content = state.filter === 'all'
      ? [
          [t('grpPersonal'), all.filter((e) => ['home', 'pro', 'workstations'].includes(e.role))],
          [t('grpOrg'), all.filter((e) => ['enterprise', 'education', 'proedu'].includes(e.role))],
          [t('grpFixed'), all.filter((e) => ['ltsc', 'iot'].includes(e.role))]
        ].map(([h, items]) => `<h2 class="grp-title">${h}</h2><div class="stack">${items.map((e) => editionCardHTML(e)).join('')}</div>`).join('')
      : `<div class="stack">${list.map((e) => editionCardHTML(e)).join('')}</div>`;

    mainEl.innerHTML = `<div class="page">
      <h1 class="page-h1">Windows ${os} ${state.lang === 'zh' ? '版本目录' : 'Editions'}</h1>
      <div class="os-switch" role="group" aria-label="Windows version">
        <button type="button" class="${os === '11' ? 'active' : ''}" data-os="11" aria-pressed="${os === '11'}">Windows 11</button>
        <button type="button" class="${os === '10' ? 'active' : ''}" data-os="10" aria-pressed="${os === '10'}">Windows 10</button>
      </div>
      <div class="tab-strip">
        ${CATS.map((c) => `<button type="button" class="tab-item${state.filter === c ? ' active' : ''}" data-filter="${c}">${catLbl(c)}</button>`).join('')}
      </div>
      ${content}
    </div>`;
    $('.tab-strip .tab-item.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  /* ---------------- View 3: Compare (Cross-OS + Diff-First + By-Spec) ---------------- */
  const specDefs = () => [
    { key: 'support', label: t('support'), val: (e) => esc(pick(e, 'supportShort')), cmp: (e) => pick(e, 'supportShort') + e.supportState },
    { key: 'channel', label: t('channel'), val: (e) => esc(pick(e, 'channels')), cmp: (e) => pick(e, 'channels') },
    { key: 'update', label: t('update'), val: (e) => esc(pick(e, 'update')), cmp: (e) => pick(e, 'update') },
    ...D.matrixRows.map((r) => ({
      key: r.key, label: state.lang === 'zh' ? r.zh : r.en, isBool: true,
      val: (e) => e.caps[r.key] ? t('yes') : t('no'), cmp: (e) => Boolean(e.caps[r.key])
    }))
  ];

  function renderCompare() {
    const eA = D.editions[state.pair[0]] || D.editions['w11-home'];
    const eB = D.editions[state.pair[1]] || D.editions['w11-pro'];
    state.pair = [eA.id, eB.id];

    const nameA = `${eA.os === eB.os ? '' : 'W' + eA.os + ' '}${pick(eA, 'short')}`;
    const nameB = `${eA.os === eB.os ? '' : 'W' + eB.os + ' '}${pick(eB, 'short')}`;
    const specs = specDefs();
    const hwDiffs = (eA.ramGB !== eB.ramGB ? 1 : 0) + (eA.sockets !== eB.sockets ? 1 : 0) + (eA.cores !== eB.cores ? 1 : 0);
    const diffs = specs.filter((s) => s.cmp(eA) !== s.cmp(eB));
    const sames = specs.filter((s) => s.cmp(eA) === s.cmp(eB));
    const totalDiffs = diffs.length + hwDiffs;
    const logPct = (gb) => Math.max(16, Math.round((Math.log2(gb / 32) / Math.log2(6144 / 32)) * 100));

    const bullets = [];
    const col = state.lang === 'zh' ? '：' : ': ';
    if (eA.ramGB !== eB.ramGB) bullets.push(`${t('maxRam')}${col}${eA.ram} vs ${eB.ram}`);
    if (eA.sockets !== eB.sockets || eA.cores !== eB.cores) bullets.push(`CPU${col}${fmtSockets(eA.sockets)}/${eA.cores} vs ${fmtSockets(eB.sockets)}/${eB.cores}`);
    if (eA.supportLabelZh !== eB.supportLabelZh) bullets.push(`${t('support')}${col}${pick(eA, 'supportShort')} vs ${pick(eB, 'supportShort')}`);
    const fDiffs = diffs.filter((d) => d.isBool);
    if (fDiffs.length) {
      const sep = state.lang === 'zh' ? '、' : ', ';
      const names = fDiffs.slice(0, 3).map((d) => d.label.replace(/（.*?）|\(.*?\)/g, '').replace('Hyper-V', 'Hyper\u2011V').trim()).join(sep);
      bullets.push(state.lang === 'zh' ? `功能差异 ${fDiffs.length} 项：含 ${names}${fDiffs.length > 3 ? ' 等' : ''}` : `${fDiffs.length} feature diffs incl. ${names}`);
    }

    const rowHTML = (it, isDiff) => {
      const aCls = it.key === 'support' ? ` ${eA.supportState}` : it.isBool ? (eA.caps[it.key] ? ' ok' : ' no') : '';
      const bCls = it.key === 'support' ? ` ${eB.supportState}` : it.isBool ? (eB.caps[it.key] ? ' ok' : ' no') : '';
      return `<div class="diff-row${isDiff ? ' is-diff' : ''}">
        <div class="diff-lbl">${esc(it.label)}</div>
        <div class="diff-grid">
          <div class="diff-cell"><span class="diff-who"><i class="ed-dot" style="--dot:${eA.color}"></i>${esc(nameA)}</span><span class="diff-val${aCls}">${it.val(eA)}</span></div>
          <div class="diff-cell"><span class="diff-who"><i class="ed-dot" style="--dot:${eB.color}"></i>${esc(nameB)}</span><span class="diff-val${bCls}">${it.val(eB)}</span></div>
        </div>
      </div>`;
    };

    const specModeList = () => {
      const allS = [
        { key: 'support', label: t('support'), val: (e) => `<span class="tl-status ${e.supportState}">${esc(pick(e, 'supportShort'))}</span>` },
        { key: 'ram', label: t('maxRam'), val: (e) => `<strong>${e.ram}</strong>` },
        { key: 'sockets', label: t('sockets'), val: (e) => `<strong>${fmtSockets(e.sockets)}</strong>` },
        ...D.matrixRows.map((r) => ({ key: r.key, label: state.lang === 'zh' ? r.zh : r.en, val: (e) => e.caps[r.key] ? `<span class="tl-status ok">${t('yes')}</span>` : `<span style="color:var(--muted)">${t('no')}</span>` }))
      ];
      const cur = allS.find((x) => x.key === state.specKey) || allS[0];
      return `<div class="tab-strip" style="margin-top:4px">${allS.map((s) => `<button type="button" class="tab-item${s.key === cur.key ? ' active' : ''}" data-spec="${s.key}">${esc(s.label.replace(/（.*?）|\(.*?\)/g, '').trim())}</button>`).join('')}</div>
        <div class="os-switch" style="margin-top:0">
          <button type="button" class="${state.os === '11' ? 'active' : ''}" data-os="11">Windows 11</button>
          <button type="button" class="${state.os === '10' ? 'active' : ''}" data-os="10">Windows 10</button>
        </div>
        <div class="card">${listFor(state.os).map((e) => `<div class="spec-row"><span class="spec-left"><i class="ed-dot" style="--dot:${e.color}"></i>${esc(pick(e, 'short'))}</span>${cur.val(e)}</div>`).join('')}</div>`;
    };

    const listBlock = state.cmpMode === 'spec'
      ? specModeList()
      : `<div class="card">${(state.cmpMode === 'diff' ? diffs : [...diffs, ...sames]).map((it) => rowHTML(it, it.cmp(eA) !== it.cmp(eB))).join('') || `<div class="card-pad" style="text-align:center;color:var(--muted)">${t('cmpSameAll')}</div>`}</div>
         ${state.cmpMode === 'diff' && sames.length ? `<div class="card" style="margin-top:12px"><div class="acc-item"><button type="button" class="acc-head" data-acc><span>${t('sameFold')}（${sames.length}）</span>${ICONS.down}</button><div class="acc-body" style="padding:0" hidden>${sames.map((it) => rowHTML(it, false)).join('')}</div></div></div>` : ''}`;

    mainEl.innerHTML = `<div class="page" style="padding-bottom:8px">
        <div class="cmp-head-row">
          <h1>${t('cmpTitle')}</h1>
          <button class="btn btn-ghost btn-sm" type="button" data-share>${ICONS.share}${t('share')}</button>
        </div>
      </div>
      <div class="cmp-sticky">
        <div class="cmp-sticky-grid">
          <button type="button" class="slot-btn" data-picker="0" style="--ed:${eA.color}">
            <span class="role-icon sm" style="--ed:${eA.color}">${ROLE_ICONS[eA.role]}</span>
            <span class="slot-txt"><span>Win ${eA.os}</span><strong>${esc(pick(eA, 'short'))}</strong></span>
            <span class="slot-caret">${ICONS.down}</span>
          </button>
          <button type="button" class="swap-btn" data-swap aria-label="Swap">${ICONS.swap}</button>
          <button type="button" class="slot-btn" data-picker="1" style="--ed:${eB.color}">
            <span class="role-icon sm" style="--ed:${eB.color}">${ROLE_ICONS[eB.role]}</span>
            <span class="slot-txt"><span>Win ${eB.os}</span><strong>${esc(pick(eB, 'short'))}</strong></span>
            <span class="slot-caret">${ICONS.down}</span>
          </button>
        </div>
      </div>
      <div class="page" style="padding-top:14px">
        <section class="card card-pad" style="margin-bottom:14px">
          <h2 class="verdict-title">${totalDiffs === 0 ? t('cmpSameAll') : `${esc(nameA)} ${state.lang === 'zh' ? '与' : 'vs'} ${esc(nameB)} ${t('cmpDiffWord')} ${totalDiffs} ${t('cmpItemUnit')}`}</h2>
          ${bullets.length ? `<ul class="verdict-list">${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        </section>

        ${hwDiffs ? `<section class="card card-pad" style="margin-bottom:14px">
          <div class="hbar-head"><h2>${t('hwTitle')}</h2><span>${t('hwNote')}</span></div>
          ${eA.ramGB !== eB.ramGB ? `<div class="hbar-item"><div class="hbar-lbl">${t('maxRam')}</div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eA.color};width:${logPct(eA.ramGB)}%"></span></span><span class="hbar-val">${eA.ram}</span></div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eB.color};width:${logPct(eB.ramGB)}%"></span></span><span class="hbar-val">${eB.ram}</span></div>
          </div>` : ''}
          ${eA.sockets !== eB.sockets ? `<div class="hbar-item"><div class="hbar-lbl">${t('sockets')}</div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eA.color};width:${(eA.sockets / 4) * 100}%"></span></span><span class="hbar-val">${fmtSockets(eA.sockets)}</span></div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eB.color};width:${(eB.sockets / 4) * 100}%"></span></span><span class="hbar-val">${fmtSockets(eB.sockets)}</span></div>
          </div>` : ''}
          ${eA.cores !== eB.cores ? `<div class="hbar-item"><div class="hbar-lbl">${t('cores')}</div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eA.color};width:${(eA.cores / 256) * 100}%"></span></span><span class="hbar-val">${eA.cores} ${t('coreU')}</span></div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eB.color};width:${(eB.cores / 256) * 100}%"></span></span><span class="hbar-val">${eB.cores} ${t('coreU')}</span></div>
          </div>` : ''}
        </section>` : ''}

        <div class="filter-bar">
          <h2>${state.cmpMode === 'spec' ? t('modeSpec') : state.cmpMode === 'all' ? t('modeAll') : t('modeDiff')}</h2>
          <div class="seg-mini">
            <button type="button" class="${state.cmpMode === 'diff' ? 'active' : ''}" data-cmode="diff">${t('modeDiff')}</button>
            <button type="button" class="${state.cmpMode === 'all' ? 'active' : ''}" data-cmode="all">${t('modeAll')}</button>
            <button type="button" class="${state.cmpMode === 'spec' ? 'active' : ''}" data-cmode="spec">${t('modeSpec')}</button>
          </div>
        </div>
        ${listBlock}
      </div>`;
    if (state.cmpMode === 'spec') $('.tab-strip .tab-item.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  /* ---------------- View 4: Detail ---------------- */
  function renderDetail() {
    const ed = D.editions[state.detailId];
    if (!ed) { go('home'); return; }
    const req = D.requirements[ed.os];
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const endPct = pct(parseEnd(ed)).toFixed(1);
    const tlCls = ed.supportState === 'bad' ? 'bad' : ed.supportState === 'warn' ? 'warn' : ed.role === 'iot' ? 'iot' : 'ok';

    mainEl.innerHTML = `<div class="page">
      <button type="button" class="crumb" data-back>${ICONS.back}<span>${t('back')}</span></button>
      <div class="det-head">
        <span class="role-icon lg" style="--ed:${ed.color}">${ROLE_ICONS[ed.role]}</span>
        <div><h1>${esc(ed.name)}</h1><span class="badge ${ed.supportState}">${esc(pick(ed, 'supportLabel'))}</span></div>
      </div>
      <p class="page-lead">${esc(pick(ed, 'desc'))}</p>
      <div class="cta-row" style="margin-bottom:16px">
        <a class="btn btn-primary" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
        <button class="btn btn-secondary" type="button" data-cmp-ed="${ed.id}">${t('cmpOther')}</button>
      </div>

      <div class="card card-pad" style="margin-bottom:14px">
        <div class="tl-legend"><span>2024 – 2034</span><strong>${t('tlNow')}</strong></div>
        <span class="tl-track"><span class="tl-fill ${tlCls}" style="width:${endPct}%"></span><span class="tl-now" style="left:${nowLeft}%" aria-hidden="true"></span></span>
        <p style="font-size:12.5px;color:var(--text-2);margin-top:8px">${esc(pick(ed, 'supportNote'))}</p>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div class="kv-row"><span>${t('maxRam')}</span><strong>${ed.ram}</strong></div>
        <div class="kv-row"><span>${t('sockets')}</span><strong>${fmtSockets(ed.sockets)}</strong></div>
        <div class="kv-row"><span>${t('cores')}</span><strong>${ed.cores} ${t('coreU')}</strong></div>
        <div class="kv-row"><span>${t('update')}</span><strong>${esc(pick(ed, 'update'))}</strong></div>
        <div class="kv-row"><span>${t('channel')}</span><strong>${esc(pick(ed, 'channels'))}</strong></div>
      </div>

      <div class="card card-pad" style="margin-bottom:14px">
        <p style="font-size:13.5px;margin-bottom:8px"><strong>${t('fitYes')}：</strong>${esc(pick(ed, 'fit'))}</p>
        <p style="font-size:13.5px;color:var(--text-2)"><strong>${t('fitNo')}：</strong>${esc(pick(ed, 'excluded'))}</p>
      </div>

      <h2 class="grp-title">${t('featList')}</h2>
      <div class="card" style="margin-bottom:14px">
        ${D.matrixRows.map((r) => `<div class="kv-row"><span>${esc(state.lang === 'zh' ? r.zh : r.en)}</span><strong style="color:${ed.caps[r.key] ? 'var(--ok)' : 'var(--muted)'}">${ed.caps[r.key] ? t('yes') : t('no')}</strong></div>`).join('')}
      </div>

      <h2 class="grp-title">${t('reqTitle')}</h2>
      <div class="card">
        ${req.items.map((it) => `<div class="kv-row"><span>${esc(state.lang === 'zh' ? it.kZh : it.kEn)}</span><strong>${esc(state.lang === 'zh' ? it.vZh : it.vEn)}</strong></div>`).join('')}
        <div class="card-pad" style="border-top:1px solid var(--line);padding:6px 16px"><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;min-height:44px;font-size:13px;font-weight:600">${t('hwSrc')} ↗</a></div>
      </div>
    </div>`;
  }

  /* ---------------- View 5: 3-Step Wizard ---------------- */
  const pickWiz = () => {
    const { os = '11', use = 'daily', life = 'main' } = state.wiz.answers;
    if (use === 'fixed' || life === 'fixed') return [`w${os}-ltsc`, `w${os}-iot`];
    if (use === 'ws' && os === '11') return ['w11-workstations', 'w11-pro'];
    if (use === 'edu') return [`w${os}-education`, `w${os}-proedu`];
    if (use === 'org') return [`w${os}-enterprise`, `w${os}-pro`];
    if (use === 'dev') return [`w${os}-pro`, `w${os}-enterprise`];
    return [`w${os}-home`, `w${os}-pro`];
  };
  function renderWizard() {
    const w = state.wiz;
    const bars = `<div class="wiz-bars">${[0, 1, 2, 3].map((i) => `<span class="${i <= (w.done ? 3 : w.step) ? 'on' : ''}"></span>`).join('')}</div>`;
    if (w.done) {
      const [a, b] = pickWiz();
      const e1 = D.editions[a], e2 = D.editions[b];
      mainEl.innerHTML = `<div class="page">
        <div class="cmp-head-row"><h1>${t('wizTitle')}</h1><button class="btn btn-ghost btn-sm" type="button" data-wreset>${t('restart')}</button></div>
        ${bars}
        <div class="stack">
          <article class="card ed-card">
            <div class="ed-top"><span class="role-icon" style="--ed:${e1.color}">${ROLE_ICONS[e1.role]}</span><div class="ed-info"><div class="ed-title-row"><strong>${esc(e1.name)}</strong><span class="badge ok">${t('recTag')}</span></div><p class="ed-desc">${esc(pick(e1, 'desc'))}</p></div></div>
            <div class="ed-actions"><a class="btn btn-primary" style="flex:1" href="${e1.url}" target="_blank" rel="noopener noreferrer">${esc(pick(e1, 'cta'))}${ICONS.ext}</a><button class="btn btn-secondary" type="button" data-detail="${e1.id}">${t('details')}</button></div>
          </article>
          <article class="card ed-card">
            <div class="ed-top"><span class="role-icon" style="--ed:${e2.color}">${ROLE_ICONS[e2.role]}</span><div class="ed-info"><div class="ed-title-row"><strong>${esc(e2.name)}</strong><span class="badge neutral">${t('altTag')}</span></div><p class="ed-desc">${esc(pick(e2, 'desc'))}</p></div></div>
            <div class="ed-actions"><button class="btn btn-secondary" type="button" data-detail="${e2.id}">${t('details')}</button><button class="btn btn-ghost" type="button" data-pair="${a},${b}">${t('cmpPairBtn')}</button></div>
          </article>
        </div>
      </div>`;
      return;
    }
    const step = WIZ[w.step], cur = w.answers[step.key];
    mainEl.innerHTML = `<div class="page">
      <div class="cmp-head-row"><h1>${t('wizTitle')}</h1><button class="btn btn-ghost btn-sm" type="button" data-wreset>${t('restart')}</button></div>
      ${bars}
      <h2 style="font-size:20px;margin-bottom:14px">${state.lang === 'zh' ? step.zh : step.en}</h2>
      <div class="stack">${step.opts.map(([v, tz, te, sz, se]) => `<button type="button" class="wiz-opt${cur === v ? ' active' : ''}" data-wopt="${step.key}:${v}"><strong>${state.lang === 'zh' ? tz : te}</strong><small>${state.lang === 'zh' ? sz : se}</small></button>`).join('')}</div>
      <div class="wiz-nav">
        ${w.step > 0 ? `<button type="button" class="btn btn-secondary" data-wprev>${t('prev')}</button>` : ''}
        <button type="button" class="btn btn-primary" data-wnext ${cur ? '' : 'disabled'}>${w.step === 2 ? t('seeRes') : t('next')}</button>
      </div>
    </div>`;
  }

  /* ---------------- View 6: Search ---------------- */
  const matchGlobal = (raw) => {
    const norm = (s) => s.toLowerCase().replace(/[\s\-_()/]+/g, '');
    const toks = raw.trim().toLowerCase().split(/[\s,/]+/).filter(Boolean);
    if (!toks.length) return [];
    return allEds().filter((e) => {
      const hay = [
        e.os === '11' ? 'win11 windows11' : 'win10 windows10',
        e.name, e.role, e.ram, e.shortZh, e.shortEn, e.descZh, e.descEn,
        e.supportLabelZh, e.supportLabelEn, ...e.chipsZh, ...e.chipsEn,
        ...D.matrixRows.filter((r) => e.caps[r.key]).map((r) => `${r.zh} ${r.en}`)
      ].join(' ');
      return toks.every((tok) => hay.toLowerCase().includes(tok) || norm(hay).includes(norm(tok)));
    });
  };
  function renderSearch() {
    const q = state.search.trim();
    const hits = q ? matchGlobal(q) : [];
    mainEl.innerHTML = `<div class="page">
      <h1 class="page-h1">${t('searchTitle')}</h1>
      <form class="search-form" id="pageSearchForm" role="search" style="margin-bottom:16px">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/></svg>
        <input id="pageSearchInput" type="search" autocomplete="off" value="${esc(state.search)}" placeholder="${t('searchPh')}">
        <button class="btn btn-secondary btn-sm" type="submit">${t('searchBtn')}</button>
      </form>
      ${!q ? `<h2 class="grp-title" style="margin-top:4px">${t('hotTitle')}</h2><div class="hot-list">${HOT.map((h) => `<button type="button" class="hot-btn" data-hot="${h}">${h}</button>`).join('')}</div>`
        : hits.length ? `<div class="stack">${hits.map((e) => editionCardHTML(e, true)).join('')}</div>`
        : `<div class="card card-pad" style="text-align:center;color:var(--muted)">${t('noRes')}</div>`}
    </div>`;
  }

  /* ---------------- Picker & Notes Modals ---------------- */
  const openPicker = (slot, osTab = D.editions[state.pair[slot]]?.os || '11') => {
    state.pickerSlot = slot;
    const curId = state.pair[slot];
    openModal(`${t('pickEdition')} ${slot === 0 ? 'A' : 'B'}`, `
      <div class="os-switch" style="margin-top:0">
        <button type="button" class="${osTab === '11' ? 'active' : ''}" data-pick-os="11">Windows 11</button>
        <button type="button" class="${osTab === '10' ? 'active' : ''}" data-pick-os="10">Windows 10</button>
      </div>
      <div class="card">${listFor(osTab).map((e) => `<button type="button" class="pick-row${e.id === curId ? ' active' : ''}" data-pick-id="${e.id}">
        <span class="role-icon sm" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
        <span class="pick-mid"><strong>${esc(pick(e, 'short'))}</strong><small>${esc(pick(e, 'supportShort'))} · ${e.ram}</small></span>
        ${e.id === curId ? '<span class="tl-status ok">✓</span>' : ''}
      </button>`).join('')}</div>`);
  };
  const openNotes = () => {
    openModal(t('notesLbl'), state.lang === 'zh' ? `
      <p>非官方独立参考，与 Microsoft 无隶属关系。不展示虚构跑分、价格、评分或下载量。</p>
      <p><strong>核对日期：2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>：Home/Pro/工作站/专业教育至 2028-10-10；Enterprise/Education 至 2029-10-09；24H2 家庭/专业已于 2026-10-13 结束更新。</li>
        <li><strong>Win 11 LTSC 2024</strong>：Enterprise 至 2029-10-09；IoT Enterprise 至 2034-10-10（最高 6 TB 内存）。</li>
        <li><strong>Win 10 22H2</strong>：常规已于 2025-10-14 结束（消费级 ESU 至 2027-10-12，商业最多至 2028-10-10）。</li>
        <li><strong>Win 10 LTSC 2021</strong>：主流至 2027-01-12，付费 ESU 最多至 2030-01-08；IoT LTSC 2021 至 2032-01-13。</li>
      </ul>
      <p style="margin-top:10px"><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits ↗</a> · <a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft Lifecycle ↗</a></p>`
      : `<p>Unofficial independent reference, not affiliated with Microsoft. No fake benchmarks, prices, ratings, or downloads.</p>
      <p><strong>Verified: 2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>: Home/Pro/WS/Pro Edu to 2028-10-10; Ent/Edu to 2029-10-09.</li>
        <li><strong>Win 11 LTSC 2024</strong>: Ent to 2029-10-09; IoT to 2034-10-10 (up to 6 TB RAM).</li>
        <li><strong>Win 10 22H2</strong>: Ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10).</li>
        <li><strong>Win 10 LTSC 2021</strong>: Mainstream to 2027-01-12; paid ESU to 2030-01-08; IoT to 2032-01-13.</li>
      </ul>`);
  };

  /* ---------------- Routing ---------------- */
  const hashOf = () => {
    if (state.view === 'home') return '#/home';
    if (state.view === 'store') return `#/store/${state.os}/${state.filter}`;
    if (state.view === 'compare') return `#/compare/${state.pair.join(',')}`;
    if (state.view === 'detail' && state.detailId) return `#/edition/${state.detailId}`;
    if (state.view === 'wizard') return '#/wizard';
    if (state.view === 'search') return state.search.trim() ? `#/search/${encodeURIComponent(state.search.trim())}` : '#/search';
    return '#/home';
  };
  const parseHash = (h = location.hash) => {
    if (!h.startsWith('#/')) return null;
    const p = h.slice(2).split('/');
    if (p[0] === 'home') return { view: 'home' };
    if (p[0] === 'store') return { view: 'store', os: p[1] === '10' ? '10' : '11', filter: CATS.includes(p[2]) ? p[2] : 'all' };
    if (p[0] === 'matrix') return { view: 'compare', os: p[1] === '10' ? '10' : '11', pair: p[1] === '10' ? ['w10-home', 'w10-pro'] : ['w11-home', 'w11-pro'], cmpMode: 'spec' };
    if (p[0] === 'compare' && p[1]) {
      const ids = p[1].split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) return { view: 'compare', pair: [ids[0], ids[1]] };
    }
    if (p[0] === 'edition' && D.editions[p[1]]) return { view: 'detail', id: p[1] };
    if (p[0] === 'wizard') return { view: 'wizard' };
    if (p[0] === 'search') return { view: 'search', q: p[1] ? decodeURIComponent(p[1]) : '' };
    return null;
  };
  const render = () => {
    syncChrome();
    ({ home: renderHome, store: renderStore, compare: renderCompare, detail: renderDetail, wizard: renderWizard, search: renderSearch })[state.view]?.();
  };
  const go = (view, push = true) => {
    hideToast(); closeDrawer(); closeSearchDrop();
    state.view = view;
    render();
    window.scrollTo(0, 0);
    if (push) {
      const target = hashOf();
      if (location.hash !== target) history.pushState(null, '', target);
    }
  };

  /* ---------------- Events ---------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-drawer]')) { closeDrawer(); return; }
    if (e.target.closest('[data-close-modal]')) { closeModal(); return; }
    if (e.target.closest('#menuToggle')) { $('#menuDrawer').hidden ? openDrawer() : closeDrawer(); return; }
    if (e.target.closest('#searchToggle')) { $('#searchDrop').hidden ? openSearchDrop() : closeSearchDrop(); return; }
    if (e.target.closest('#headerSearchClear')) { state.search = ''; $('#headerSearchInput').value = ''; $('#headerSearchClear').hidden = true; $('#headerSearchInput').focus(); return; }
    if (e.target.closest('[data-open-notes]')) { openNotes(); return; }
    if (e.target.closest('[data-cycle-theme]')) {
      const seq = ['system', 'light', 'dark'];
      state.themePref = seq[(seq.indexOf(state.themePref) + 1) % 3];
      save(); applyTheme(); openDrawer(); return;
    }
    if (e.target.closest('[data-toggle-lang]')) { state.lang = state.lang === 'zh' ? 'en' : 'zh'; save(); closeDrawer(); render(); return; }
    if (e.target.closest('[data-route="home"]')) { e.preventDefault(); go('home'); return; }

    const goBtn = e.target.closest('[data-go]');
    if (goBtn) { go(goBtn.dataset.go); return; }
    const goStore = e.target.closest('[data-go-store]');
    if (goStore) { state.os = goStore.dataset.goStore; save(); go('store'); return; }
    const osBtn = e.target.closest('[data-os]');
    if (osBtn) { state.os = osBtn.dataset.os; save(); render(); if (state.view === 'store') history.replaceState(null, '', hashOf()); return; }
    const flt = e.target.closest('[data-filter]');
    if (flt) { state.filter = flt.dataset.filter; renderStore(); history.replaceState(null, '', hashOf()); return; }
    const cmode = e.target.closest('[data-cmode]');
    if (cmode) { state.cmpMode = cmode.dataset.cmode; renderCompare(); return; }
    const sp = e.target.closest('[data-spec]');
    if (sp) { state.specKey = sp.dataset.spec; renderCompare(); return; }
    if (e.target.closest('[data-swap]')) { state.pair = [state.pair[1], state.pair[0]]; save(); renderCompare(); history.replaceState(null, '', hashOf()); return; }
    if (e.target.closest('[data-share]')) {
      const url = `${location.href.split('#')[0]}#/compare/${state.pair.join(',')}`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => notify(t('copied')), () => notify(t('copyFail')));
      else notify(t('copyFail'));
      return;
    }
    const picker = e.target.closest('[data-picker]');
    if (picker) { openPicker(Number(picker.dataset.picker)); return; }
    const pickOs = e.target.closest('[data-pick-os]');
    if (pickOs) { openPicker(state.pickerSlot ?? 0, pickOs.dataset.pickOs); return; }
    const pickId = e.target.closest('[data-pick-id]');
    if (pickId) { state.pair[state.pickerSlot ?? 0] = pickId.dataset.pickId; save(); closeModal(); renderCompare(); history.replaceState(null, '', hashOf()); return; }

    const queue = e.target.closest('[data-queue]');
    if (queue) {
      const id = queue.dataset.queue;
      if (!state.pending) { state.pending = id; render(); }
      else if (state.pending === id) { state.pending = null; render(); }
      else { state.pair = [state.pending, id]; state.pending = null; state.cmpMode = 'diff'; save(); go('compare'); }
      return;
    }
    if (e.target.closest('#cmpTrayClear')) { state.pending = null; render(); return; }
    if (e.target.closest('#cmpTrayGo')) {
      const a = state.pending, other = a.startsWith('w11-') ? (a === 'w11-pro' ? 'w11-home' : 'w11-pro') : (a === 'w10-pro' ? 'w10-home' : 'w10-pro');
      state.pending = null; state.pair = [a, other]; state.cmpMode = 'diff'; save(); go('compare'); return;
    }
    const pairBtn = e.target.closest('[data-pair]');
    if (pairBtn) {
      const ids = pairBtn.dataset.pair.split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) { state.pair = [ids[0], ids[1]]; state.cmpMode = 'diff'; save(); go('compare'); }
      return;
    }
    const cmpEd = e.target.closest('[data-cmp-ed]');
    if (cmpEd) {
      const id = cmpEd.dataset.cmpEd;
      const other = id.startsWith('w11-') ? (id === 'w11-pro' ? 'w11-home' : 'w11-pro') : (id === 'w10-pro' ? 'w10-home' : 'w10-pro');
      state.pair = [id, other]; state.cmpMode = 'diff'; save(); go('compare'); openPicker(1); return;
    }
    const det = e.target.closest('[data-detail]');
    if (det) {
      if (state.view !== 'detail') state.prevView = state.view;
      state.detailId = det.dataset.detail; go('detail'); return;
    }
    if (e.target.closest('[data-back]')) { go(state.prevView || 'home'); return; }
    const acc = e.target.closest('[data-acc]');
    if (acc) {
      const item = acc.closest('.acc-item'), body = item.querySelector('.acc-body');
      const open = body.hidden; body.hidden = !open; item.classList.toggle('open', open); return;
    }
    const hot = e.target.closest('[data-hot]');
    if (hot) { state.search = hot.dataset.hot; go('search'); return; }
    const wopt = e.target.closest('[data-wopt]');
    if (wopt) { const [k, v] = wopt.dataset.wopt.split(':'); state.wiz.answers[k] = v; renderWizard(); return; }
    if (e.target.closest('[data-wnext]')) { if (state.wiz.step < 2) state.wiz.step++; else state.wiz.done = true; renderWizard(); window.scrollTo(0, 0); return; }
    if (e.target.closest('[data-wprev]')) { if (state.wiz.step > 0) state.wiz.step--; renderWizard(); return; }
    if (e.target.closest('[data-wreset]')) { state.wiz = { step: 0, answers: { os: state.os }, done: false }; renderWizard(); return; }
  });

  $('#searchForm').addEventListener('submit', (e) => {
    e.preventDefault(); state.search = $('#headerSearchInput').value.trim(); go('search');
  });
  $('#headerSearchInput').addEventListener('input', (e) => { $('#headerSearchClear').hidden = !e.target.value.length; });
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'pageSearchForm') {
      e.preventDefault(); state.search = $('#pageSearchInput').value.trim(); renderSearch(); history.replaceState(null, '', hashOf());
    }
  });
  window.addEventListener('popstate', () => {
    const r = parseHash(); if (!r) return;
    if (r.os) state.os = r.os;
    if (r.filter) state.filter = r.filter;
    if (r.pair) state.pair = r.pair;
    if (r.cmpMode) state.cmpMode = r.cmpMode;
    if (r.id) state.detailId = r.id;
    if (typeof r.q === 'string') state.search = r.q;
    go(r.view, false);
  });
  sysDark.addEventListener?.('change', () => { if (state.themePref === 'system') applyTheme(); });

  const init = parseHash();
  if (init) {
    if (init.os) state.os = init.os;
    if (init.filter) state.filter = init.filter;
    if (init.pair) state.pair = init.pair;
    if (init.cmpMode) state.cmpMode = init.cmpMode;
    if (init.id) state.detailId = init.id;
    if (typeof init.q === 'string') state.search = init.q;
    go(init.view, false);
  } else go('home', false);
})();
