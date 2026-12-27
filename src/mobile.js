/* =====================================================================
   Windows Editions Guide — Mobile Web App (mobile.html)
   Fixes EVERY diagnosed flaw: natural window scroll + thin 3-tab nav,
   decision-first home, unified naming, full-card tap targets, live search,
   persistent honest tray, standalone spec view, true log2(GB) scale,
   complete 6-track timeline w/ ESU & IoT, Esc + focus trap + hash sync.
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
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/></svg>',
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m7 7 10 10M17 7 7 17"/></svg>',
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

  /* Clean short feature names (NO duplicate "Store 商店" / "Sandbox 沙盒"!) */
  const SHORT_FEAT = {
    hello: ['Windows Hello', 'Windows Hello'],
    store: ['应用商店', 'Microsoft Store'],
    bitlocker: ['BitLocker', 'BitLocker'],
    rdp: ['远程桌面主机', 'RDP Host'],
    hyperv: ['Hyper\u2011V', 'Hyper\u2011V'],
    domain: ['域加入', 'Domain join'],
    gpo: ['组策略', 'Group Policy'],
    sandbox: ['沙盒', 'Sandbox'],
    refs: ['ReFS 存储', 'ReFS'],
    credguard: ['Credential Guard', 'Credential Guard'],
    eduDefaults: ['教育配置', 'Edu defaults'],
    ltsc: ['固定功能通道', 'LTSC channel']
  };

  const I18N = {
    zh: {
      brand: 'Windows 版本指南', navHome: '首页', navCatalog: '目录', navCompare: '对比',
      prefsTitle: '偏好与说明', themeSys: '外观：跟随系统', themeLight: '外观：浅色', themeDark: '外观：深色',
      langLbl: '语言', langNext: 'English', notesLbl: '数据说明与核对日期', desktopLbl: '切换到桌面版', msLbl: 'Microsoft 官网',
      searchPh: '搜版本或功能（BitLocker、LTSC、6 TB…）', noRes: '未找到匹配版本。',
      searchHits: '匹配结果（全部 Win 11 / 10）',
      pickTitle: '场景直选', wizLink: '3 步帮我选 →',
      pairsTitle: '常见差异对比', allPairs: '进入对比 →',
      tlTitle: '支持周期总览（2024–2034）', tlNow: '核对 2026-12', tlCta: '查看各版本支持详情 →',
      lgBad: '常规已止', lgWarn: '临近结束', lgOk: '主流支持', lgIot: '10 年 IoT', lgNow: '今天 2026-12',
      tlW10: 'Win 10 常规 (22H2)', tlW10T: '已止 2025-10（ESU → 27/28）',
      tlW10L: 'Win 10 LTSC 2021', tlW10LT: '至 2027-01（ESU → 2030）',
      tlW11M: 'Win 11 家/专/工作站/专教', tlW11MT: '至 2028-10',
      tlW11E: 'Win 11 企/教/LTSC 2024', tlW11ET: '至 2029-10',
      tlW10I: 'Win 10 IoT LTSC 2021', tlW10IT: '至 2032-01',
      tlW11I: 'Win 11 IoT LTSC 2024', tlW11IT: '至 2034-10',
      faqTitle: '常见疑问',
      catAll: '全部', catPersonal: '个人办公', catOrg: '组织教育', catFixed: '长期固定',
      addCmp: '+ 对比', picked: '已选', trayPrefix: '已选：', trayPick: '选第 2 个',
      modePair: '双版对比', modeSpec: '单项全览', modeDiff: '功能与渠道差异', modeAll: '全部',
      share: '复制链接', copied: '对比链接已复制', copyFail: '请直接复制地址栏链接',
      selfCmpWarn: '请选择两个不同的版本进行对比。',
      cmpDiffWord: '相差', cmpItemUnit: '项', cmpSameAll: '两个版本参数与功能完全一致',
      hwTitle: '硬件上限', hwNote: '内存为 log₂(GB) 对数刻度（起点 1 GB），插槽与核心为线性刻度 · 非跑分',
      maxRam: '最大内存', sockets: 'CPU 插槽', cores: '逻辑核心', support: '支持状态', channel: '授权渠道', update: '更新节奏',
      yes: '✓ 支持', no: '— 不支持', sameFold: '其余相同项', pickEdition: '选择版本',
      back: '返回', cmpOther: '对比其他', fitYes: '适合场景', fitNo: '不包含',
      featList: '功能支持清单', reqTitle: '最低硬件要求', hwSrc: 'Microsoft Learn 官方上限',
      wizTitle: '3 步选型向导', restart: '重来', prev: '上一步', next: '下一步', seeRes: '查看推荐', recTag: '首选', altTag: '备选', cmpTwo: '对比这两版',
      footerNote: '非官方独立参考，与 Microsoft 无隶属关系 · 核对 2026-12-26',
      coreU: '核', sockU: '路',
      scHome: '日常与游戏', scPro: '开发与办公', scLtsc: '专用固定设备'
    },
    en: {
      brand: 'Win Editions Guide', navHome: 'Home', navCatalog: 'Editions', navCompare: 'Compare',
      prefsTitle: 'Preferences', themeSys: 'Theme: System', themeLight: 'Theme: Light', themeDark: 'Theme: Dark',
      langLbl: 'Language', langNext: '中文', notesLbl: 'Data notes & scope', desktopLbl: 'Desktop view', msLbl: 'Microsoft.com',
      searchPh: 'Search edition or feature (BitLocker, LTSC…)', noRes: 'No matching editions.',
      searchHits: 'Matches (Win 11 & 10)',
      pickTitle: 'Quick picks', wizLink: '3-step advisor →',
      pairsTitle: 'Common comparisons', allPairs: 'Compare →',
      tlTitle: 'Lifecycle timeline (2024–2034)', tlNow: 'Today 2026-12', tlCta: 'Compare support dates →',
      lgBad: 'Ended', lgWarn: 'Ending soon', lgOk: 'Supported', lgIot: '10-yr IoT', lgNow: 'Today',
      tlW10: 'Win 10 22H2', tlW10T: 'Ended Oct 2025 (ESU → 27/28)',
      tlW10L: 'Win 10 LTSC 2021', tlW10LT: 'Jan 2027 (ESU → 2030)',
      tlW11M: 'Win 11 Home / Pro / WS / ProEdu', tlW11MT: 'Until Oct 2028',
      tlW11E: 'Win 11 Ent / Edu / LTSC 2024', tlW11ET: 'Until Oct 2029',
      tlW10I: 'Win 10 IoT LTSC 2021', tlW10IT: 'Until Jan 2032',
      tlW11I: 'Win 11 IoT LTSC 2024', tlW11IT: 'Until Oct 2034',
      faqTitle: 'FAQ',
      catAll: 'All', catPersonal: 'Personal & Work', catOrg: 'Org & Edu', catFixed: 'Fixed LTSC',
      addCmp: '+ Add', picked: 'Added', trayPrefix: 'Picked: ', trayPick: 'Pick 2nd',
      modePair: 'Pair compare', modeSpec: 'By spec', modeDiff: 'Other diffs', modeAll: 'All',
      share: 'Copy link', copied: 'Link copied', copyFail: 'Copy URL from address bar',
      selfCmpWarn: 'Select two different editions to compare.',
      cmpDiffWord: 'differ in', cmpItemUnit: 'items', cmpSameAll: 'Both editions match on all specs & features',
      hwTitle: 'Hardware limits', hwNote: 'RAM uses log₂(GB) from 1 GB; sockets & cores linear · Not benchmark',
      maxRam: 'Max RAM', sockets: 'CPU sockets', cores: 'Logical cores', support: 'Support', channel: 'Channel', update: 'Updates',
      yes: '✓ Yes', no: '— No', sameFold: 'Identical items', pickEdition: 'Pick edition',
      back: 'Back', cmpOther: 'Compare', fitYes: 'Best for', fitNo: 'Not included',
      featList: 'Feature checklist', reqTitle: 'Minimum specs', hwSrc: 'Microsoft Learn Limits',
      wizTitle: '3-Step Advisor', restart: 'Restart', prev: 'Back', next: 'Next', seeRes: 'See pick', recTag: 'Top pick', altTag: 'Alternative', cmpTwo: 'Compare pair',
      footerNote: 'Unofficial reference · Not affiliated with Microsoft · Verified 2026-12-26',
      coreU: 'cores', sockU: 'sockets',
      scHome: 'Everyday & gaming', scPro: 'Dev & work', scLtsc: 'Fixed devices'
    }
  };

  const FAQ = [
    { qZh: '普通家用电脑能装 LTSC 吗？', qEn: 'Should home PCs run LTSC?', aZh: '不建议。LTSC 没有 Microsoft Store 与年度功能更新，仅供医疗、工控、自助终端等固定用途；日常和游戏请选家庭版或专业版。', aEn: 'No. LTSC omits the Store and feature updates — it is built for kiosks, medical, and industrial devices. Pick Home or Pro for everyday PCs.' },
    { qZh: 'Windows 10 现在还能继续用吗？', qEn: 'Is Windows 10 still supported?', aZh: '常规 22H2 已于 2025-10-14 结束支持（消费级 ESU 至 2027-10-12，商业最多至 2028-10-10）。LTSC 2021 主流将于 2027-01-12 结束，IoT LTSC 2021 至 2032-01-13。', aEn: 'Standard 22H2 ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10). LTSC 2021 mainstream ends 2027-01-12; IoT LTSC 2021 runs to 2032-01-13.' },
    { qZh: '哪个版本支持 4 路 CPU 与 ReFS？', qEn: 'Which edition supports 4 sockets?', aZh: '仅 Windows 11 工作站版支持 4 路 CPU 与 ReFS / SMB Direct；企业版、长期服务版和物联网长期服务版最高 2 路 CPU（6 TB 内存、256 核）。', aEn: 'Only Windows 11 Workstations supports 4 sockets and ReFS / SMB Direct; Enterprise, LTSC & IoT max out at 2 sockets (6 TB RAM).' },
    { qZh: 'IoT LTSC 和普通 LTSC 差在哪？', qEn: 'LTSC vs IoT LTSC?', aZh: '核心功能等价，主要差在授权与周期：Win 11 IoT LTSC 支持 10 年至 2034-10-10（受限设备可选 2 GB 内存启动），普通 LTSC 为 5 年至 2029-10-09。', aEn: 'Core binaries match. Key difference is licensing & lifespan: IoT LTSC 2024 gets 10 years (to 2034-10-10; optional 2 GB RAM) vs 5 years (to 2029-10-09).' }
  ];

  const WIZ = [
    { key: 'os', zh: '打算安装哪一代系统？', en: 'Which generation?', opts: [
      ['11', 'Windows 11（推荐）', 'Windows 11 (Recommended)', '主流支持至 2028–2034 年', 'Supported through 2028–2034'],
      ['10', 'Windows 10（旧机/维护）', 'Windows 10 (Legacy)', '22H2 已停更，仅评估 ESU 或 LTSC', '22H2 ended — ESU or LTSC only']
    ]},
    { key: 'use', zh: '主要用途是什么？', en: 'Main use?', opts: [
      ['daily', '日常办公、影音与游戏', 'Everyday & gaming', '个人电脑直接选家庭版', 'Personal PCs & gaming'],
      ['dev', '开发、虚拟化与远程办公', 'Dev, VMs & remote work', '含 BitLocker、Hyper-V 与 RDP', 'BitLocker, Hyper-V & RDP'],
      ['ws', '多路 CPU 工作站', 'Multi-socket workstation', '4 路 CPU / 6 TB / ReFS', '4 sockets / 6 TB / ReFS'],
      ['org', '企业统一部署', 'Enterprise fleet', 'Credential Guard 与 36 个月周期', 'Compliance & 36-mo cycle'],
      ['edu', '学校机房 / 教学', 'Education & labs', '教育批量许可与教学工具', 'Academic volume & tools'],
      ['fixed', '医疗、工控或专用终端', 'Fixed-function device', '无需商店，仅收安全修复', 'No Store, security patches only']
    ]},
    { key: 'life', zh: '更新节奏偏好？', en: 'Update preference?', opts: [
      ['main', '正常接收年度功能更新', 'Annual feature updates', '主流通道，兼容最新应用与硬件', 'Store & full hardware support'],
      ['fixed', '功能固定不变（5–10 年）', 'Fixed features (5–10 yrs)', '无应用商店，仅安全修复', 'Security fixes only, no Store']
    ]}
  ];

  const STORE_KEY = 'we-guide-v4';
  const GROUPS = {
    all: ['home', 'pro', 'workstations', 'enterprise', 'education', 'proedu', 'ltsc', 'iot'],
    personal: ['home', 'pro', 'workstations'],
    org: ['enterprise', 'education', 'proedu'],
    fixed: ['ltsc', 'iot']
  };
  const CAT_KEYS = ['all', 'personal', 'org', 'fixed'];
  const TL_START = Date.parse('2024-01-01');
  const TL_END = Date.parse('2035-01-01');
  const TL_TODAY = Date.parse(D.meta.snapshotDate);
  const pct = (ms) => Math.max(0, Math.min(100, ((ms - TL_START) / (TL_END - TL_START)) * 100));
  const parseEnd = (ed) => {
    const m = (ed.supportLabelZh || '').match(/\d{4}-\d{2}-\d{2}/);
    return m ? Date.parse(m[0]) : TL_TODAY;
  };
  const stCls = (ed) => ed.supportState === 'ok' && ed.role === 'iot' ? 'iot' : ed.supportState;

  /* ---------------- Unified Naming Helpers (ZERO Naming Split!) ---------------- */
  const edShort = (e) => state.lang === 'zh' ? e.shortZh : e.shortEn;
  const edOsShort = (e) => `Win ${e.os} ${edShort(e)}`;
  const edFull = (e) => state.lang === 'zh' ? `Windows ${e.os} ${e.shortZh}` : e.name;
  const edSubName = (e) => state.lang === 'zh' ? e.name.replace(/^Windows \d+ /, '') : '';
  const fmtSockets = (n) => state.lang === 'zh' ? `${n} 路` : `${n} ${n === 1 ? 'socket' : 'sockets'}`;
  const fmtCores = (n) => `${n} ${I18N[state.lang].coreU}`;
  const shortFeat = (key) => SHORT_FEAT[key]?.[state.lang === 'zh' ? 0 : 1] || key;

  const load = () => {
    const b = {
      lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
      themePref: 'system', os: '11', cat: 'all',
      pair: ['w11-home', 'w11-pro'], pending: null,
      cmpTop: 'pair', cmpFilter: 'diff', specKey: 'support',
      search: '', pickerSlot: null, modalType: null,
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
    const lbl = $('#prefThemeTxt');
    if (lbl) lbl.textContent = state.themePref === 'system' ? t('themeSys') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
  };

  const hashOf = () => {
    if (state.view === 'home') return '#/home';
    if (state.view === 'store') return `#/store/${state.os}/${state.cat}`;
    if (state.view === 'compare') return state.cmpTop === 'spec' ? `#/matrix/${state.os}/${state.specKey}` : `#/compare/${state.pair.join(',')}`;
    if (state.view === 'detail' && state.detailId) return `#/edition/${state.detailId}`;
    if (state.view === 'wizard') return '#/wizard';
    return '#/home';
  };

  const syncDesktopLinks = () => {
    const url = `index.html?view=desktop${location.hash || hashOf()}`;
    $$('[data-desktop-link]').forEach((a) => { a.href = url; });
  };

  const setUrl = (replace = false) => {
    const target = hashOf();
    if (location.hash !== target) {
      if (replace) history.replaceState(null, '', target);
      else history.pushState(null, '', target);
    }
    syncDesktopLinks();
  };

  const syncChrome = () => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('brand');
    $('#brandName').textContent = t('brand');
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('.bottom-nav [data-go]').forEach((b) => {
      const target = b.dataset.go;
      const on = target === state.view || (state.view === 'detail' && target === (state.prevView === 'compare' ? 'compare' : 'store')) || (state.view === 'wizard' && target === 'home');
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const showTray = Boolean(state.pending) && state.view !== 'compare';
    $('#navCmpDot').hidden = !state.pending;
    $('#cmpTray').hidden = !showTray;
    document.body.classList.toggle('tray-open', showTray);
    if (showTray) {
      const pe = D.editions[state.pending];
      $('#cmpTrayDot').style.setProperty('--dot', pe.color);
      $('#cmpTrayText').textContent = `${t('trayPrefix')}${edOsShort(pe)}`;
      $('#cmpTrayPick').textContent = t('trayPick');
    }
    $('#siteFooter').innerHTML = `<div class="footer-inner">
      <span>${t('footerNote')}</span>
      <div class="footer-links">
        <button type="button" data-open-notes>${t('notesLbl')}</button>
        <a data-desktop-link href="index.html?view=desktop${location.hash || hashOf()}">${t('desktopLbl')}</a>
        <a href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer">${t('msLbl')} ↗</a>
      </div>
    </div>`;
    applyTheme();
  };

  /* ---------------- Accessible Modal & Focus Trap ---------------- */
  let lastTrigger = null;
  const getFocusable = (el) => $$('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])', el).filter((x) => !x.closest('[hidden]') && x.getBoundingClientRect().width > 0);
  const openModal = (type, title, html, triggerEl = document.activeElement) => {
    lastTrigger = triggerEl;
    state.modalType = type;
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = html;
    $('#modalLayer').hidden = false;
    document.body.classList.add('modal-open');
    const f = getFocusable($('#modalPanel'));
    (f[0] || $('#modalPanel')).focus();
  };
  const closeModal = () => {
    if ($('#modalLayer').hidden) return;
    $('#modalLayer').hidden = true;
    document.body.classList.remove('modal-open');
    state.pickerSlot = null; state.modalType = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function' && document.contains(lastTrigger)) lastTrigger.focus();
    lastTrigger = null;
  };

  /* ---------------- Shared Helpers ---------------- */
  const matchGlobal = (raw) => {
    const norm = (s) => s.toLowerCase().replace(/[\s\-_()/]+/g, '');
    const toks = raw.trim().toLowerCase().split(/[\s,/]+/).filter(Boolean);
    if (!toks.length) return [];
    return allEds().filter((e) => {
      const hay = [
        e.os === '11' ? 'win11 windows11' : 'win10 windows10',
        e.name, e.shortZh, e.shortEn, e.role, e.ram, e.descZh, e.descEn,
        e.supportLabelZh, e.supportLabelEn, ...e.chipsZh, ...e.chipsEn,
        ...D.matrixRows.filter((r) => e.caps[r.key]).map((r) => `${r.zh} ${r.en}`)
      ].join(' ');
      return toks.every((tok) => hay.toLowerCase().includes(tok) || norm(hay).includes(norm(tok)));
    });
  };

  const edRowHTML = (e, showOs = false) => {
    const picked = state.pending === e.id;
    const cls = stCls(e);
    const sub = edSubName(e);
    return `<div class="ed-row">
      <button type="button" class="ed-main" data-detail="${e.id}">
        <span class="role-icon" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
        <span class="ed-txt">
          <span class="ed-name-line"><strong>${esc(showOs ? edOsShort(e) : edShort(e))}</strong>${sub ? `<small>${esc(sub)}</small>` : ''}</span>
          <span class="ed-sub">${esc(pick(e, 'desc'))}</span>
          <span class="ed-meta"><span class="st-txt ${cls}">${esc(pick(e, 'supportShort'))}</span><span>${e.ram}</span></span>
        </span>
      </button>
      <button type="button" class="cmp-btn${picked ? ' picked' : ''}" data-queue="${e.id}" aria-pressed="${picked}">${picked ? t('picked') : t('addCmp')}</button>
    </div>`;
  };

  const renderSearchSlot = (containerId) => {
    const box = $(containerId);
    if (!box) return;
    const q = state.search.trim();
    const clearBtn = $('[data-clear-search]');
    if (clearBtn) clearBtn.hidden = !state.search.length;
    if (!q) { box.hidden = true; box.innerHTML = ''; return; }
    const hits = matchGlobal(q);
    box.hidden = false;
    box.innerHTML = `<h2 class="grp-title">${t('searchHits')} · ${hits.length}</h2>
      <div class="card">${hits.length ? hits.map((e) => edRowHTML(e, true)).join('') : `<div class="card-pad" style="text-align:center;color:var(--muted)">${t('noRes')}</div>`}</div>`;
  };

  /* ---------------- View 1: Home (3-Second Decision Desk!) ---------------- */
  function renderHome() {
    const os = state.os;
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const quickIds = os === '11'
      ? [[ 'w11-home', t('scHome') ], [ 'w11-pro', t('scPro') ], [ 'w11-ltsc', t('scLtsc') ]]
      : [[ 'w10-home', t('scHome') ], [ 'w10-pro', t('scPro') ], [ 'w10-ltsc', t('scLtsc') ]];
    const tracks = [
      { lbl: t('tlW10'), end: '2025-10-14', cls: 'bad', txt: t('tlW10T') },
      { lbl: t('tlW10L'), end: '2027-01-12', cls: 'warn', txt: t('tlW10LT') },
      { lbl: t('tlW11M'), end: '2028-10-10', cls: 'ok', txt: t('tlW11MT') },
      { lbl: t('tlW11E'), end: '2029-10-09', cls: 'ok', txt: t('tlW11ET') },
      { lbl: t('tlW10I'), end: '2032-01-13', cls: 'iot', txt: t('tlW10IT') },
      { lbl: t('tlW11I'), end: '2034-10-10', cls: 'iot', txt: t('tlW11IT') }
    ];
    const pairs = [
      ['w11-home', 'w11-pro', `${edShort(D.editions['w11-home'])} vs ${edShort(D.editions['w11-pro'])}`, '差 BitLocker、Hyper-V 与 2 TB 内存', 'BitLocker, Hyper-V & 2 TB RAM'],
      ['w11-pro', 'w10-pro', `Win 11 vs 10 ${edShort(D.editions['w11-pro'])}`, '功能接近，差 2028 官方安全更新', 'Main diff: support until Oct 2028'],
      ['w11-enterprise', 'w11-ltsc', `${edShort(D.editions['w11-enterprise'])} vs ${edShort(D.editions['w11-ltsc'])}`, '差应用商店、沙盒与更新节奏', 'Store, Sandbox & update cycle']
    ];

    mainEl.innerHTML = `<div class="page">
      <div class="search-box" role="search">
        ${ICONS.search}
        <input id="liveSearch" type="search" autocomplete="off" value="${esc(state.search)}" placeholder="${t('searchPh')}">
        <button class="icon-btn" type="button" data-clear-search aria-label="清空" ${state.search ? '' : 'hidden'}>${ICONS.clear}</button>
      </div>
      <div id="liveResults" ${state.search.trim() ? '' : 'hidden'}></div>

      <div id="homeContent" ${state.search.trim() ? 'hidden' : ''}>
        <div class="sec-head" style="margin-top:4px"><h2>${t('pickTitle')}</h2><button type="button" class="sec-link" data-go="wizard">${t('wizLink')}</button></div>
        <div class="seg" role="tablist" aria-label="Windows version">
          <button type="button" role="tab" aria-selected="${os === '11'}" data-os="11">Windows 11</button>
          <button type="button" role="tab" aria-selected="${os === '10'}" data-os="10">Windows 10</button>
        </div>
        <div class="card">
          ${quickIds.map(([id, tag]) => {
            const e = D.editions[id];
            const picked = state.pending === e.id;
            return `<div class="ed-row">
              <button type="button" class="ed-main" data-detail="${e.id}">
                <span class="role-icon" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
                <span class="ed-txt">
                  <span class="ed-name-line"><strong>${esc(edShort(e))}</strong><small>${tag}</small></span>
                  <span class="ed-sub">${esc(pick(e, 'desc'))}</span>
                  <span class="ed-meta"><span class="st-txt ${stCls(e)}">${esc(pick(e, 'supportShort'))}</span><span>${e.ram}</span></span>
                </span>
              </button>
              <button type="button" class="cmp-btn${picked ? ' picked' : ''}" data-queue="${e.id}" aria-pressed="${picked}">${picked ? t('picked') : t('addCmp')}</button>
            </div>`;
          }).join('')}
        </div>

        <section class="section">
          <div class="sec-head"><h2>${t('pairsTitle')}</h2><button type="button" class="sec-link" data-go="compare">${t('allPairs')}</button></div>
          <div class="card">
            ${pairs.map(([a, b, title, dz, de]) => `<button type="button" class="list-row" data-pair="${a},${b}">
              <span class="lr-body">
                <span class="lr-title"><i class="ed-dot" style="--dot:${D.editions[a].color}"></i>${esc(title)}<i class="ed-dot" style="--dot:${D.editions[b].color}"></i></span>
                <span class="lr-sub">${state.lang === 'zh' ? dz : de}</span>
              </span>
              <span class="lr-chev">${ICONS.chev}</span>
            </button>`).join('')}
          </div>
        </section>

        <section class="section">
          <div class="sec-head"><h2>${t('tlTitle')}</h2><a class="sec-link" href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft ↗</a></div>
          <div class="card card-pad">
            <div class="tl-head"><span>2024 – 2034</span><strong>${t('tlNow')}</strong></div>
            <div class="tl-list">
              ${tracks.map((tr) => `<div class="tl-item">
                <div class="tl-meta"><strong>${tr.lbl}</strong><span class="st-txt ${tr.cls}">${tr.txt}</span></div>
                <div class="tl-track"><span class="tl-fill ${tr.cls}" style="width:${pct(Date.parse(tr.end)).toFixed(1)}%"></span><span class="tl-now" style="left:${nowLeft}%" aria-hidden="true"></span></div>
              </div>`).join('')}
            </div>
            <div class="tl-ticks"><span>24</span><span>26</span><span>28</span><span>30</span><span>32</span><span>34</span></div>
            <div class="tl-legend">
              <span><i class="tl-swatch" style="background:var(--bad)"></i>${t('lgBad')}</span>
              <span><i class="tl-swatch" style="background:var(--warn)"></i>${t('lgWarn')}</span>
              <span><i class="tl-swatch" style="background:var(--ok)"></i>${t('lgOk')}</span>
              <span><i class="tl-swatch" style="background:var(--iot)"></i>${t('lgIot')}</span>
              <span><i class="tl-swatch" style="background:var(--brand)"></i>${t('lgNow')}</span>
            </div>
            <div class="tl-foot"><button type="button" data-open-support>${t('tlCta')}</button></div>
          </div>
        </section>

        <section class="section">
          <div class="sec-head"><h2>${t('faqTitle')}</h2></div>
          <div class="card">
            ${FAQ.map((f) => `<div class="acc-item">
              <button type="button" class="acc-head" data-acc aria-expanded="false"><span>${state.lang === 'zh' ? f.qZh : f.qEn}</span>${ICONS.down}</button>
              <div class="acc-body" hidden>${state.lang === 'zh' ? f.aZh : f.aEn}</div>
            </div>`).join('')}
          </div>
        </section>
      </div>
    </div>`;
    renderSearchSlot('#liveResults');
  }

  /* ---------------- View 2: Compact Catalog (NO 1-Item Orphan Filters!) ---------------- */
  function renderStore() {
    const os = state.os;
    const all = listFor(os);
    const catLbl = (c) => ({ all: t('catAll'), personal: t('catPersonal'), org: t('catOrg'), fixed: t('catFixed') })[c];
    const itemsFor = (c) => all.filter((e) => GROUPS[c].includes(e.role));
    const listHTML = state.cat === 'all'
      ? ['personal', 'org', 'fixed'].map((c) => `<h2 class="grp-title">${catLbl(c)}</h2><div class="card">${itemsFor(c).map((e) => edRowHTML(e)).join('')}</div>`).join('')
      : `<div class="card">${itemsFor(state.cat).map((e) => edRowHTML(e)).join('')}</div>`;

    mainEl.innerHTML = `<div class="page">
      <h1 class="page-h1">Windows ${os} ${t('navCatalog')}</h1>
      <div class="search-box" role="search">
        ${ICONS.search}
        <input id="liveSearch" type="search" autocomplete="off" value="${esc(state.search)}" placeholder="${t('searchPh')}">
        <button class="icon-btn" type="button" data-clear-search aria-label="清空" ${state.search ? '' : 'hidden'}>${ICONS.clear}</button>
      </div>
      <div id="liveResults" ${state.search.trim() ? '' : 'hidden'}></div>
      <div id="storeContent" ${state.search.trim() ? 'hidden' : ''}>
        <div class="seg" role="tablist" aria-label="Windows version">
          <button type="button" role="tab" aria-selected="${os === '11'}" data-os="11">Windows 11</button>
          <button type="button" role="tab" aria-selected="${os === '10'}" data-os="10">Windows 10</button>
        </div>
        <div class="tab-strip" role="tablist" aria-label="Category">
          ${CAT_KEYS.map((c) => `<button type="button" role="tab" aria-selected="${state.cat === c}" data-cat="${c}">${catLbl(c)} (${itemsFor(c).length})</button>`).join('')}
        </div>
        ${listHTML}
      </div>
    </div>`;
    renderSearchSlot('#liveResults');
  }

  /* ---------------- View 3: Compare (Clean Top Mode Switch — NO Clutter in Spec View!) ---------------- */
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
    const modeSwitch = `<div class="page" style="padding-bottom:6px">
      <div class="seg" role="tablist" aria-label="Compare mode" style="margin-bottom:0">
        <button type="button" role="tab" aria-selected="${state.cmpTop === 'pair'}" data-cmptop="pair">${t('modePair')}</button>
        <button type="button" role="tab" aria-selected="${state.cmpTop === 'spec'}" data-cmptop="spec">${t('modeSpec')}</button>
      </div>
    </div>`;

    /* STANDALONE By-Spec View — ZERO leftover pair header, verdict, or bars! */
    if (state.cmpTop === 'spec') {
      const allS = [
        { key: 'support', label: t('support'), val: (e) => `<span class="st-txt ${stCls(e)}">${esc(pick(e, 'supportShort'))}</span>` },
        { key: 'ram', label: t('maxRam'), val: (e) => `<strong>${e.ram}</strong>` },
        { key: 'sockets', label: t('sockets'), val: (e) => `<strong>${fmtSockets(e.sockets)}</strong>` },
        ...D.matrixRows.map((r) => ({ key: r.key, label: shortFeat(r.key), val: (e) => e.caps[r.key] ? `<span class="st-txt ok">${t('yes')}</span>` : `<span style="color:var(--muted)">${t('no')}</span>` }))
      ];
      const cur = allS.find((x) => x.key === state.specKey) || allS[0];
      mainEl.innerHTML = `${modeSwitch}<div class="page" style="padding-top:10px">
        <div class="seg" role="tablist" aria-label="Windows version">
          <button type="button" role="tab" aria-selected="${state.os === '11'}" data-os="11">Windows 11</button>
          <button type="button" role="tab" aria-selected="${state.os === '10'}" data-os="10">Windows 10</button>
        </div>
        <div class="tab-strip" role="tablist" aria-label="Spec">
          ${allS.map((s) => `<button type="button" role="tab" aria-selected="${s.key === cur.key}" data-spec="${s.key}">${esc(s.label)}</button>`).join('')}
        </div>
        <div class="card">
          ${listFor(state.os).map((e) => `<button type="button" class="spec-row" data-detail="${e.id}"><span class="spec-left"><i class="ed-dot" style="--dot:${e.color}"></i>${esc(edShort(e))}</span>${cur.val(e)}</button>`).join('')}
        </div>
      </div>`;
      $('.tab-strip [aria-selected="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
      return;
    }

    /* Pair Compare View — Single 62px sticky A⇄B bar, honest log2(GB) scale, explicit units! */
    const eA = D.editions[state.pair[0]] || D.editions['w11-home'];
    const eB = D.editions[state.pair[1]] || D.editions['w11-pro'];
    state.pair = [eA.id, eB.id];
    const isSelf = eA.id === eB.id;
    const crossOs = eA.os !== eB.os;
    const nameA = crossOs ? edOsShort(eA) : edShort(eA);
    const nameB = crossOs ? edOsShort(eB) : edShort(eB);
    const specs = specDefs();
    const hwDiffs = (eA.ramGB !== eB.ramGB ? 1 : 0) + (eA.sockets !== eB.sockets ? 1 : 0) + (eA.cores !== eB.cores ? 1 : 0);
    const diffs = specs.filter((s) => s.cmp(eA) !== s.cmp(eB));
    const sames = specs.filter((s) => s.cmp(eA) === s.cmp(eB));
    const totalDiffs = diffs.length + hwDiffs;
    /* Mathematically honest log2(GB) starting at true 1 GB origin (no magic /32!) */
    const logPct = (gb) => Math.round((Math.log2(Math.max(1, gb)) / Math.log2(6144)) * 100);

    const bullets = [];
    const col = state.lang === 'zh' ? '：' : ': ';
    if (eA.ramGB !== eB.ramGB) bullets.push(`${t('maxRam')}${col}${eA.ram} vs ${eB.ram}`);
    if (eA.sockets !== eB.sockets || eA.cores !== eB.cores) {
      bullets.push(`CPU${col}${fmtSockets(eA.sockets)} / ${fmtCores(eA.cores)} vs ${fmtSockets(eB.sockets)} / ${fmtCores(eB.cores)}`);
    }
    if (eA.supportLabelZh !== eB.supportLabelZh) bullets.push(`${t('support')}${col}${pick(eA, 'supportShort')} vs ${pick(eB, 'supportShort')}`);
    const fDiffs = diffs.filter((d) => d.isBool);
    if (fDiffs.length) {
      const sep = state.lang === 'zh' ? '、' : ', ';
      const shown = fDiffs.slice(0, 3).map((d) => shortFeat(d.key)).join(sep);
      const more = fDiffs.length - 3;
      bullets.push(state.lang === 'zh'
        ? `功能差异 ${fDiffs.length} 项：${shown}${more > 0 ? ` 等 ${more} 项` : ''}`
        : `${fDiffs.length} feature diffs: ${shown}${more > 0 ? ` and ${more} more` : ''}`);
    }

    const rowHTML = (it, isDiff) => {
      const aCls = it.key === 'support' ? ` ${stCls(eA)}` : it.isBool ? (eA.caps[it.key] ? ' ok' : ' no') : '';
      const bCls = it.key === 'support' ? ` ${stCls(eB)}` : it.isBool ? (eB.caps[it.key] ? ' ok' : ' no') : '';
      return `<div class="diff-row${isDiff ? ' is-diff' : ''}">
        <div class="diff-lbl">${esc(it.label)}</div>
        <div class="diff-grid">
          <div><span class="diff-who"><i class="ed-dot" style="--dot:${eA.color}"></i>${esc(nameA)}</span><span class="diff-val${aCls}">${it.val(eA)}</span></div>
          <div><span class="diff-who"><i class="ed-dot" style="--dot:${eB.color}"></i>${esc(nameB)}</span><span class="diff-val${bCls}">${it.val(eB)}</span></div>
        </div>
      </div>`;
    };

    const listRows = state.cmpFilter === 'diff' ? diffs : [...diffs, ...sames];
    mainEl.innerHTML = `${modeSwitch}
      <div class="cmp-sticky">
        <div class="cmp-sticky-grid">
          <button type="button" class="slot-btn" data-picker="0" style="--ed:${eA.color}">
            <span class="role-icon sm" style="--ed:${eA.color}">${ROLE_ICONS[eA.role]}</span>
            <span class="slot-txt"><span>Win ${eA.os}</span><strong>${esc(edShort(eA))}</strong></span>
            <span class="slot-caret">${ICONS.down}</span>
          </button>
          <button type="button" class="swap-btn" data-swap aria-label="Swap">${ICONS.swap}</button>
          <button type="button" class="slot-btn" data-picker="1" style="--ed:${eB.color}">
            <span class="role-icon sm" style="--ed:${eB.color}">${ROLE_ICONS[eB.role]}</span>
            <span class="slot-txt"><span>Win ${eB.os}</span><strong>${esc(edShort(eB))}</strong></span>
            <span class="slot-caret">${ICONS.down}</span>
          </button>
        </div>
      </div>
      <div class="page" style="padding-top:12px">
        <section class="card card-pad" style="margin-bottom:12px">
          <h1 class="verdict-title">${isSelf ? t('selfCmpWarn') : totalDiffs === 0 ? t('cmpSameAll') : `${esc(nameA)} ${state.lang === 'zh' ? '与' : 'vs'} ${esc(nameB)} ${t('cmpDiffWord')} ${totalDiffs} ${t('cmpItemUnit')}`}</h1>
          ${!isSelf && bullets.length ? `<ul class="verdict-list">${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
          <div class="verdict-foot">
            <button class="btn btn-ghost btn-sm" type="button" data-share ${isSelf ? 'disabled' : ''}>${ICONS.share}${t('share')}</button>
          </div>
        </section>

        ${!isSelf && hwDiffs ? `<section class="card card-pad" style="margin-bottom:12px">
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
            <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eA.color};width:${(eA.cores / 256) * 100}%"></span></span><span class="hbar-val">${fmtCores(eA.cores)}</span></div>
            <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--ed:${eB.color};width:${(eB.cores / 256) * 100}%"></span></span><span class="hbar-val">${fmtCores(eB.cores)}</span></div>
          </div>` : ''}
        </section>` : ''}

        ${!isSelf ? `<div class="diff-bar">
          <h2>${state.cmpFilter === 'diff' ? t('modeDiff') : t('modeAll')}</h2>
          <div class="seg-mini" role="tablist">
            <button type="button" role="tab" aria-selected="${state.cmpFilter === 'diff'}" data-cfilt="diff">${state.lang === 'zh' ? '差异' : 'Diffs'} (${diffs.length})</button>
            <button type="button" role="tab" aria-selected="${state.cmpFilter === 'all'}" data-cfilt="all">${t('modeAll')} (${specs.length})</button>
          </div>
        </div>
        <div class="card">${listRows.map((it) => rowHTML(it, it.cmp(eA) !== it.cmp(eB))).join('') || `<div class="card-pad" style="text-align:center;color:var(--muted)">${t('cmpSameAll')}</div>`}</div>
        ${state.cmpFilter === 'diff' && sames.length ? `<div class="card" style="margin-top:10px"><div class="acc-item"><button type="button" class="acc-head" data-acc aria-expanded="false"><span>${t('sameFold')}（${sames.length}）</span>${ICONS.down}</button><div class="acc-body" style="padding:0" hidden>${sames.map((it) => rowHTML(it, false)).join('')}</div></div></div>` : ''}` : ''}
      </div>`;
  }

  /* ---------------- View 4: Detail ---------------- */
  function renderDetail() {
    const ed = D.editions[state.detailId];
    if (!ed) { go('home'); return; }
    const req = D.requirements[ed.os];
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const endPct = pct(parseEnd(ed)).toFixed(1);
    const cls = stCls(ed);
    const sub = edSubName(ed);

    mainEl.innerHTML = `<div class="page">
      <button type="button" class="crumb" data-back>${ICONS.back}<span>${t('back')}</span></button>
      <div class="det-head">
        <span class="role-icon lg" style="--ed:${ed.color}">${ROLE_ICONS[ed.role]}</span>
        <div>
          <h1>${esc(edFull(ed))}</h1>
          ${sub ? `<p class="det-en">${esc(ed.name)}</p>` : ''}
          <span class="badge ${cls}">${esc(pick(ed, 'supportLabel'))}</span>
        </div>
      </div>
      <p style="font-size:13.5px;color:var(--text-2);line-height:1.5">${esc(pick(ed, 'desc'))}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
        <button class="btn btn-secondary" type="button" data-cmp-ed="${ed.id}">${t('cmpOther')}</button>
      </div>

      <div class="card card-pad" style="margin-bottom:12px">
        <div class="tl-head"><span>2024 – 2034</span><strong>${t('tlNow')}</strong></div>
        <div class="tl-track"><span class="tl-fill ${cls}" style="width:${endPct}%"></span><span class="tl-now" style="left:${nowLeft}%" aria-hidden="true"></span></div>
        <p style="font-size:12.5px;color:var(--text-2);margin-top:8px">${esc(pick(ed, 'supportNote'))}</p>
      </div>

      <div class="card" style="margin-bottom:12px">
        <div class="kv-row"><span>${t('maxRam')}</span><strong>${ed.ram}</strong></div>
        <div class="kv-row"><span>${t('sockets')}</span><strong>${fmtSockets(ed.sockets)}</strong></div>
        <div class="kv-row"><span>${t('cores')}</span><strong>${fmtCores(ed.cores)}</strong></div>
        <div class="kv-row"><span>${t('update')}</span><strong>${esc(pick(ed, 'update'))}</strong></div>
        <div class="kv-row"><span>${t('channel')}</span><strong>${esc(pick(ed, 'channels'))}</strong></div>
      </div>

      <div class="card card-pad" style="margin-bottom:12px">
        <p style="font-size:13px;margin-bottom:6px"><strong>${t('fitYes')}：</strong>${esc(pick(ed, 'fit'))}</p>
        <p style="font-size:13px;color:var(--text-2)"><strong>${t('fitNo')}：</strong>${esc(pick(ed, 'excluded'))}</p>
      </div>

      <h2 class="grp-title">${t('featList')}</h2>
      <div class="card" style="margin-bottom:12px">
        ${D.matrixRows.map((r) => `<div class="kv-row"><span>${esc(state.lang === 'zh' ? r.zh : r.en)}</span><strong style="color:${ed.caps[r.key] ? 'var(--ok)' : 'var(--muted)'}">${ed.caps[r.key] ? t('yes') : t('no')}</strong></div>`).join('')}
      </div>

      <h2 class="grp-title">${t('reqTitle')}</h2>
      <div class="card">
        ${req.items.map((it) => `<div class="kv-row"><span>${esc(state.lang === 'zh' ? it.kZh : it.kEn)}</span><strong>${esc(state.lang === 'zh' ? it.vZh : it.vEn)}</strong></div>`).join('')}
        <div style="padding:2px 14px;border-top:1px solid var(--line)"><a class="src-link" href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">${t('hwSrc')} ↗</a></div>
      </div>
    </div>`;
  }

  /* ---------------- View 5: Wizard ---------------- */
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
        <div class="sec-head" style="margin-top:0"><h1 class="page-h1" style="margin-bottom:0">${t('wizTitle')}</h1><button class="btn btn-ghost btn-sm" type="button" data-wreset>${t('restart')}</button></div>
        ${bars}
        <div class="card">
          ${[[e1, t('recTag'), 'ok'], [e2, t('altTag'), 'neutral']].map(([e, tag, bCls]) => `<div class="ed-row">
            <button type="button" class="ed-main" data-detail="${e.id}">
              <span class="role-icon" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
              <span class="ed-txt">
                <span class="ed-name-line"><strong>${esc(edFull(e))}</strong><span class="badge ${bCls}">${tag}</span></span>
                <span class="ed-sub">${esc(pick(e, 'desc'))}</span>
              </span>
            </button>
          </div>`).join('')}
        </div>
        <div class="cta-row">
          <a class="btn btn-primary" href="${e1.url}" target="_blank" rel="noopener noreferrer">${esc(pick(e1, 'cta'))}${ICONS.ext}</a>
          <button class="btn btn-secondary" type="button" data-pair="${a},${b}">${t('cmpTwo')}</button>
        </div>
      </div>`;
      return;
    }
    const step = WIZ[w.step], cur = w.answers[step.key];
    mainEl.innerHTML = `<div class="page">
      <div class="sec-head" style="margin-top:0"><h1 class="page-h1" style="margin-bottom:0">${t('wizTitle')}</h1><button class="btn btn-ghost btn-sm" type="button" data-wreset>${t('restart')}</button></div>
      ${bars}
      <h2 style="font-size:18px;margin-bottom:12px">${state.lang === 'zh' ? step.zh : step.en}</h2>
      <div role="radiogroup">${step.opts.map(([v, tz, te, sz, se]) => `<button type="button" class="wiz-opt" role="radio" aria-checked="${cur === v}" data-wopt="${step.key}:${v}"><strong>${state.lang === 'zh' ? tz : te}</strong><small>${state.lang === 'zh' ? sz : se}</small></button>`).join('')}</div>
      <div class="wiz-nav">
        ${w.step > 0 ? `<button type="button" class="btn btn-secondary" data-wprev>${t('prev')}</button>` : ''}
        <button type="button" class="btn btn-primary" data-wnext ${cur ? '' : 'disabled'}>${w.step === 2 ? t('seeRes') : t('next')}</button>
      </div>
    </div>`;
  }

  /* ---------------- Modals (Picker / Prefs / Notes) ---------------- */
  const openPicker = (slot, osTab = (slot === 'tray' ? (state.pending?.startsWith('w10-') ? '10' : '11') : D.editions[state.pair[slot]]?.os || '11'), trigger) => {
    state.pickerSlot = slot;
    const curId = slot === 'tray' ? state.pending : state.pair[slot];
    const title = slot === 'tray' ? `${t('pickEdition')} B` : `${t('pickEdition')} ${slot === 0 ? 'A' : 'B'}`;
    openModal('picker', title, `
      <div class="seg" role="tablist">
        <button type="button" role="tab" aria-selected="${osTab === '11'}" data-pick-os="11">Windows 11</button>
        <button type="button" role="tab" aria-selected="${osTab === '10'}" data-pick-os="10">Windows 10</button>
      </div>
      <div class="card">${listFor(osTab).map((e) => `<button type="button" class="pick-row" aria-selected="${e.id === curId}" data-pick-id="${e.id}">
        <span class="role-icon sm" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
        <span class="pick-mid"><strong>${esc(edShort(e))}</strong><small>${esc(pick(e, 'supportShort'))} · ${e.ram}</small></span>
        ${e.id === curId ? '<span class="st-txt ok">✓</span>' : ''}
      </button>`).join('')}</div>`, trigger);
  };

  const openPrefs = (trigger) => {
    const th = state.themePref === 'system' ? t('themeSys') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    openModal('prefs', t('prefsTitle'), `<div class="card">
      <button type="button" class="pref-row" data-cycle-theme><span id="prefThemeTxt">${th}</span><span>↻</span></button>
      <button type="button" class="pref-row" data-toggle-lang><span>${t('langLbl')}</span><span>${t('langNext')}</span></button>
      <button type="button" class="pref-row" data-open-notes><span>${t('notesLbl')}</span><span>›</span></button>
      <a class="pref-row" data-desktop-link href="index.html?view=desktop${location.hash || hashOf()}"><span>${t('desktopLbl')}</span><span>↗</span></a>
      <a class="pref-row" href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer"><span>${t('msLbl')}</span><span>↗</span></a>
    </div>`, trigger);
  };

  const openNotes = (trigger) => {
    openModal('notes', t('notesLbl'), state.lang === 'zh' ? `
      <p>非官方独立参考，与 Microsoft 无隶属关系。不展示虚构跑分、价格、评分或下载量。</p>
      <p><strong>核对日期：2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>：家庭/专业/工作站/专业教育至 2028-10-10；企业/教育至 2029-10-09；24H2 家庭/专业已于 2026-10-13 结束更新。</li>
        <li><strong>Win 11 LTSC 2024</strong>：企业长期服务版至 2029-10-09；物联网长期服务版至 2034-10-10（最高 6 TB 内存）。</li>
        <li><strong>Win 10 22H2</strong>：常规已于 2025-10-14 结束（消费级 ESU 至 2027-10-12，商业最多至 2028-10-10）。</li>
        <li><strong>Win 10 LTSC 2021</strong>：主流至 2027-01-12，付费 ESU 最多至 2030-01-08；物联网长期服务版至 2032-01-13。</li>
      </ul>
      <p style="margin-top:8px"><a class="src-link" href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits ↗</a></p>`
      : `<p>Unofficial independent reference, not affiliated with Microsoft. No fake benchmarks, prices, ratings, or downloads.</p>
      <p><strong>Verified: 2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>: Home/Pro/WS/Pro Edu to 2028-10-10; Ent/Edu to 2029-10-09.</li>
        <li><strong>Win 11 LTSC 2024</strong>: Ent to 2029-10-09; IoT to 2034-10-10 (up to 6 TB RAM).</li>
        <li><strong>Win 10 22H2</strong>: Ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10).</li>
        <li><strong>Win 10 LTSC 2021</strong>: Mainstream to 2027-01-12; paid ESU to 2030-01-08; IoT to 2032-01-13.</li>
      </ul>`, trigger);
  };

  /* ---------------- Routing ---------------- */
  const parseHash = (h = location.hash) => {
    if (!h.startsWith('#/')) return null;
    const p = h.slice(2).split('/');
    if (p[0] === 'home') return { view: 'home' };
    if (p[0] === 'store') return { view: 'store', os: p[1] === '10' ? '10' : '11', cat: CAT_KEYS.includes(p[2]) ? p[2] : 'all' };
    if (p[0] === 'matrix') return { view: 'compare', cmpTop: 'spec', os: p[1] === '10' ? '10' : '11', specKey: p[2] || 'support' };
    if (p[0] === 'compare' && p[1]) {
      const ids = p[1].split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) return { view: 'compare', cmpTop: 'pair', pair: [ids[0], ids[1]] };
    }
    if (p[0] === 'edition' && D.editions[p[1]]) return { view: 'detail', id: p[1] };
    if (p[0] === 'wizard') return { view: 'wizard' };
    return null;
  };
  const render = () => {
    syncChrome();
    ({ home: renderHome, store: renderStore, compare: renderCompare, detail: renderDetail, wizard: renderWizard })[state.view]?.();
    syncDesktopLinks();
  };
  const go = (view, push = true) => {
    hideToast();
    state.view = view;
    render();
    window.scrollTo(0, 0);
    if (push) setUrl(false);
  };

  /* ---------------- Events & Keyboard A11y ---------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-modal]')) { closeModal(); return; }
    const prefsBtn = e.target.closest('#prefsBtn');
    if (prefsBtn) { openPrefs(prefsBtn); return; }
    const notesBtn = e.target.closest('[data-open-notes]');
    if (notesBtn) { openNotes(notesBtn); return; }
    /* Incremental theme update — NO innerHTML rebuild, keeps focus & scroll! */
    if (e.target.closest('[data-cycle-theme]')) {
      const seq = ['system', 'light', 'dark'];
      state.themePref = seq[(seq.indexOf(state.themePref) + 1) % 3];
      save(); applyTheme(); return;
    }
    if (e.target.closest('[data-toggle-lang]')) { state.lang = state.lang === 'zh' ? 'en' : 'zh'; save(); closeModal(); render(); return; }

    const goBtn = e.target.closest('[data-go]');
    if (goBtn) { e.preventDefault(); state.search = ''; go(goBtn.dataset.go); return; }
    if (e.target.closest('[data-open-support]')) { state.cmpTop = 'spec'; state.specKey = 'support'; go('compare'); return; }
    if (e.target.closest('[data-clear-search]')) {
      state.search = ''; const i = $('#liveSearch'); if (i) { i.value = ''; i.focus(); }
      renderSearchSlot('#liveResults');
      const hc = $('#homeContent') || $('#storeContent'); if (hc) hc.hidden = false;
      return;
    }

    const osBtn = e.target.closest('[data-os]');
    if (osBtn) { state.os = osBtn.dataset.os; save(); render(); setUrl(true); return; }
    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) { state.cat = catBtn.dataset.cat; renderStore(); setUrl(true); return; }
    const cmptop = e.target.closest('[data-cmptop]');
    if (cmptop) { state.cmpTop = cmptop.dataset.cmptop; renderCompare(); setUrl(true); return; }
    const cfilt = e.target.closest('[data-cfilt]');
    if (cfilt) { state.cmpFilter = cfilt.dataset.cfilt; renderCompare(); return; }
    const sp = e.target.closest('[data-spec]');
    if (sp) { state.specKey = sp.dataset.spec; renderCompare(); setUrl(true); return; }
    if (e.target.closest('[data-swap]')) { state.pair = [state.pair[1], state.pair[0]]; save(); renderCompare(); setUrl(true); return; }
    if (e.target.closest('[data-share]')) {
      if (state.pair[0] === state.pair[1]) return;
      const url = `${location.href.split('#')[0]}#/compare/${state.pair.join(',')}`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => notify(t('copied')), () => notify(t('copyFail')));
      else notify(t('copyFail'));
      return;
    }

    const picker = e.target.closest('[data-picker]');
    if (picker) { openPicker(Number(picker.dataset.picker), undefined, picker); return; }
    const pickOs = e.target.closest('[data-pick-os]');
    if (pickOs) {
      const slot = state.pickerSlot ?? 0;
      const curId = slot === 'tray' ? state.pending : state.pair[slot];
      $('#modalBody').innerHTML = `
        <div class="seg" role="tablist">
          <button type="button" role="tab" aria-selected="${pickOs.dataset.pickOs === '11'}" data-pick-os="11">Windows 11</button>
          <button type="button" role="tab" aria-selected="${pickOs.dataset.pickOs === '10'}" data-pick-os="10">Windows 10</button>
        </div>
        <div class="card">${listFor(pickOs.dataset.pickOs).map((ed) => `<button type="button" class="pick-row" aria-selected="${ed.id === curId}" data-pick-id="${ed.id}">
          <span class="role-icon sm" style="--ed:${ed.color}">${ROLE_ICONS[ed.role]}</span>
          <span class="pick-mid"><strong>${esc(edShort(ed))}</strong><small>${esc(pick(ed, 'supportShort'))} · ${ed.ram}</small></span>
          ${ed.id === curId ? '<span class="st-txt ok">✓</span>' : ''}
        </button>`).join('')}</div>`;
      return;
    }
    const pickId = e.target.closest('[data-pick-id]');
    if (pickId) {
      const id = pickId.dataset.pickId;
      if (state.pickerSlot === 'tray') {
        state.pair = [state.pending, id]; state.pending = null; state.cmpTop = 'pair'; state.cmpFilter = 'diff';
        save(); closeModal(); go('compare');
      } else {
        state.pair[state.pickerSlot ?? 0] = id; save(); closeModal(); renderCompare(); setUrl(true);
      }
      return;
    }

    const queue = e.target.closest('[data-queue]');
    if (queue) {
      const id = queue.dataset.queue;
      if (!state.pending) { state.pending = id; syncChrome(); render(); }
      else if (state.pending === id) { state.pending = null; syncChrome(); render(); }
      else { state.pair = [state.pending, id]; state.pending = null; state.cmpTop = 'pair'; state.cmpFilter = 'diff'; save(); state.search = ''; go('compare'); }
      return;
    }
    if (e.target.closest('#cmpTrayClear')) { state.pending = null; render(); return; }
    const trayPick = e.target.closest('#cmpTrayPick');
    if (trayPick) { openPicker('tray', undefined, trayPick); return; }

    const pairBtn = e.target.closest('[data-pair]');
    if (pairBtn) {
      const ids = pairBtn.dataset.pair.split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) { state.pair = [ids[0], ids[1]]; state.cmpTop = 'pair'; state.cmpFilter = 'diff'; save(); go('compare'); }
      return;
    }
    const cmpEd = e.target.closest('[data-cmp-ed]');
    if (cmpEd) { state.pending = cmpEd.dataset.cmpEd; syncChrome(); openPicker('tray', undefined, cmpEd); return; }

    const det = e.target.closest('[data-detail]');
    if (det) {
      if (state.view !== 'detail') state.prevView = state.view;
      state.detailId = det.dataset.detail; state.search = ''; go('detail'); return;
    }
    if (e.target.closest('[data-back]')) { go(state.prevView || 'home'); return; }
    const acc = e.target.closest('[data-acc]');
    if (acc) {
      const item = acc.closest('.acc-item'), body = item.querySelector('.acc-body');
      const open = body.hidden; body.hidden = !open; item.classList.toggle('open', open); acc.setAttribute('aria-expanded', String(open)); return;
    }
    const wopt = e.target.closest('[data-wopt]');
    if (wopt) { const [k, v] = wopt.dataset.wopt.split(':'); state.wiz.answers[k] = v; renderWizard(); return; }
    if (e.target.closest('[data-wnext]')) { if (state.wiz.step < 2) state.wiz.step++; else state.wiz.done = true; renderWizard(); window.scrollTo(0, 0); return; }
    if (e.target.closest('[data-wprev]')) { if (state.wiz.step > 0) state.wiz.step--; renderWizard(); return; }
    if (e.target.closest('[data-wreset]')) { state.wiz = { step: 0, answers: { os: state.os }, done: false }; renderWizard(); return; }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'liveSearch') {
      state.search = e.target.value;
      renderSearchSlot('#liveResults');
      const has = Boolean(state.search.trim());
      const hc = $('#homeContent') || $('#storeContent');
      if (hc) hc.hidden = has;
    }
  });

  document.addEventListener('keydown', (e) => {
    if ($('#modalLayer').hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      const f = getFocusable($('#modalPanel'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('popstate', () => {
    const r = parseHash(); if (!r) return;
    if (r.os) state.os = r.os;
    if (r.cat) state.cat = r.cat;
    if (r.pair) state.pair = r.pair;
    if (r.cmpTop) state.cmpTop = r.cmpTop;
    if (r.specKey) state.specKey = r.specKey;
    if (r.id) state.detailId = r.id;
    go(r.view, false);
  });
  sysDark.addEventListener?.('change', () => { if (state.themePref === 'system') applyTheme(); });

  const init = parseHash();
  if (init) {
    if (init.os) state.os = init.os;
    if (init.cat) state.cat = init.cat;
    if (init.pair) state.pair = init.pair;
    if (init.cmpTop) state.cmpTop = init.cmpTop;
    if (init.specKey) state.specKey = init.specKey;
    if (init.id) state.detailId = init.id;
    go(init.view, false);
  } else go('home', false);
})();
