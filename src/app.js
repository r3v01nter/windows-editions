/* =====================================================================
   Windows Editions Guide — Clean Modular App (v4 streamlined)
   Bilingual (zh/en), 3-state theme (system/light/dark), URL-synced state,
   View Transitions, full matrix, order-independent diff, drag-to-dismiss.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.WE_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICONS = {
    win: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="9.1" height="9.1" rx="1.4"/><rect x="12.9" y="2" width="9.1" height="9.1" rx="1.4"/><rect x="2" y="12.9" width="9.1" height="9.1" rx="1.4"/><rect x="12.9" y="12.9" width="9.1" height="9.1" rx="1.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-8 8"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.2A8.2 8.2 0 0 1 9.8 3.8 8.5 8.5 0 1 0 20.2 14.2Z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    chevUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2.5-2.5a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5L4 13a5 5 0 0 0 7 7l1.5-1.5"/></svg>'
  };

  /* Semantic role icons (uniform 1.9 stroke, 24×24 grid) — topbar keeps 4-pane Windows brand mark */
  const ROLE_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    pro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="12.5" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/></svg>',
    workstations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="7" rx="1.8"/><rect x="3.5" y="13" width="17" height="7" rx="1.8"/><path d="M7.5 7.5h.01M7.5 16.5h.01M11.5 7.5h5M11.5 16.5h5"/></svg>',
    enterprise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V20"/><path d="M16 10h3a1 1 0 0 1 1 1v9"/><path d="M2.5 20h19"/><path d="M8 8h1.5M11.5 8H13M8 12h1.5M11.5 12H13M8 16h1.5M11.5 16H13"/></svg>',
    education: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14Z"/><path d="M6 11.5V16c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.5"/><path d="M21 10v5"/></svg>',
    proedu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v16H5.5A2.5 2.5 0 0 1 3 17.5Z"/><path d="M21 6.5A2.5 2.5 0 0 0 18.5 4H12v16h6.5a2.5 2.5 0 0 0 2.5-2.5Z"/></svg>',
    ltsc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>',
    iot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".6"/><path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3"/></svg>'
  };
  const roleIcon = (role) => ROLE_ICONS[role] || ICONS.win;

  const I18N = {
    zh: {
      brand: 'Windows 版本指南', brandShort: '版本指南', navHome: '首页', navCatalog: '版本目录', navMatrix: '功能矩阵', navWizard: '选型向导', navCompare: '对比',
      mHome: '首页', mCatalog: '目录', mMatrix: '矩阵', mCompare: '对比', mMore: '更多',
      cancel: '取消', searchPh: '搜索版本、功能或用途', searchPhShort: '搜索版本/功能', hotSearch: '热门搜索',
      compareTitle: '并排对比', notesTitle: '数据说明与范围',
      heroH1: '买电脑、装系统，该选哪个 Windows 版本？',
      heroLead: '无虚构跑分，只留支持周期、真实差异与硬件上限。',
      browseAll: '浏览全部版本', openMatrix: '查看功能矩阵', runWizard: '3 步选型向导',
      qpHome: '家庭日常', qpPro: '开发办公', qpLtsc: '专用设备',
      lifeTitle: 'Windows 11 / 10 支持周期速览', lifeSub: '核对日期 2026-12-26 · 仅官方生命周期',
      w11Status: '主流支持中', w10Status: '常规支持已结束',
      catAll: '全部', catCommon: '常见', catHome: '家庭', catPro: '专业', catEnt: '企业', catEdu: '教育', catLtsc: 'LTSC',
      viewDetails: '查看详情', backCatalog: '返回版本目录', backSearch: '返回搜索结果', backMatrix: '返回功能矩阵',
      truthNote: '同一台硬件上，各版本日常运行速度基本一致；差异仅在于功能、管理能力与硬件支持上限。',
      diffOnly: '仅看差异', maxRam: '最大内存', cpuSockets: 'CPU 插槽', logicalCores: '逻辑核心', support: '支持状态',
      reqTitle: '最低系统要求', capTitle: '核心功能覆盖', exclTitle: '不包含什么',
      themeSystem: '跟随系统', themeLight: '浅色外观', themeDark: '深色外观',
      footerNote: '非官方独立参考工具，与 Microsoft 无隶属关系 · 数据核对 <span style="white-space:nowrap">2026-12-26</span>',
      footerMobile: '手机版',
      footerNotes: '数据说明', footerMs: '微软官网 ↗',
      max3: '最多同时对比 3 个版本，请先移除一个。', min2: '至少选择 2 个版本再对比。', cleared: '已清空对比。',
      selectedPrefix: '已选', channel: '授权渠道', updateCycle: '更新节奏',
      presetsLabel: '常见对比', copyLink: '复制链接', copied: '对比链接已复制，可直接分享。', copyFail: '无法自动复制，请直接复制地址栏链接。',
      dockSheetTitle: '已选对比版本', clearAll: '清空全部', remove: '移除',
      grpPersonal: '个人与办公', grpPersonalSub: '日常消费、开发与多路工作站',
      grpOrg: '组织与教育', grpOrgSub: '集中管理、合规策略与校园授权',
      grpFixed: '长期固定通道', grpFixedSub: '无商店无功能更新，仅面向专用设备',
      mGrpLife: '生命周期与授权', mGrpHw: '硬件支持上限', mGrpDaily: '日常与商店', mGrpWork: '办公、虚拟化与安全', mGrpEnt: '工作站、企业与固定通道',
      hwSource: '硬件上限来源', lifeSource: 'Microsoft 生命周期',
      noResult: '没有找到匹配的版本，试试更短的关键词或下方热门词。', clearSearch: '清除搜索',
      w11Sub: '共 8 个版本，当前主线 26H2（Build 26300，2026-09-29 发布）。',
      w10Sub: '常规 22H2 已于 2025-10-14 结束支持；仅 LTSC 仍按独立周期维护。',
      matrixSub: '一屏横向对照全部版本的核心功能与硬件上限（可左右滑动，首列固定）。',
      matrixSubMob: '点选任一版本查看详情，可切换「卡片 / 表格」视图。',
      viewCards: '卡片', viewTable: '表格',
      searchPrefix: '搜索', versionsUnit: '个版本', diffUnit: '项存在差异', startCmp: '开始对比',
      cmpFoot: '最多同时对比 3 个版本 · 同硬件运行速度基本一致 · 数据核对 2026-12-26',
      close: '关闭', noneDiff: '所选版本在这些项目上完全一致。',
      addCmp: '加入对比', inCmp: '已加入对比', restart: '重新开始', prev: '上一步', next: '下一步', seeResult: '查看推荐',
      recBadge: '推荐结果', primary: '首选', alt: '备选',
      socketsUnit: '路', coresUnit: '核', lifecycle: '生命周期',
      langSwitch: 'English / 英文', switchOs11: 'Windows 11', switchOs10: 'Windows 10'
    },
    en: {
      brand: 'Windows Editions Guide', brandShort: 'Win Guide', navHome: 'Home', navCatalog: 'Catalog', navMatrix: 'Matrix', navWizard: 'Advisor', navCompare: 'Compare',
      mHome: 'Home', mCatalog: 'Catalog', mMatrix: 'Matrix', mCompare: 'Compare', mMore: 'More',
      cancel: 'Cancel', searchPh: 'Search editions or features', searchPhShort: 'Search editions', hotSearch: 'Popular searches',
      compareTitle: 'Side-by-side compare', notesTitle: 'Data notes & scope',
      heroH1: 'Which Windows edition actually fits your PC?',
      heroLead: 'No fake benchmark scores or chart clutter — just lifecycles, real feature differences, hardware limits, and official Microsoft links.',
      browseAll: 'Browse editions', openMatrix: 'Feature matrix', runWizard: '3-step advisor',
      qpHome: 'Everyday', qpPro: 'Work & Dev', qpLtsc: 'Fixed Device',
      lifeTitle: 'Windows 11 vs 10 lifecycle', lifeSub: 'Verified 2026-12-26 · official Microsoft dates',
      w11Status: 'Supported', w10Status: 'EOS reached',
      catAll: 'All', catCommon: 'Common', catHome: 'Home', catPro: 'Pro', catEnt: 'Enterprise', catEdu: 'Education', catLtsc: 'LTSC',
      viewDetails: 'Details', backCatalog: 'Back to catalog', backSearch: 'Back to search', backMatrix: 'Back to matrix',
      truthNote: 'On identical hardware, everyday speed is essentially the same across editions; differences are features, management, and hardware ceilings.',
      diffOnly: 'Differences only', maxRam: 'Max RAM', cpuSockets: 'CPU sockets', logicalCores: 'Logical cores', support: 'Support',
      reqTitle: 'Minimum requirements', capTitle: 'Core capabilities', exclTitle: 'Not included',
      themeSystem: 'System', themeLight: 'Light', themeDark: 'Dark',
      footerNote: 'Independent unofficial reference, not affiliated with Microsoft · Verified <span style="white-space:nowrap">2026-12-26</span>',
      footerMobile: 'Mobile',
      footerNotes: 'Data notes', footerMs: 'Microsoft ↗',
      max3: 'Up to 3 editions can be compared. Remove one first.', min2: 'Select at least 2 editions to compare.', cleared: 'Comparison cleared.',
      selectedPrefix: 'Selected', channel: 'Channel', updateCycle: 'Updates',
      presetsLabel: 'Quick compare', copyLink: 'Copy link', copied: 'Compare link copied to clipboard.', copyFail: 'Copy the URL from your address bar.',
      dockSheetTitle: 'Selected for compare', clearAll: 'Clear all', remove: 'Remove',
      grpPersonal: 'Personal & Work', grpPersonalSub: 'Everyday PCs, dev tools, and workstations',
      grpOrg: 'Organization & Education', grpOrgSub: 'Managed fleets, compliance, and academic licensing',
      grpFixed: 'Long-Term Fixed (LTSC)', grpFixedSub: 'No Store or feature updates — dedicated devices only',
      mGrpLife: 'Lifecycle & Licensing', mGrpHw: 'Hardware Ceilings', mGrpDaily: 'Everyday & Store', mGrpWork: 'Work, VMs & Security', mGrpEnt: 'Workstation, Enterprise & LTSC',
      hwSource: 'Source: Microsoft Learn', lifeSource: 'Microsoft Lifecycle',
      noResult: 'No matching editions. Try a shorter term or a popular keyword below.', clearSearch: 'Clear search',
      w11Sub: '8 editions on current 26H2 branch (Build 26300, GA 2026-09-29).',
      w10Sub: 'Standard 22H2 ended 2025-10-14; only LTSC keeps separate lifecycles.',
      matrixSub: 'Compare every edition at a glance (scroll horizontally; first column stays pinned).',
      matrixSubMob: 'Tap any edition for details, or switch between Cards and Table.',
      viewCards: 'Cards', viewTable: 'Table',
      searchPrefix: 'Search', versionsUnit: 'editions', diffUnit: 'differences', startCmp: 'Compare',
      cmpFoot: 'Compare up to 3 editions · Same hardware runs equally fast · Verified 2026-12-26',
      close: 'Close', noneDiff: 'Selected editions match on every row shown.',
      addCmp: 'Compare', inCmp: 'In compare', restart: 'Restart', prev: 'Back', next: 'Next', seeResult: 'See result',
      recBadge: 'Recommended', primary: 'Top pick', alt: 'Alternative',
      socketsUnit: 'sockets', coresUnit: 'logical', lifecycle: 'Lifecycle',
      langSwitch: '中文 / Chinese', switchOs11: 'Windows 11', switchOs10: 'Windows 10'
    }
  };

  const STORE_KEY = 'we-guide-v4';
  const CATS = ['common', 'all', 'home', 'pro', 'enterprise', 'education', 'ltsc'];
  const HOT_TERMS = ['BitLocker', 'Hyper-V', 'LTSC', 'ESU', 'RDP', 'ReFS', 'Sandbox'];

  const loadPrefs = () => {
    const base = {
      lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
      themePref: 'system', os: '11', filter: 'common', qp: 'home', diffOnly: false,
      selected: { '11': ['w11-home', 'w11-pro'], '10': ['w10-home', 'w10-pro'] },
      wizard: { step: 0, answers: {}, done: false }
    };
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      if (s.lang === 'zh' || s.lang === 'en') base.lang = s.lang;
      if (['system', 'light', 'dark'].includes(s.themePref)) base.themePref = s.themePref;
      if (s.os === '11' || s.os === '10') base.os = s.os;
      if (CATS.includes(s.filter)) base.filter = s.filter;
      if (typeof s.diffOnly === 'boolean') base.diffOnly = s.diffOnly;
      if (s.selected) ['11', '10'].forEach((os) => {
        if (Array.isArray(s.selected[os])) base.selected[os] = s.selected[os].filter((id) => D.editions[id]?.os === os).slice(0, 3);
      });
      if (s.wizard && typeof s.wizard === 'object') base.wizard = s.wizard;
    } catch {}
    return base;
  };

  const state = Object.assign(loadPrefs(), { view: 'home', detailId: null, search: '', matrixMode: 'cards', lastList: { view: 'store', os: '11', filter: 'common', q: '' } });
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang, themePref: state.themePref, os: state.os, filter: state.filter,
        diffOnly: state.diffOnly, selected: state.selected, wizard: state.wizard
      }));
    } catch {}
  };

  const t = (k) => I18N[state.lang][k] ?? k;
  const pick = (o, base) => state.lang === 'zh' ? o[base + 'Zh'] : o[base + 'En'];
  const listFor = (os = state.os) => D.order[os].map((id) => D.editions[id]);
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');

  const els = {
    topbar: $('#topbar'), topNav: $('#topNav'), navInd: $('#navIndicator'), osSwitch: $('#osSwitch'), osThumb: $('#osThumb'),
    searchInput: $('#searchInput'), searchClear: $('#searchClear'), searchSuggest: $('#searchSuggest'),
    brandName: $('#brandName'), langBtn: $('#langBtn'), themeBtn: $('#themeBtn'),
    navCnt: $('#navCompareCount'), mobCnt: $('#mobileCompareCount'),
    workspace: $('#main'), dock: $('#compareDock'), backTop: $('#backTop'), toast: $('#toast'), live: $('#live'),
    views: { home: $('#homeView'), store: $('#storeView'), matrix: $('#matrixView'), search: $('#searchView'), detail: $('#detailView'), wizard: $('#wizardView') },
    modals: { compare: $('#compareModal'), notes: $('#notesModal'), more: $('#moreSheet'), dock: $('#dockSheet') }
  };

  let toastTimer = null;
  const notify = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    els.live.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  };

  const applyTheme = () => {
    const dark = state.themePref === 'dark' || (state.themePref === 'system' && sysDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const tc = $('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', dark ? '#181c22' : '#f4f7fc');
    els.themeBtn.innerHTML = state.themePref === 'system' ? ICONS.auto : dark ? ICONS.moon : ICONS.sun;
    const lbl = state.themePref === 'system' ? t('themeSystem') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    els.themeBtn.title = lbl;
    els.themeBtn.setAttribute('aria-label', lbl);
  };

  const syncSearchPlaceholder = () => {
    const narrow = window.matchMedia('(max-width: 820px)').matches;
    const tiny = window.matchMedia('(max-width: 390px)').matches;
    els.brandName.textContent = tiny ? t('brandShort') : t('brand');
    const ph = narrow ? t('searchPhShort') : t('searchPh');
    els.searchInput.placeholder = ph;
    els.searchInput.setAttribute('aria-label', t('searchPh'));
    $('#searchToggle')?.setAttribute('aria-label', t('searchPh'));
  };
  const syncSearchState = (val = els.searchInput.value) => {
    els.searchClear.hidden = !val.length;
    $('#searchBox').classList.toggle('has-val', Boolean(val.length));
  };

  const applyLang = () => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh' ? 'Windows 版本选择指南 · Windows Editions Guide' : 'Windows Editions Guide · Home vs Pro vs LTSC';
    els.brandName.textContent = t('brand');
    syncSearchPlaceholder();
    els.langBtn.textContent = state.lang === 'zh' ? 'EN' : '中';
    els.langBtn.setAttribute('aria-label', t('langSwitch'));
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    applyTheme();
  };

  /* ---------------- Quick Picker Data (Home — reacts to Win 11 / 10 toggle) ---------------- */
  const QUICK = {
    '11': {
      home: {
        id: 'w11-home', badge: ['ok', '26H2 · 2028-10'], badgeEn: ['ok', '26H2 · Oct 2028'],
        zh: ['绝大部分个人电脑、游戏本直接选它', '含 Windows Hello、Microsoft Store、WSL2', '不含 BitLocker 完整管理、Hyper-V 与 RDP 主机'],
        en: ['Best default for personal laptops, gaming, and daily use', 'Includes Windows Hello, Microsoft Store, and WSL2', 'Excludes full BitLocker, Hyper-V, and RDP Host']
      },
      pro: {
        id: 'w11-pro', badge: ['info', '推荐 · 2028-10'], badgeEn: ['info', 'Popular · Oct 2028'],
        zh: ['开发者、远程办公、虚拟化或加密首选', '增加 BitLocker、Hyper-V、RDP 主机、域加入与沙盒', '同硬件上游戏与日常速度与 Home 基本一致'],
        en: ['Ideal for developers, remote work, VMs, and encryption', 'Adds BitLocker, Hyper-V, RDP Host, Domain join & Sandbox', 'Gaming/daily speed matches Home on the same PC']
      },
      ltsc: {
        id: 'w11-ltsc', badge: ['warn', '固定功能 · 2029-10'], badgeEn: ['warn', 'Fixed · Oct 2029'],
        zh: ['仅面向医疗、工控、自助终端等专用设备', '无 Microsoft Store 与年度功能更新，仅收安全修复', '普通家用/办公不应为了“精简”盲目安装'],
        en: ['Built for medical, kiosk, and industrial fixed-function devices', 'No Microsoft Store or feature updates — security patches only', 'Not recommended as a “debloated” desktop for everyday PCs']
      }
    },
    '10': {
      home: {
        id: 'w10-home', badge: ['bad', '22H2 已结束'], badgeEn: ['bad', '22H2 EOS'],
        zh: ['常规支持已于 2025-10-14 结束', '消费级 ESU 延长安全更新至 2027-10-12', '新购或重装设备建议优先迁移至 Windows 11'],
        en: ['Standard support ended on 2025-10-14', 'Consumer ESU extends security updates to 2027-10-12', 'Migrate new or clean installs to Windows 11 when eligible']
      },
      pro: {
        id: 'w10-pro', badge: ['bad', '22H2 已结束'], badgeEn: ['bad', '22H2 EOS'],
        zh: ['常规支持已于 2025-10-14 结束', '商业 ESU 最多可购买至 2028-10-10', '功能含 BitLocker、Hyper-V、RDP 主机与域加入'],
        en: ['Standard support ended on 2025-10-14', 'Commercial ESU extends coverage up to 2028-10-10', 'Includes BitLocker, Hyper-V, RDP Host, and Domain join']
      },
      ltsc: {
        id: 'w10-ltsc', badge: ['warn', '至 2027-01'], badgeEn: ['warn', 'Until Jan 2027'],
        zh: ['主流支持 2027-01-12 结束，ESU 最多至 2030-01-08', '无 Microsoft Store 与功能更新，仅供存量专用设备', '需超长周期请选择 Win 11 IoT LTSC 2024（至 2034）'],
        en: ['Standard ends 2027-01-12; paid ESU runs up to 2030-01-08', 'No Store or feature updates — legacy fixed devices only', 'For long lifecycles use Win 11 IoT LTSC 2024 (until 2034)']
      }
    }
  };

  const footerHTML = () => `
    <footer class="site-footer">
      <span>${t('footerNote')}</span>
      <div class="footer-links">
        <button type="button" data-open-notes>${t('footerNotes')}</button>
        <a href="mobile.html?view=mobile">${t('footerMobile')}</a>
        <a href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer">${t('footerMs')}</a>
      </div>
    </footer>`;

  /* ---------------- Views ---------------- */
  function renderHome() {
    const qSet = QUICK[state.os] || QUICK['11'];
    const q = qSet[state.qp] || qSet.home;
    const ed = D.editions[q.id];
    const items = state.lang === 'zh' ? q.zh : q.en;
    const [bCls, bTxt] = state.lang === 'zh' ? q.badge : q.badgeEn;
    els.views.home.innerHTML = `<div class="page">
      <section class="hero">
        <div>
          <h1>${t('heroH1')}</h1>
          <p class="hero-lead">${t('heroLead')}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-nav="store" data-os-go="${state.os}">${t('browseAll')}</button>
            <button class="btn btn-secondary" type="button" data-nav="matrix">${t('openMatrix')}</button>
          </div>
          <div class="preset-block" aria-label="${t('presetsLabel')}">
            <div class="preset-head">
              <span class="preset-label">${t('presetsLabel')}</span>
              <button class="preset-wiz" type="button" data-nav="wizard">${t('runWizard')} →</button>
            </div>
            <div class="preset-strip">
              <button class="preset-chip" type="button" data-preset="w${state.os}-home,w${state.os}-pro">Home vs Pro</button>
              <button class="preset-chip" type="button" data-preset="w${state.os}-enterprise,w${state.os}-ltsc">Enterprise vs LTSC</button>
              <button class="preset-chip" type="button" data-preset="w${state.os}-ltsc,w${state.os}-iot">LTSC vs IoT</button>
            </div>
          </div>
        </div>
        <div class="quick-pick" aria-label="Quick edition picker">
          <div class="qp-tabs" role="tablist">
            ${[['home', t('qpHome'), D.roleColors.home], ['pro', t('qpPro'), D.roleColors.pro], ['ltsc', t('qpLtsc'), D.roleColors.ltsc]].map(([k, lbl, col]) =>
              `<button class="qp-tab${state.qp === k ? ' active' : ''}" role="tab" aria-selected="${state.qp === k}" type="button" data-qp="${k}" style="--ed:${col}">${lbl}</button>`
            ).join('')}
          </div>
          <div class="qp-body" style="--ed:${ed.color}">
            <div class="qp-head"><strong><i class="ed-dot" style="--dot:${ed.color}" aria-hidden="true"></i>${ed.name}</strong><span class="badge ${bCls}">${bTxt}</span></div>
            <ul class="qp-list">${items.map((x) => `<li>${x}</li>`).join('')}</ul>
            <div class="qp-foot">
              <button class="btn btn-secondary" type="button" data-detail="${ed.id}">${t('viewDetails')}</button>
              <a class="btn btn-ghost" href="${ed.url}" target="_blank" rel="noopener noreferrer">${pick(ed, 'cta')}${ICONS.ext}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head"><h2>${t('lifeTitle')}</h2><span class="section-meta"><span>${t('lifeSub')}</span><a class="src-link" href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">${t('lifeSource')}${ICONS.ext}</a></span></div>
        <div class="os-grid">
          <article class="os-card">
            <div class="os-card-head"><h3>Windows 11</h3><span class="badge ok">${t('w11Status')}</span><span class="os-n">8 ${t('versionsUnit')}</span></div>
            <dl class="life-list">
              <div><dt>Home · Pro · Workstations · Pro Edu (26H2)</dt><dd>2028-10-10</dd></div>
              <div><dt>Enterprise · Education (26H2) · LTSC 2024</dt><dd>2029-10-09</dd></div>
              <div><dt>IoT Enterprise LTSC 2024</dt><dd>2034-10-10</dd></div>
            </dl>
            <div class="os-card-actions">
              <button class="btn btn-primary" type="button" data-nav="store" data-os-go="11">Windows 11 ${t('navCatalog')}</button>
              <a class="btn btn-ghost" href="${D.meta.links.w11Download}" target="_blank" rel="noopener noreferrer">${state.lang === 'zh' ? '官方下载' : 'Download'}${ICONS.ext}</a>
            </div>
          </article>
          <article class="os-card">
            <div class="os-card-head"><h3>Windows 10</h3><span class="badge bad">${t('w10Status')}</span><span class="os-n">7 ${t('versionsUnit')}</span></div>
            <dl class="life-list">
              <div><dt>Home · Pro · Enterprise · Education (22H2)</dt><dd class="bad">2025-10-14</dd></div>
              <div><dt>Enterprise LTSC 2021 (ESU → 2030-01-08)</dt><dd class="warn">2027-01-12</dd></div>
              <div><dt>IoT Enterprise LTSC 2021</dt><dd>2032-01-13</dd></div>
            </dl>
            <div class="os-card-actions">
              <button class="btn btn-secondary" type="button" data-nav="store" data-os-go="10">Windows 10 ${t('navCatalog')}</button>
              <a class="btn btn-ghost" href="${D.meta.links.esu}" target="_blank" rel="noopener noreferrer">ESU${ICONS.ext}</a>
            </div>
          </article>
        </div>
      </section>
      ${footerHTML()}
    </div>`;
  }

  function cardHTML(ed) {
    const sel = state.selected[state.os].includes(ed.id);
    const stCls = ed.supportState === 'bad' ? 'bad' : ed.supportState === 'warn' ? 'warn' : '';
    const chips = pick(ed, 'chips').slice(0, 2);
    const flag = pick(ed, 'flag');
    return `<article class="card${sel ? ' selected' : ''}" style="--ed:${ed.color}">
      <button class="card-hit" type="button" data-detail="${ed.id}" aria-label="${esc(ed.name)}"></button>
      <div class="card-top">
        <span class="ed-icon" aria-hidden="true">${roleIcon(ed.role)}</span>
        <div class="card-title-wrap">
          <div class="card-title">${esc(ed.name)}</div>
          <div class="card-sub">
            <span>${esc(pick(ed, 'short'))}</span>
            ${flag ? `<span class="badge ${ed.supportState === 'bad' ? 'bad' : ed.supportState === 'warn' ? 'warn' : 'info'}">${esc(flag)}</span>` : ''}
          </div>
        </div>
        <button class="chk${sel ? ' on' : ''}" type="button" data-cmp-toggle="${ed.id}" aria-pressed="${sel}" aria-label="${sel ? t('inCmp') : t('addCmp')} ${esc(ed.name)}">${sel ? ICONS.check : ICONS.plus}</button>
      </div>
      <p class="card-desc">${esc(pick(ed, 'desc'))}</p>
      <div class="card-facts">
        <span class="${stCls ? 'badge ' + stCls : ''}">${esc(pick(ed, 'supportShort'))}</span>
        <strong>${ed.ram}</strong>
        ${chips.map((c) => `<span class="mini-tag">${esc(c)}</span>`).join('')}
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary" type="button" data-detail="${ed.id}">${t('viewDetails')}</button>
        <a class="btn btn-primary" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
      </div>
    </article>`;
  }

  const catLabel = (c) => ({ common: t('catCommon'), all: t('catAll'), home: t('catHome'), pro: t('catPro'), enterprise: t('catEnt'), education: t('catEdu'), ltsc: t('catLtsc') })[c] || c;
  const filterMatch = (ed, c) => c === 'all' ? true : c === 'common' ? ed.common : ed.cat === c;

  function renderStore() {
    const all = listFor();
    const shown = all.filter((e) => filterMatch(e, state.filter));
    const stats = state.os === '11'
      ? [[`8`, t('versionsUnit')], ['2028-10', '26H2 Home/Pro'], ['2034-10', 'IoT LTSC 2024']]
      : [['7', t('versionsUnit')], ['2025-10-14', '22H2 EOS', true], ['2027-01-12', 'LTSC 2021']];
    els.views.store.innerHTML = `<div class="page">
      <header class="page-head">
        <div>
          <h1>Windows ${state.os} ${t('navCatalog')}</h1>
          <p>${state.os === '11' ? t('w11Sub') : t('w10Sub')}</p>
        </div>
        <div class="head-stats">${stats.map(([v, l, b]) => `<div class="stat-chip${b ? ' bad' : ''}"><strong>${v}</strong>${l}</div>`).join('')}</div>
      </header>
      <div class="toolbar">
        <div class="pills">${CATS.map((c) => {
          const n = all.filter((e) => filterMatch(e, c)).length;
          return `<button class="pill${state.filter === c ? ' active' : ''}" type="button" data-filter="${c}">${catLabel(c)}<em>${n}</em></button>`;
        }).join('')}</div>
        <button class="btn btn-ghost" type="button" data-nav="matrix">${t('openMatrix')} →</button>
      </div>
      <p class="truth-line">${t('truthNote')}</p>
      ${state.filter === 'all' ? [
        [t('grpPersonal'), t('grpPersonalSub'), all.filter((e) => ['home', 'pro', 'workstations'].includes(e.role))],
        [t('grpOrg'), t('grpOrgSub'), all.filter((e) => ['enterprise', 'education', 'proedu'].includes(e.role))],
        [t('grpFixed'), t('grpFixedSub'), all.filter((e) => ['ltsc', 'iot'].includes(e.role))]
      ].map(([title, sub, list]) => `<section class="cat-group"><div class="group-head"><h2>${title}</h2><span>${sub}</span></div><div class="grid count-${list.length}">${list.map(cardHTML).join('')}</div></section>`).join('')
      : `<div class="grid count-${shown.length}">${shown.map(cardHTML).join('')}</div>`}
      ${footerHTML()}
    </div>`;
  }

  const supportCell = (e, full = false) => {
    const lbl = pick(e, full ? 'supportLabel' : 'supportShort');
    const esu = e.os === '10' && e.cat !== 'ltsc' ? '<span class="esu-tag">ESU</span>' : e.id === 'w10-ltsc' ? '<span class="esu-tag">ESU → 2030</span>' : '';
    return esu ? `<span class="sup-stack"><span class="badge ${e.supportState}">${esc(lbl)}</span>${esu}</span>` : `<span class="badge ${e.supportState}">${esc(lbl)}</span>`;
  };

  function buildGroupedRows(eds, includeMeta = false) {
    const capRow = (r) => {
      const vals = eds.map((e) => Boolean(e.caps[r.key]));
      return { label: state.lang === 'zh' ? r.zh : r.en, same: vals.every((v) => v === vals[0]), cells: vals.map((v) => v ? '<span class="mark-yes" aria-label="Yes">✓</span>' : '<span class="mark-no" aria-label="No">—</span>') };
    };
    const byGroup = (gs) => D.matrixRows.filter((r) => gs.includes(r.group)).map(capRow);
    const groups = [
      { title: t('mGrpLife'), rows: [
        { label: t('support'), stack: true, same: eds.every((e) => pick(e, includeMeta ? 'supportLabel' : 'supportShort') === pick(eds[0], includeMeta ? 'supportLabel' : 'supportShort')), cells: eds.map((e) => supportCell(e, includeMeta)) },
        ...(includeMeta ? [
          { label: t('channel'), same: eds.every((e) => pick(e, 'channels') === pick(eds[0], 'channels')), cells: eds.map((e) => esc(pick(e, 'channels'))) },
          { label: t('updateCycle'), same: eds.every((e) => pick(e, 'update') === pick(eds[0], 'update')), cells: eds.map((e) => esc(pick(e, 'update'))) }
        ] : [])
      ]},
      { title: t('mGrpHw'), rows: [
        { label: t('maxRam'), same: eds.every((e) => e.ram === eds[0].ram), cells: eds.map((e) => `<strong>${e.ram}</strong>`) },
        { label: t('cpuSockets'), same: eds.every((e) => e.sockets === eds[0].sockets), cells: eds.map((e) => `${e.sockets} ${t('socketsUnit')}`) },
        { label: t('logicalCores'), same: eds.every((e) => e.cores === eds[0].cores), cells: eds.map((e) => `${e.cores}`) }
      ]},
      { title: t('mGrpDaily'), rows: byGroup(['daily']) },
      { title: t('mGrpWork'), rows: byGroup(['security', 'pro']) },
      { title: t('mGrpEnt'), rows: byGroup(['workstation', 'enterprise', 'lifecycle']) }
    ];
    return groups;
  }

  function renderMatrix() {
    const eds = listFor();
    const groups = buildGroupedRows(eds, false);
    const bodyHTML = groups.map((g) => {
      const visible = state.diffOnly ? g.rows.filter((r) => !r.same) : g.rows;
      if (!visible.length) return '';
      return `<tr class="group-row"><th scope="colgroup" colspan="${eds.length + 1}">${g.title}</th></tr>` +
        visible.map((r) => `<tr class="${r.same ? 'same' : 'diff'}"><th scope="row">${r.label}</th>${r.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
    }).join('');
    const cardHTMLMob = groups.map((g) => {
      const visible = state.diffOnly ? g.rows.filter((r) => !r.same) : g.rows;
      if (!visible.length) return '';
      return `<section class="m-grp"><h2 class="m-grp-title">${g.title}</h2>` +
        visible.map((r) => `<div class="m-feat${r.same ? ' same' : ''}"><div class="m-feat-title">${r.label}</div><div class="m-feat-grid">${eds.map((e, i) => `<button class="m-cell${r.stack ? ' stack' : ''}" type="button" data-detail="${e.id}"><span class="m-cell-name"><i class="ed-dot" style="--dot:${e.color}" aria-hidden="true"></i>${esc(pick(e, 'short'))}</span><span class="m-cell-val">${r.cells[i]}</span></button>`).join('')}</div></div>`).join('') +
        `</section>`;
    }).join('');
    els.views.matrix.innerHTML = `<div class="page matrix-page mode-${state.matrixMode}">
      <header class="page-head">
        <div>
          <h1>Windows ${state.os} ${t('navMatrix')}</h1>
          <p class="matrix-sub-desk">${t('matrixSub')}</p>
          <p class="matrix-sub-mob">${t('matrixSubMob')}</p>
        </div>
        <div class="matrix-controls">
          <div class="m-view-seg" role="group">
            <button type="button" class="${state.matrixMode === 'cards' ? 'active' : ''}" data-matrix-mode="cards">${t('viewCards')}</button>
            <button type="button" class="${state.matrixMode === 'table' ? 'active' : ''}" data-matrix-mode="table">${t('viewTable')}</button>
          </div>
          <label class="toggle">
            <input type="checkbox" data-diff-toggle ${state.diffOnly ? 'checked' : ''}>
            <span class="toggle-track" aria-hidden="true"><i></i></span>
            <span>${t('diffOnly')}</span>
          </label>
        </div>
      </header>
      <div class="preset-strip" style="margin:0 0 14px">
        <span class="preset-label">${t('presetsLabel')}:</span>
        <button class="preset-chip" type="button" data-preset="w${state.os}-home,w${state.os}-pro">Home vs Pro</button>
        <button class="preset-chip" type="button" data-preset="w${state.os}-enterprise,w${state.os}-ltsc">Enterprise vs LTSC</button>
        <button class="preset-chip" type="button" data-preset="w${state.os}-ltsc,w${state.os}-iot">LTSC vs IoT</button>
      </div>
      <p class="truth-line">${t('truthNote')}</p>
      <div class="m-matrix-cards">${cardHTMLMob}</div>
      <div class="table-wrap m-matrix-table"><div class="table-scroll" tabindex="0">
        <table class="data-table matrix-table">
          <thead><tr><th></th>${eds.map((e) => `<th><button class="col-link" type="button" data-detail="${e.id}"><i class="ed-dot" style="--dot:${e.color}" aria-hidden="true"></i>${esc(pick(e, 'short'))}</button></th>`).join('')}</tr></thead>
          <tbody>${bodyHTML}</tbody>
        </table>
      </div></div>
      ${footerHTML()}
    </div>`;
  }

  function matchEditions(os, query) {
    const norm = (s) => s.toLowerCase().replace(/[\s\-_()/]+/g, '');
    const tokens = query.trim().toLowerCase().split(/[\s,/]+/).filter(Boolean);
    if (!tokens.length) return [];
    return listFor(os).filter((e) => {
      const raw = [e.os === '11' ? 'win11 windows11 11' : 'win10 windows10 10', e.name, e.role, e.cat, e.ram, `${e.sockets}路`, `${e.sockets}sockets`, e.shortZh, e.shortEn, e.descZh, e.descEn, e.fitZh, e.fitEn, ...e.chipsZh, ...e.chipsEn, ...D.matrixRows.filter((r) => e.caps[r.key]).map((r) => `${r.zh} ${r.en}`)].join(' ');
      const lower = raw.toLowerCase();
      const squashed = norm(raw);
      return tokens.every((tok) => lower.includes(tok) || squashed.includes(norm(tok)));
    });
  }

  function renderSearch() {
    const q = state.search.trim();
    const list = matchEditions(state.os, q);
    els.views.search.innerHTML = `<div class="page">
      <header class="page-head">
        <div>
          <h1>${t('searchPrefix')}: “${esc(q)}”</h1>
          <p>Windows ${state.os} · ${list.length} ${t('versionsUnit')}</p>
        </div>
        <div class="pills">
          <button class="pill${state.os === '11' ? ' active' : ''}" type="button" data-os="11">Win 11<em>${matchEditions('11', q).length}</em></button>
          <button class="pill${state.os === '10' ? ' active' : ''}" type="button" data-os="10">Win 10<em>${matchEditions('10', q).length}</em></button>
        </div>
      </header>
      ${list.length ? `<div class="grid">${list.map(cardHTML).join('')}</div>` : `<div class="panel" style="text-align:center;padding:36px 20px"><p style="margin-bottom:14px">${t('noResult')}</p><div class="sug-chips" style="justify-content:center">${HOT_TERMS.map((h) => `<button class="sug-chip" type="button" data-hot="${h}">${h}</button>`).join('')}</div><button class="btn btn-secondary" type="button" data-clear-search style="margin-top:10px">${t('clearSearch')}</button></div>`}
      ${footerHTML()}
    </div>`;
  }

  function renderDetail() {
    const ed = D.editions[state.detailId];
    if (!ed) { go('store'); return; }
    const sel = state.selected[ed.os].includes(ed.id);
    const req = D.requirements[ed.os];
    const backLbl = state.lastList.view === 'search' ? t('backSearch') : state.lastList.view === 'matrix' ? t('backMatrix') : t('backCatalog');
    els.views.detail.innerHTML = `<div class="page">
      <button class="back-btn" type="button" data-back-list>${ICONS.back}<span>${backLbl}</span></button>
      <section class="detail-hero" style="--ed:${ed.color}">
        <div class="detail-icon" aria-hidden="true">${roleIcon(ed.role)}</div>
        <div>
          <div class="detail-meta">
            <span class="badge ${ed.supportState}">${esc(pick(ed, 'supportLabel'))}</span>
            <span class="badge neutral">${esc(pick(ed, 'channels'))}</span>
            <span class="badge neutral">${esc(pick(ed, 'update'))}</span>
          </div>
          <h1>${esc(ed.name)}</h1>
          <p class="detail-desc">${esc(pick(ed, 'desc'))}</p>
          <div class="detail-actions">
            <a class="btn btn-primary" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
            <button class="btn btn-secondary" type="button" data-cmp-toggle="${ed.id}" aria-pressed="${sel}">${sel ? ICONS.check : ICONS.plus}${sel ? t('inCmp') : t('addCmp')}</button>
            <a class="btn btn-ghost" href="${ed.lifecycleUrl}" target="_blank" rel="noopener noreferrer">${t('lifecycle')}${ICONS.ext}</a>
          </div>
        </div>
        <div class="hw-head"><h2>${t('mGrpHw')}</h2><a class="src-link" href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">${t('hwSource')}${ICONS.ext}</a></div>
        <div class="hw-strip">
          <div class="hw-box"><span>${t('maxRam')}</span><strong>${ed.ram}</strong></div>
          <div class="hw-box"><span>${t('cpuSockets')}</span><strong>${ed.sockets} ${t('socketsUnit')}</strong></div>
          <div class="hw-box"><span>${t('logicalCores')}</span><strong>${ed.cores} ${t('coresUnit')}</strong></div>
          <div class="hw-box"><span>${t('support')}</span><strong>${esc(pick(ed, 'supportShort'))}</strong></div>
        </div>
        <p class="hw-note">${t('truthNote')} ${esc(pick(ed, 'supportNote'))}</p>
      </section>
      <div class="detail-grid">
        <section class="panel">
          <h2>${t('capTitle')}</h2>
          <div class="cap-grid">${D.matrixRows.map((r) => {
            const on = Boolean(ed.caps[r.key]);
            return `<div class="cap-item${on ? '' : ' off'}"><span class="${on ? 'mark-yes' : 'mark-no'}">${on ? '✓' : '—'}</span><span>${state.lang === 'zh' ? r.zh : r.en}</span></div>`;
          }).join('')}</div>
        </section>
        <section class="panel">
          <h2>${t('exclTitle')}</h2>
          <p style="color:var(--text-2);font-size:14px;line-height:1.65;margin-bottom:16px">${esc(pick(ed, 'excluded'))}</p>
          <h2>${t('reqTitle')}</h2>
          <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px">${esc(state.lang === 'zh' ? req.leadZh : req.leadEn)}</p>
          <div class="req-list">${req.items.map((it) => `<div class="req-box"><span>${state.lang === 'zh' ? it.kZh : it.kEn}</span><strong>${state.lang === 'zh' ? it.vZh : it.vEn}</strong></div>`).join('')}</div>
        </section>
      </div>
      ${footerHTML()}
    </div>`;
  }

  /* ---------------- 3-Step Advisor ---------------- */
  const WIZ = [
    { key: 'use', zh: '主要用途是什么？', en: 'What is the PC mainly for?', opts: [
      ['daily', '日常与游戏', 'Daily & gaming', '上网、影音、办公与游戏', 'Web, media, office & games'],
      ['dev', '开发与办公', 'Work & dev', '虚拟机、加密、远程桌面', 'VMs, BitLocker, RDP Host'],
      ['ws', '多路工作站', 'Workstation', '超大内存、ReFS、4 路 CPU', 'High RAM, ReFS, 4-socket'],
      ['org', '企业部署', 'Enterprise', '集中策略、合规与批量管理', 'Security policies & fleet'],
      ['edu', '学校机构', 'Education', '课堂管理与考试环境', 'Academic & lab fleets'],
      ['fixed', '专用固定设备', 'Fixed device', '医疗、工控、数字标牌', 'Kiosks, medical, industrial']
    ]},
    { key: 'mgmt', zh: '谁来管理这台设备？', en: 'Who manages the device?', opts: [
      ['me', '我自己', 'Just me', '个人设备，不加域', 'Personal, unmanaged'],
      ['team', '小团队 / IT', 'Small IT / Org', '需要域、Intune 或批量部署', 'Domain, Intune, volume'],
      ['lock', '固定锁定', 'Locked appliance', '无人值守或嵌入式用途', 'Embedded or kiosk']
    ]},
    { key: 'upd', zh: '你希望怎样更新？', en: 'Update preference?', opts: [
      ['feat', '正常接收新功能', 'Feature updates', '主流消费/商业通道', 'Annual updates'],
      ['fix', '尽量不变（固定功能）', 'Fixed features', '只收安全补丁，不要商店', 'Security patches only']
    ]}
  ];

  function pickWizardEditions() {
    const { use, mgmt, upd } = state.wizard.answers;
    const os = state.os;
    if (use === 'fixed' || (upd === 'fix' && mgmt === 'lock')) return [`w${os}-ltsc`, `w${os}-iot`];
    if (use === 'ws' && os === '11') return ['w11-workstations', 'w11-pro'];
    if (use === 'edu') return [`w${os}-education`, `w${os}-proedu`];
    if (use === 'org' || (mgmt === 'team' && upd === 'fix')) return [`w${os}-enterprise`, `w${os}-pro`];
    if (use === 'dev' || mgmt === 'team') return [`w${os}-pro`, `w${os}-enterprise`];
    return [`w${os}-home`, `w${os}-pro`];
  }

  function renderWizard() {
    const w = state.wizard;
    const prog = [0, 1, 2, 3].map((i) => `<span class="${i <= (w.done ? 3 : w.step) ? 'on' : ''}"></span>`).join('');
    if (w.done) {
      const [id1, id2] = pickWizardEditions();
      const [e1, e2] = [D.editions[id1], D.editions[id2]];
      els.views.wizard.innerHTML = `<div class="page"><div class="wizard-wrap">
        <header class="page-head"><div><h1>${t('navWizard')} · Windows ${state.os}</h1></div><button class="btn btn-ghost" type="button" data-wiz-reset>${t('restart')}</button></header>
        <div class="w-progress">${prog}</div>
        <div class="w-result">
          <span class="badge ok" style="margin-bottom:10px">${t('recBadge')}</span>
          <h2 style="font-size:24px;margin-bottom:8px">${e1.name}</h2>
          <p style="color:var(--text-2);margin-bottom:14px">${esc(pick(e1, 'desc'))}</p>
          <div class="w-picks">
            ${[[e1, t('primary')], [e2, t('alt')]].map(([e, lbl]) => `<div class="w-pick" style="--ed:${e.color}"><span class="badge neutral" style="align-self:flex-start">${lbl}</span><div class="w-pick-head"><span class="ed-icon" aria-hidden="true">${roleIcon(e.role)}</span><div><strong>${e.name}</strong><small style="display:block;color:var(--muted)">${esc(pick(e, 'supportShort'))} · ${e.ram}</small></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto"><button class="btn btn-secondary" type="button" data-detail="${e.id}">${t('viewDetails')}</button><a class="btn btn-ghost" href="${e.url}" target="_blank" rel="noopener noreferrer">${esc(pick(e, 'cta'))}${ICONS.ext}</a></div></div>`).join('')}
          </div>
          <p class="truth-line">${t('truthNote')}</p>
        </div>
      </div>${footerHTML()}</div>`;
      return;
    }
    const step = WIZ[w.step];
    const cur = w.answers[step.key];
    els.views.wizard.innerHTML = `<div class="page"><div class="wizard-wrap">
      <header class="page-head"><div><h1>${t('navWizard')} · Windows ${state.os}</h1></div><button class="btn btn-ghost" type="button" data-wiz-reset>${t('restart')}</button></header>
      <div class="w-progress">${prog}</div>
      <h2 style="font-size:21px">${state.lang === 'zh' ? step.zh : step.en}</h2>
      <div class="w-opts">${step.opts.map(([v, tZh, tEn, sZh, sEn]) => `<button class="w-opt${cur === v ? ' on' : ''}" type="button" data-wiz-opt="${step.key}:${v}"><strong>${state.lang === 'zh' ? tZh : tEn}</strong><small>${state.lang === 'zh' ? sZh : sEn}</small></button>`).join('')}</div>
      <div class="w-actions">
        <button class="btn btn-ghost" type="button" data-wiz-prev ${w.step === 0 ? 'disabled' : ''}>${t('prev')}</button>
        <button class="btn btn-primary" type="button" data-wiz-next ${cur ? '' : 'disabled'}>${w.step === 2 ? t('seeResult') : t('next')}</button>
      </div>
    </div>${footerHTML()}</div>`;
  }

  /* ---------------- Dock, Compare Modal, Notes, Sheet ---------------- */
  function renderDock() {
    const ids = state.selected[state.os];
    const n = ids.length;
    [els.navCnt, els.mobCnt].forEach((el) => { el.textContent = n; el.hidden = n === 0; });
    const show = n > 0 && ['store', 'search', 'detail', 'matrix'].includes(state.view) && !anyModal();
    document.body.classList.toggle('dock-open', show);
    els.dock.classList.toggle('open', show);
    els.dock.setAttribute('aria-hidden', String(!show));
    if (!show) return;
    els.dock.innerHTML = `
      <div class="dock-chips">${ids.map((id) => `<span class="dock-chip"><i class="ed-dot" style="--dot:${D.editions[id].color}" aria-hidden="true"></i>${esc(pick(D.editions[id], 'short'))}<button class="dock-rm" type="button" data-cmp-toggle="${id}" aria-label="Remove">${ICONS.close}</button></span>`).join('')}</div>
      <button class="dock-summary" type="button" data-open-dock-sheet aria-haspopup="dialog"><span class="dock-dot-stack" aria-hidden="true">${ids.map((id) => `<i class="ed-dot" style="--dot:${D.editions[id].color}"></i>`).join('')}</span><span>${t('selectedPrefix')} ${n}/3</span>${ICONS.chevUp}</button>
      <button class="btn btn-primary" type="button" data-open-cmp ${n < 2 ? 'disabled' : ''}>${t('startCmp')}</button>
      <button class="dock-rm" type="button" data-clear-cmp aria-label="Clear">${ICONS.close}</button>`;
  }

  function renderDockSheet() {
    const ids = state.selected[state.os];
    $('#dockSheetBody').innerHTML = `
      ${ids.map((id) => {
        const e = D.editions[id];
        return `<div class="dock-item"><div class="dock-item-left"><span class="sug-icon" style="--ed:${e.color}" aria-hidden="true">${roleIcon(e.role)}</span><div><strong>${esc(e.name)}</strong><small>${esc(pick(e, 'supportShort'))} · ${e.ram}</small></div></div><button class="btn btn-ghost" type="button" data-cmp-toggle="${id}">${t('remove')}</button></div>`;
      }).join('')}
      <div class="dock-sheet-actions">
        <button class="btn btn-secondary" type="button" data-clear-cmp>${t('clearAll')}</button>
        <button class="btn btn-primary" type="button" data-open-cmp ${ids.length < 2 ? 'disabled' : ''}>${t('startCmp')}</button>
      </div>`;
  }

  function renderCompareModal() {
    const ids = state.selected[state.os];
    const eds = ids.map((id) => D.editions[id]);
    const canRm = eds.length > 2;
    const groups = buildGroupedRows(eds, true);
    const flatRows = groups.flatMap((g) => g.rows);
    const diffCount = flatRows.filter((r) => !r.same).length;
    const bodyHTML = groups.map((g) => {
      const visible = state.diffOnly ? g.rows.filter((r) => !r.same) : g.rows;
      if (!visible.length) return '';
      return `<tr class="group-row"><th scope="colgroup" colspan="${eds.length + 1}">${g.title}</th></tr>` +
        visible.map((r) => `<tr class="${r.same ? 'same' : 'diff'}"><th scope="row">${r.label}</th>${r.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
    }).join('');
    $('#compareBody').innerHTML = `
      <div class="cmp-bar">
        <span style="color:var(--muted);font-size:13px">${eds.length} ${t('versionsUnit')} · ${diffCount} ${t('diffUnit')}</span>
        <div class="cmp-bar-actions">
          <button class="copy-btn" type="button" data-copy-cmp>${ICONS.link}<span>${t('copyLink')}</span></button>
          <label class="toggle"><input type="checkbox" data-diff-toggle ${state.diffOnly ? 'checked' : ''}><span class="toggle-track" aria-hidden="true"><i></i></span><span>${t('diffOnly')}</span></label>
        </div>
      </div>
      <div class="table-wrap"><div class="table-scroll" tabindex="0">
        <table class="data-table compare-table">
          <thead><tr><th></th>${eds.map((e) => `<th><div class="col-head"><span class="col-name"><i class="ed-dot" style="--dot:${e.color}" aria-hidden="true"></i>${esc(pick(e, 'short'))}</span>${canRm ? `<button class="col-rm" type="button" data-cmp-rm-modal="${e.id}" aria-label="Remove">${ICONS.close}</button>` : ''}</div></th>`).join('')}</tr></thead>
          <tbody>${bodyHTML || `<tr class="empty-row"><td colspan="${eds.length + 1}">${t('noneDiff')}</td></tr>`}</tbody>
        </table>
      </div></div>
      <div class="cmp-foot"><span>${t('cmpFoot')}</span><button class="btn btn-secondary" type="button" data-close-modal>${t('close')}</button></div>`;
  }

  function renderNotesModal() {
    $('#notesBody').innerHTML = state.lang === 'zh' ? `
      <p>本工具是非官方独立参考页面，与 Microsoft 无隶属关系。不展示虚构价格、评分、下载量或「理论性能跑分」，所有获取入口均指向 Microsoft 官方页面。</p>
      <h3>数据核对日期（2026-12-26）</h3>
      <ul>
        <li><strong>Windows 11 26H2</strong>（Build 26300，2026-09-29 发布）：Home/Pro/工作站/专业教育至 2028-10-10；Enterprise/Education 至 2029-10-09；24H2 家庭/专业已于 2026-10-13 结束更新。</li>
        <li><strong>Windows 11 LTSC 2024</strong>：Enterprise LTSC 至 2029-10-09；IoT Enterprise LTSC 至 2034-10-10（与 Enterprise 二进制等价，x64/ARM64 最高 6 TB 内存，受限设备可选最低 2 GB）。</li>
        <li><strong>Windows 10 22H2</strong>：已于 2025-10-14 结束常规支持（消费者 ESU 至 2027-10-12，商业 ESU 最多至 2028-10-10）。</li>
        <li><strong>Windows 10 LTSC 2021</strong>：主流支持将于 2027-01-12 结束，付费 ESU（2026-09-01 起售）最多至 2030-01-08；IoT LTSC 2021 扩展支持至 2032-01-13。</li>
      </ul>
      <h3>收录范围说明</h3>
      <p>仅收录主流 15 个版本；<code>Windows 11 SE</code> 已于 2026 年 10 月结束支持，<code>Home Single Language</code>、S 模式与 Azure Virtual Desktop multi-session 未单独列出。</p>
      <h3>官方来源</h3>
      <ul>
        <li><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits for Windows Releases</a></li>
        <li><a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft Lifecycle</a></li>
      </ul>` : `
      <p>Independent unofficial reference — no affiliation with Microsoft, no fake prices, ratings, or synthetic “performance scores”. All links point directly to Microsoft.</p>
      <h3>Verified dates (2026-12-26)</h3>
      <ul>
        <li><strong>Windows 11 26H2</strong> (Build 26300, GA 2026-09-29): Home/Pro/Workstations/Pro Edu until 2028-10-10; Enterprise/Education until 2029-10-09. 24H2 Home/Pro ended 2026-10-13.</li>
        <li><strong>Windows 11 LTSC 2024</strong>: Enterprise LTSC until 2029-10-09; IoT Enterprise LTSC until 2034-10-10 (binary-equivalent to Enterprise, up to 6 TB RAM on x64/ARM64; optional 2 GB minimum).</li>
        <li><strong>Windows 10 22H2</strong>: Standard support ended 2025-10-14 (consumer ESU to 2027-10-12; commercial ESU up to 2028-10-10).</li>
        <li><strong>Windows 10 LTSC 2021</strong>: Standard support ends 2027-01-12; paid ESU (available since 2026-09-01) runs through 2030-01-08. IoT LTSC 2021 extended support ends 2032-01-13.</li>
      </ul>
      <h3>Scope</h3>
      <p>Covers the 15 mainstream editions. <code>Windows 11 SE</code> ended support in October 2026; <code>Home Single Language</code>, S mode, and AVD multi-session are excluded.</p>
      <h3>Official sources</h3>
      <ul>
        <li><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits for Windows Releases</a></li>
        <li><a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft Lifecycle</a></li>
      </ul>`;
  }

  function renderMoreSheet() {
    const themeLbl = state.themePref === 'system' ? t('themeSystem') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    $('#moreBody').innerHTML = `
      <button class="more-row" type="button" data-nav="wizard"><span>${t('navWizard')}</span><span>→</span></button>
      <button class="more-row" type="button" data-cycle-theme><span>${themeLbl}</span><span>↻</span></button>
      <button class="more-row" type="button" data-toggle-lang><span>${t('langSwitch')}</span><span>⇄</span></button>
      <button class="more-row" type="button" data-open-notes><span>${t('notesTitle')}</span><span>→</span></button>
      <a class="more-row" href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer"><span>${t('footerMs')}</span></a>`;
  }

  const anyModal = () => Object.values(els.modals).some((m) => !m.hidden);
  let lastFocus = null;
  function openModal(key, syncHash = true) {
    lastFocus = document.activeElement;
    if (key === 'compare') {
      renderCompareModal();
      if (syncHash) {
        const cmpHash = `#/compare/${state.selected[state.os].join(',')}`;
        if (location.hash !== cmpHash) history.pushState({ cmp: true }, '', cmpHash);
      }
    }
    if (key === 'notes') renderNotesModal();
    if (key === 'more') renderMoreSheet();
    if (key === 'dock') renderDockSheet();
    els.modals[key].hidden = false;
    renderDock();
    syncNav();
    const closeBtn = $('[data-close-modal]', els.modals[key]);
    if (closeBtn) closeBtn.focus();
  }
  function closeModals(syncHash = true) {
    const wasCmp = !els.modals.compare.hidden;
    Object.values(els.modals).forEach((m) => { m.hidden = true; });
    $('#morePanel').style.transform = '';
    if (wasCmp && syncHash && location.hash.startsWith('#/compare/')) {
      history.replaceState(null, '', hashOf());
    }
    renderDock();
    syncNav();
    if (lastFocus?.focus) lastFocus.focus();
    lastFocus = null;
  }

  /* ---------------- Routing & View Transitions ---------------- */
  const hashOf = () => {
    if (state.view === 'home') return '#/home';
    if (state.view === 'store') return `#/store/${state.os}/${state.filter}`;
    if (state.view === 'matrix') return `#/matrix/${state.os}`;
    if (state.view === 'wizard') return `#/wizard/${state.os}`;
    if (state.view === 'search') return `#/search/${state.os}/${encodeURIComponent(state.search)}`;
    if (state.view === 'detail' && state.detailId) return `#/edition/${state.detailId}`;
    return '#/home';
  };
  const parseHash = (h = location.hash) => {
    if (!h.startsWith('#/')) return null;
    const p = h.slice(2).split('/');
    if (p[0] === 'home') return { view: 'home' };
    if (p[0] === 'store') return { view: 'store', os: p[1] === '10' ? '10' : '11', filter: CATS.includes(p[2]) ? p[2] : state.filter };
    if (p[0] === 'matrix') return { view: 'matrix', os: p[1] === '10' ? '10' : '11' };
    if (p[0] === 'wizard') return { view: 'wizard', os: p[1] === '10' ? '10' : '11' };
    if (p[0] === 'compare' && p[1]) {
      const ids = p[1].split(',').map((s) => s.trim()).filter((id) => D.editions[id]);
      if (ids.length >= 2) {
        const os = D.editions[ids[0]].os;
        const clean = Array.from(new Set(ids.filter((id) => D.editions[id].os === os))).slice(0, 3);
        if (clean.length >= 2) return { view: 'compare', os, ids: clean };
      }
    }
    if (p[0] === 'edition' && D.editions[p[1]]) return { view: 'detail', id: p[1], os: D.editions[p[1]].os };
    if (p[0] === 'search') {
      let q = ''; try { q = decodeURIComponent(p.slice(2).join('/')); } catch { q = p.slice(2).join('/'); }
      return q.trim() ? { view: 'search', os: p[1] === '10' ? '10' : '11', q: q.trim() } : { view: 'store', os: p[1] === '10' ? '10' : '11' };
    }
    return null;
  };

  function syncIndicators() {
    const active = $('.nav-link.active', els.topNav);
    if (active && active.offsetWidth > 0) {
      els.navInd.style.width = `${active.offsetWidth}px`;
      els.navInd.style.transform = `translateX(${active.offsetLeft}px)`;
      els.navInd.style.opacity = '1';
    } else {
      els.navInd.style.opacity = '0';
    }
    const osBtn = $('.os-btn.active', els.osSwitch);
    if (osBtn && osBtn.offsetWidth > 0) {
      els.osThumb.style.width = `${osBtn.offsetWidth - 6}px`;
      els.osThumb.style.transform = `translateX(${osBtn.offsetLeft}px)`;
    }
  }

  function syncNav() {
    $$('[data-os]', els.osSwitch).forEach((b) => {
      const on = b.dataset.os === state.os;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const cmpOpen = !els.modals.compare.hidden;
    const isAct = (target) => target === 'compare' ? cmpOpen
      : target === 'store' ? !cmpOpen && ['store', 'search', 'detail'].includes(state.view)
        : !cmpOpen && state.view === target;
    $$('.top-nav [data-nav], .mobile-nav [data-nav]').forEach((b) => b.classList.toggle('active', isAct(b.dataset.nav)));
    requestAnimationFrame(syncIndicators);
  }

  function commitView(view, skipHistory = false) {
    state.view = view;
    if (view !== 'search') { els.searchInput.value = ''; syncSearchState(''); }
    else { els.searchInput.value = state.search; syncSearchState(state.search); }
    const renderMap = { home: renderHome, store: renderStore, matrix: renderMatrix, search: renderSearch, detail: renderDetail, wizard: renderWizard };
    renderMap[view]?.();
    Object.entries(els.views).forEach(([k, el]) => {
      el.hidden = k !== view;
      if (k === view) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
    });
    els.workspace.scrollTop = 0;
    if (!skipHistory) {
      const target = hashOf();
      if (location.hash !== target) history.pushState({ view, os: state.os, filter: state.filter, q: state.search }, '', target);
    }
    syncNav();
    renderDock();
  }

  function go(view, skipHistory = false) {
    const run = () => commitView(view, skipHistory);
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(run);
    } else run();
  }

  function renderCurrent() {
    applyLang();
    ({ home: renderHome, store: renderStore, matrix: renderMatrix, search: renderSearch, detail: renderDetail, wizard: renderWizard })[state.view]?.();
    if (!els.modals.compare.hidden) renderCompareModal();
    if (!els.modals.notes.hidden) renderNotesModal();
    if (!els.modals.more.hidden) renderMoreSheet();
    if (!els.modals.dock.hidden) {
      if (state.selected[state.os].length === 0) closeModals(false);
      else renderDockSheet();
    }
    syncNav();
    renderDock();
  }

  /* ---------------- Search Suggest (with Arrow-Key Navigation) ---------------- */
  let sugIdx = -1;
  const syncSugActive = () => {
    const opts = $$('[data-detail], [data-hot]', els.searchSuggest);
    opts.forEach((el, i) => {
      const on = i === sugIdx;
      el.classList.toggle('active', on);
      el.setAttribute('aria-selected', String(on));
    });
    if (sugIdx >= 0 && opts[sugIdx]) {
      els.searchInput.setAttribute('aria-activedescendant', opts[sugIdx].id);
      opts[sugIdx].scrollIntoView({ block: 'nearest' });
    } else {
      els.searchInput.removeAttribute('aria-activedescendant');
    }
  };
  function openSuggest(raw) {
    const q = raw.trim();
    syncSearchState(raw);
    sugIdx = -1;
    els.searchInput.removeAttribute('aria-activedescendant');
    if (!q) {
      els.searchSuggest.innerHTML = `<div class="sug-label">${t('hotSearch')} · Windows ${state.os}</div><div class="sug-chips">${HOT_TERMS.map((h, i) => `<button id="sug-opt-${i}" class="sug-chip" type="button" role="option" aria-selected="false" data-hot="${h}">${h}</button>`).join('')}</div>`;
      els.searchSuggest.hidden = false;
      els.searchInput.setAttribute('aria-expanded', 'true');
      return;
    }
    const hits = matchEditions(state.os, q).slice(0, 5);
    els.searchSuggest.innerHTML = hits.length
      ? hits.map((e, i) => `<button id="sug-opt-${i}" class="sug-item" type="button" role="option" aria-selected="false" data-detail="${e.id}" style="--ed:${e.color}"><span class="sug-left"><span class="sug-icon" aria-hidden="true">${roleIcon(e.role)}</span><span><strong>${esc(e.name)}</strong><small>${esc(pick(e, 'short'))} · ${esc(pick(e, 'supportShort'))} · ${e.ram}</small></span></span><span>→</span></button>`).join('')
      : `<div class="sug-label">${t('noResult')}</div>`;
    els.searchSuggest.hidden = false;
    els.searchInput.setAttribute('aria-expanded', 'true');
  }
  const closeSuggest = () => { sugIdx = -1; els.searchInput.removeAttribute('aria-activedescendant'); els.searchSuggest.hidden = true; els.searchInput.setAttribute('aria-expanded', 'false'); };

  /* ---------------- Events ---------------- */
  document.addEventListener('click', (e) => {
    const close = e.target.closest('[data-close-modal]');
    if (close) { closeModals(); return; }
    if (e.target.closest('[data-open-more]')) { openModal('more'); return; }
    if (e.target.closest('[data-open-dock-sheet]')) { openModal('dock'); return; }
    if (e.target.closest('[data-open-notes]')) { closeModals(); openModal('notes'); return; }
    const preset = e.target.closest('[data-preset]');
    if (preset) {
      const ids = preset.dataset.preset.split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) {
        const os = D.editions[ids[0]].os;
        state.os = os;
        state.selected[os] = ids.slice(0, 3);
        save(); renderCurrent();
        openModal('compare');
      }
      return;
    }
    if (e.target.closest('[data-copy-cmp]')) {
      const url = `${location.href.split('#')[0]}#/compare/${state.selected[state.os].join(',')}`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => notify(t('copied')), () => notify(t('copyFail')));
      else notify(t('copyFail'));
      return;
    }
    if (e.target.closest('[data-open-cmp]')) {
      if (state.selected[state.os].length < 2) { notify(t('min2')); return; }
      closeModals(false);
      openModal('compare'); return;
    }
    if (e.target.closest('[data-clear-cmp]')) {
      state.selected[state.os] = []; save(); closeModals(false); renderCurrent(); notify(t('cleared')); return;
    }
    const rmModal = e.target.closest('[data-cmp-rm-modal]');
    if (rmModal) {
      const id = rmModal.dataset.cmpRmModal;
      state.selected[state.os] = state.selected[state.os].filter((x) => x !== id);
      save(); renderCurrent();
      if (!els.modals.compare.hidden) history.replaceState(null, '', `#/compare/${state.selected[state.os].join(',')}`);
      return;
    }
    const cmpTgl = e.target.closest('[data-cmp-toggle]');
    if (cmpTgl) {
      const id = cmpTgl.dataset.cmpToggle;
      const os = D.editions[id].os;
      const list = state.selected[os];
      const idx = list.indexOf(id);
      if (idx >= 0) list.splice(idx, 1);
      else if (list.length >= 3) { notify(t('max3')); return; }
      else list.push(id);
      save(); renderCurrent(); return;
    }
    const qp = e.target.closest('[data-qp]');
    if (qp) { state.qp = qp.dataset.qp; renderHome(); return; }
    const det = e.target.closest('[data-detail]');
    if (det && !e.target.closest('a, [data-cmp-toggle]')) {
      if (['store', 'search', 'matrix'].includes(state.view)) state.lastList = { view: state.view, os: state.os, filter: state.filter, q: state.search };
      const id = det.dataset.detail;
      state.os = D.editions[id].os;
      state.detailId = id;
      closeSuggest();
      els.topbar.classList.remove('s-open');
      go('detail');
      return;
    }
    if (e.target.closest('[data-back-list]')) {
      state.os = state.lastList.os;
      if (state.lastList.view === 'search' && state.lastList.q) { state.search = state.lastList.q; go('search'); }
      else if (state.lastList.view === 'matrix') go('matrix');
      else { state.filter = state.lastList.filter || 'common'; go('store'); }
      return;
    }
    const nav = e.target.closest('[data-nav]');
    if (nav) {
      const target = nav.dataset.nav;
      if (target === 'compare') {
        if (state.selected[state.os].length < 2) { notify(t('min2')); return; }
        openModal('compare'); return;
      }
      closeModals();
      if (nav.dataset.osGo) { state.os = nav.dataset.osGo; save(); }
      go(target);
      return;
    }
    const osBtn = e.target.closest('[data-os]');
    if (osBtn) {
      state.os = osBtn.dataset.os; save();
      if (state.view === 'detail') go('store');
      else { renderCurrent(); history.replaceState(null, '', hashOf()); }
      return;
    }
    const flt = e.target.closest('[data-filter]');
    if (flt) { state.filter = flt.dataset.filter; save(); renderStore(); history.replaceState(null, '', hashOf()); return; }
    const hot = e.target.closest('[data-hot]');
    if (hot) { state.search = hot.dataset.hot; closeSuggest(); els.topbar.classList.remove('s-open'); go('search'); return; }
    if (e.target.closest('[data-clear-search]')) { state.search = ''; els.searchInput.value = ''; syncSearchState(''); go('store'); return; }
    const wOpt = e.target.closest('[data-wiz-opt]');
    if (wOpt) { const [k, v] = wOpt.dataset.wizOpt.split(':'); state.wizard.answers[k] = v; save(); renderWizard(); return; }
    if (e.target.closest('[data-wiz-next]')) { if (state.wizard.step < 2) state.wizard.step += 1; else state.wizard.done = true; save(); renderWizard(); return; }
    if (e.target.closest('[data-wiz-prev]')) { if (state.wizard.step > 0) state.wizard.step -= 1; save(); renderWizard(); return; }
    if (e.target.closest('[data-wiz-reset]')) { state.wizard = { step: 0, answers: {}, done: false }; save(); renderWizard(); return; }
    if (e.target.closest('[data-cycle-theme]') || e.target.closest('#themeBtn')) {
      const seq = ['system', 'light', 'dark'];
      state.themePref = seq[(seq.indexOf(state.themePref) + 1) % 3];
      save(); applyTheme(); if (!els.modals.more.hidden) renderMoreSheet(); return;
    }
    if (e.target.closest('[data-toggle-lang]') || e.target.closest('#langBtn')) {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      save(); renderCurrent(); return;
    }
    if (e.target.closest('#searchToggle')) {
      els.topbar.classList.add('s-open');
      els.searchInput.focus();
      openSuggest(els.searchInput.value);
      return;
    }
    const mMode = e.target.closest('[data-matrix-mode]');
    if (mMode) { state.matrixMode = mMode.dataset.matrixMode; renderMatrix(); return; }
    if (e.target.closest('#searchClear')) { els.searchInput.value = ''; syncSearchState(''); els.searchInput.focus(); openSuggest(''); return; }
    if (e.target.closest('#searchCancel')) { els.topbar.classList.remove('s-open'); closeSuggest(); return; }
    if (e.target.closest('#backTop')) { els.workspace.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (!e.target.closest('.search-wrap')) { closeSuggest(); els.topbar.classList.remove('s-open'); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-diff-toggle]')) {
      state.diffOnly = e.target.checked;
      save();
      if (state.view === 'matrix') renderMatrix();
      if (!els.modals.compare.hidden) renderCompareModal();
    }
  });

  els.searchInput.addEventListener('focus', () => {
    if (window.matchMedia('(max-width: 820px)').matches) els.topbar.classList.add('s-open');
    openSuggest(els.searchInput.value);
  });
  els.searchInput.addEventListener('input', () => openSuggest(els.searchInput.value));
  els.searchInput.addEventListener('keydown', (e) => {
    const opts = !els.searchSuggest.hidden ? $$('[data-detail], [data-hot]', els.searchSuggest) : [];
    if (e.key === 'ArrowDown' && opts.length) {
      e.preventDefault(); sugIdx = (sugIdx + 1) % opts.length; syncSugActive(); return;
    }
    if (e.key === 'ArrowUp' && opts.length) {
      e.preventDefault(); sugIdx = (sugIdx - 1 + opts.length) % opts.length; syncSugActive(); return;
    }
    if (e.key === 'Enter') {
      if (sugIdx >= 0 && opts[sugIdx]) { e.preventDefault(); opts[sugIdx].click(); return; }
      const q = els.searchInput.value.trim();
      if (q) { e.preventDefault(); state.search = q; closeSuggest(); els.topbar.classList.remove('s-open'); go('search'); }
    } else if (e.key === 'Escape') { closeSuggest(); els.topbar.classList.remove('s-open'); els.searchInput.blur(); }
  });

  document.addEventListener('keydown', (e) => {
    const activeModal = Object.values(els.modals).find((m) => !m.hidden);
    if (activeModal) {
      if (e.key === 'Escape') { closeModals(); return; }
      if (e.key === 'Tab') {
        const focusables = $$('a[href], button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])', activeModal)
          .filter((el) => el.getBoundingClientRect().width > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); els.searchInput.focus(); }
  });

  els.workspace.addEventListener('scroll', () => { els.backTop.hidden = els.workspace.scrollTop < 480; }, { passive: true });
  window.addEventListener('resize', () => { syncIndicators(); syncSearchPlaceholder(); });
  window.addEventListener('popstate', () => {
    const r = parseHash();
    if (!r) return;
    if (r.view === 'compare') {
      state.os = r.os;
      state.selected[r.os] = r.ids;
      save();
      renderCurrent();
      openModal('compare', false);
      return;
    }
    closeModals(false);
    if (r.os) state.os = r.os;
    if (r.filter) state.filter = r.filter;
    if (r.q) state.search = r.q;
    if (r.id) state.detailId = r.id;
    commitView(r.view, true);
  });
  sysDark.addEventListener?.('change', () => { if (state.themePref === 'system') applyTheme(); });

  /* Mobile bottom sheet drag-to-dismiss */
  (() => {
    const panel = $('#morePanel');
    const handle = $('#sheetHandle');
    let startY = null;
    handle.addEventListener('pointerdown', (e) => { startY = e.clientY; handle.setPointerCapture(e.pointerId); panel.style.transition = 'none'; });
    handle.addEventListener('pointermove', (e) => {
      if (startY === null) return;
      const dy = Math.max(0, e.clientY - startY);
      panel.style.transform = `translateY(${dy}px)`;
    });
    const end = (e) => {
      if (startY === null) return;
      const dy = Math.max(0, e.clientY - startY);
      startY = null;
      panel.style.transition = 'transform 220ms ease';
      if (dy > 90) closeModals();
      else panel.style.transform = '';
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  })();

  /* Init */
  applyLang();
  const initial = parseHash();
  if (initial) {
    if (initial.view === 'compare') {
      state.os = initial.os;
      state.selected[initial.os] = initial.ids;
      save();
      commitView('store', true);
      openModal('compare', false);
    } else {
      if (initial.os) state.os = initial.os;
      if (initial.filter) state.filter = initial.filter;
      if (initial.q) state.search = initial.q;
      if (initial.id) state.detailId = initial.id;
      commitView(initial.view, true);
    }
  } else commitView('home', true);
})();
