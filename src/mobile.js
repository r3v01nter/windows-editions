/* =====================================================================
   Windows Editions Guide — Ground-Up Mobile-Native App (mobile.html)
   Shares ONLY window.WE_DATA (src/data.js). Zero desktop layout legacy.
   4 thumb tabs (Discover / Editions / Compare / Search), large titles,
   timeline progress bars, cross-OS diff-first Compare + bottom sheets.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.WE_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICONS = {
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8 8"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.8"/><path d="m16.2 16.2 4.3 4.3"/></svg>',
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m7 7 10 10M17 7 7 17"/></svg>',
    prefs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M13 5v4M7 15v4"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>'
  };

  const ROLE_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    pro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12.5" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/></svg>',
    workstations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="7" rx="1.8"/><rect x="3.5" y="13" width="17" height="7" rx="1.8"/><path d="M7.5 7.5h.01M7.5 16.5h.01M11.5 7.5h5M11.5 16.5h5"/></svg>',
    enterprise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V20"/><path d="M16 10h3a1 1 0 0 1 1 1v9"/><path d="M2.5 20h19"/><path d="M8 8h1.5M11.5 8H13M8 12h1.5M11.5 12H13M8 16h1.5M11.5 16H13"/></svg>',
    education: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14Z"/><path d="M6 11.5V16c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.5"/><path d="M21 10v5"/></svg>',
    proedu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v16H5.5A2.5 2.5 0 0 1 3 17.5Z"/><path d="M21 6.5A2.5 2.5 0 0 0 18.5 4H12v16h6.5a2.5 2.5 0 0 0 2.5-2.5Z"/></svg>',
    ltsc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>',
    iot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".6"/><path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3"/></svg>'
  };

  const I18N = {
    zh: {
      appTitle: 'Windows 指南', tabDiscover: '发现', tabEditions: '版本', tabCompare: '对比', tabSearch: '搜索',
      close: '关闭', restart: '重来',
      fhKicker: '快速选型 · 无虚构跑分', fhTitle: '30 秒帮你选对版本', fhSub: '回答 3 个小问题，直接给出官方建议与对比入口。', fhCta: '开始测试',
      secScenes: '按场景快选', seeAll: '全部',
      secTimeline: '支持周期时间轴', tlNow: '今天 2026-12', tlHint: '提示：Win 10 LTSC 2021 主流支持将于 2027-01-12 结束（付费 ESU 可延至 2030）。',
      secPairs: '常看对比',
      catAll: '全部', catCommon: '常见', catHome: '家庭', catPro: '专业', catEnt: '企业', catEdu: '教育', catLtsc: 'LTSC',
      grpPersonal: '个人与办公', grpOrg: '组织与教育', grpFixed: '长期固定通道',
      addCmp: '对比', picked: '已选', trayReady: '打开对比', trayHint: '再选 1 个版本',
      cmpDiffWord: '相差', cmpItemUnit: '项', cmpSameAll: '两个版本参数与功能完全一致',
      hwTitle: '硬件上限', hwNote: '内存按对数比例 · 非跑分',
      maxRam: '最大内存', sockets: 'CPU 插槽', cores: '逻辑核心',
      support: '支持状态', channel: '授权渠道', update: '更新节奏',
      diffLife: '生命周期与渠道', diffFeat: '功能差异', sameToggle: '相同项',
      share: '分享链接', copied: '对比链接已复制', copyFail: '请直接复制地址栏链接',
      bySpec: '单项全览', pickTitle: '选择版本', pickSpecTitle: '按单项查看全部版本',
      yes: '✓ 支持', no: '— 不支持',
      searchPh: '搜索功能或版本，如 BitLocker、LTSC', hotTitle: '热门关键词', faqTitle: '常见疑问', noRes: '未找到匹配版本，换个词试试',
      back: '返回', cmpPick: '对比其他',
      fitYes: '适合谁', fitNo: '不包含',
      featList: '完整功能清单', reqTitle: '最低硬件要求', hwSrc: 'Microsoft Learn 官方上限',
      advTitle: '30 秒选型', prev: '上一步', next: '下一步', seeRes: '查看推荐', rec: '首选推荐', alt: '备选方案', cmpTwo: '对比这两版',
      prefsTitle: '偏好与说明', themeSys: '外观：跟随系统', themeLight: '外观：浅色', themeDark: '外观：深色',
      langLbl: '语言', langVal: '切换为 English', notesLbl: '数据说明与核对日期', desktopLbl: '访问桌面版页面', msLbl: 'Microsoft 官网',
      footer: '非官方独立参考 · 核对 2026-12-26', sockU: '路', coreU: '核',
      tlWin10: 'Win 10 常规', tlW10Ltsc: 'Win 10 LTSC', tlW11Main: 'Win 11 家/专', tlW11Ent: 'Win 11 企/LTSC', tlW11Iot: 'Win 11 IoT',
      ended: '已止', until: '至',
      sceneDaily: '日常游戏', sceneDev: '开发办公', sceneWs: '多路工作站', sceneFixed: '工控终端', sceneLegacy: '旧机留守'
    },
    en: {
      appTitle: 'Win Guide', tabDiscover: 'Discover', tabEditions: 'Editions', tabCompare: 'Compare', tabSearch: 'Search',
      close: 'Done', restart: 'Reset',
      fhKicker: 'Quick Picker · No fake scores', fhTitle: 'Find your edition in 30s', fhSub: 'Answer 3 quick questions for an official pick and compare link.', fhCta: 'Start',
      secScenes: 'Pick by use', seeAll: 'All',
      secTimeline: 'Support timeline', tlNow: 'Today 2026-12', tlHint: 'Note: Win 10 LTSC 2021 mainstream ends 2027-01-12 (paid ESU up to 2030).',
      secPairs: 'Popular compares',
      catAll: 'All', catCommon: 'Common', catHome: 'Home', catPro: 'Pro', catEnt: 'Enterprise', catEdu: 'Education', catLtsc: 'LTSC',
      grpPersonal: 'Personal & Work', grpOrg: 'Org & Education', grpFixed: 'Long-Term Fixed',
      addCmp: 'Add', picked: 'Added', trayReady: 'Compare', trayHint: 'pick 1 more',
      cmpDiffWord: 'differ in', cmpItemUnit: 'items', cmpSameAll: 'Both editions have identical specs & features',
      hwTitle: 'Hardware limits', hwNote: 'RAM log scale · Not benchmark',
      maxRam: 'Max RAM', sockets: 'CPU sockets', cores: 'Logical cores',
      support: 'Support', channel: 'Channel', update: 'Updates',
      diffLife: 'Lifecycle & licensing', diffFeat: 'Feature diffs', sameToggle: 'Identical items',
      share: 'Share link', copied: 'Compare link copied', copyFail: 'Copy URL from address bar',
      bySpec: 'By spec', pickTitle: 'Pick edition', pickSpecTitle: 'All editions by spec',
      yes: '✓ Yes', no: '— No',
      searchPh: 'Search e.g. BitLocker, LTSC, 6 TB', hotTitle: 'Popular searches', faqTitle: 'Quick answers', noRes: 'No matching editions found',
      back: 'Back', cmpPick: 'Compare',
      fitYes: 'Best for', fitNo: 'Not included',
      featList: 'Full feature checklist', reqTitle: 'Minimum specs', hwSrc: 'Microsoft Learn Limits',
      advTitle: '30s Finder', prev: 'Back', next: 'Next', seeRes: 'See pick', rec: 'Top pick', alt: 'Alternative', cmpTwo: 'Compare these two',
      prefsTitle: 'Preferences', themeSys: 'Theme: System', themeLight: 'Theme: Light', themeDark: 'Theme: Dark',
      langLbl: 'Language', langVal: '切换为中文', notesLbl: 'Data notes & verified date', desktopLbl: 'Switch to desktop view', msLbl: 'Microsoft.com',
      footer: 'Unofficial reference · Verified 2026-12-26', sockU: 'sockets', coreU: 'logical',
      tlWin10: 'Win 10 22H2', tlW10Ltsc: 'Win 10 LTSC', tlW11Main: 'Win 11 Home/Pro', tlW11Ent: 'Win 11 Ent/LTSC', tlW11Iot: 'Win 11 IoT',
      ended: 'Ended', until: 'to',
      sceneDaily: 'Everyday', sceneDev: 'Work & Dev', sceneWs: 'Workstation', sceneFixed: 'Fixed Device', sceneLegacy: 'Legacy PC'
    }
  };

  const FAQ = [
    { qZh: '普通家用电脑能装 LTSC 吗？', qEn: 'Should home PCs run LTSC?', aZh: '不建议。LTSC 没有 Microsoft Store、无年度功能更新，仅供医疗、工控、自助终端等固定用途设备；日常和游戏请选 Windows 11 Home 或 Pro。', aEn: 'No. LTSC omits the Microsoft Store and feature updates — it is built for kiosks, medical, and industrial devices. Pick Home or Pro for everyday use.' },
    { qZh: 'Windows 10 现在还能继续用吗？', qEn: 'Is Windows 10 still supported?', aZh: '常规 22H2 已于 2025-10-14 结束支持（个人可通过消费者 ESU 延至 2027-10-12，商业 ESU 最多至 2028-10-10）。LTSC 2021 主流支持将于 2027-01-12 结束。', aEn: 'Standard 22H2 ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10). LTSC 2021 mainstream ends 2027-01-12.' },
    { qZh: '哪个版本支持 4 路 CPU 和 ReFS？', qEn: 'Which edition supports 4 CPU sockets?', aZh: '只有 Windows 11 Pro for Workstations 支持 4 路 CPU 与 ReFS / SMB Direct；企业版、LTSC 与 IoT 最高 2 路 CPU（6 TB 内存、256 逻辑核）。', aEn: 'Only Windows 11 Pro for Workstations supports 4 CPU sockets and ReFS / SMB Direct; Enterprise, LTSC & IoT max out at 2 sockets (6 TB RAM).' },
    { qZh: 'IoT Enterprise LTSC 和普通 LTSC 差在哪？', qEn: 'LTSC vs IoT Enterprise LTSC?', aZh: '两者核心功能二进制等价，最大差别是授权与支持年限：Win 11 IoT LTSC 支持 10 年至 2034-10-10（受限设备可选 2 GB 内存启动），普通 LTSC 仅 5 年至 2029-10-09。', aEn: 'Core binaries match. The key difference is licensing & support length: IoT LTSC 2024 gets 10 years (to 2034-10-10; optional 2 GB RAM) vs 5 years (to 2029-10-09).' }
  ];

  const WIZ = [
    { key: 'os', zh: '打算装哪一代？', en: 'Which generation?', hintZh: '新装与日常升级优先建议 Windows 11', hintEn: 'Windows 11 is recommended for new installs', opts: [
      ['11', 'Windows 11（推荐）', 'Windows 11 (Recommended)', '主流支持至 2028–2034 年', 'Mainstream through 2028–2034'],
      ['10', 'Windows 10（旧机/维护）', 'Windows 10 (Legacy)', '22H2 已结束支持，仅评估过渡或 LTSC', '22H2 ended — ESU or LTSC only']
    ]},
    { key: 'use', zh: '主要拿它做什么？', en: 'What is the main job?', hintZh: '选最贴近你平时使用场景的一项', hintEn: 'Pick the closest everyday use case', opts: [
      ['daily', '日常办公、影音与游戏', 'Everyday, media & gaming', '个人电脑与笔记本首选', 'Personal laptops & gaming PCs'],
      ['dev', '开发、虚拟机与加密', 'Dev, VMs & encryption', '需 BitLocker、Hyper-V 或远程桌面', 'BitLocker, Hyper-V & RDP Host'],
      ['ws', '多路 CPU / 超大内存工作站', 'Multi-socket workstation', '4 路 CPU / 6 TB / ReFS 存储', '4 sockets / 6 TB / ReFS'],
      ['org', '企业统一部署与安全策略', 'Enterprise fleet', 'Credential Guard 与 36 个月周期', 'Compliance & 36-month servicing'],
      ['edu', '学校机房 / 教学机构', 'Education & labs', '教育批量许可与教学默认配置', 'Academic licensing & tools'],
      ['fixed', '医疗、工控或专用终端', 'Fixed-function device', '不需要商店与年度功能更新', 'No Store, security patches only']
    ]},
    { key: 'life', zh: '需要多长不变的周期？', en: 'Update preference?', hintZh: '固定设备才选 LTSC；个人电脑选主流更新', hintEn: 'Keep mainstream updates for personal PCs', opts: [
      ['main', '正常接收年度功能更新', 'Annual feature updates', '兼容新硬件、商店与新功能', 'Full Store & hardware support'],
      ['fixed', '功能尽量不变（5–10 年）', 'Fixed features (5–10 yrs)', '仅收安全修复，无 Microsoft Store', 'Security patches only, no Store']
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
  const endShort = (ed) => {
    const m = (ed.supportLabelZh || '').match(/\d{4}-\d{2}/);
    return m ? m[0] : '';
  };

  const load = () => {
    const b = {
      lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
      themePref: 'system', os: '11', filter: 'all',
      pair: ['w11-home', 'w11-pro'], pending: null, sameOpen: false,
      search: '', pickerSlot: null, specKey: 'support',
      adv: { step: 0, answers: { os: '11' }, done: false }
    };
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      if (s.lang === 'zh' || s.lang === 'en') b.lang = s.lang;
      if (['system', 'light', 'dark'].includes(s.themePref)) b.themePref = s.themePref;
      if (s.os === '11' || s.os === '10') b.os = s.os;
      if (Array.isArray(s.mobilePair) && s.mobilePair.length === 2 && D.editions[s.mobilePair[0]] && D.editions[s.mobilePair[1]]) {
        b.pair = s.mobilePair;
      } else if (s.selected && Array.isArray(s.selected[b.os]) && s.selected[b.os].length >= 2) {
        const v = s.selected[b.os].filter((id) => D.editions[id]);
        if (v.length >= 2) b.pair = [v[0], v[1]];
      }
    } catch {}
    return b;
  };

  const state = Object.assign(load(), { view: 'discover', detailId: null, prevView: 'discover' });
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang, themePref: state.themePref, os: state.os,
        mobilePair: state.pair, selected: { '11': state.pair.filter((id) => id.startsWith('w11-')), '10': state.pair.filter((id) => id.startsWith('w10-')) }
      }));
    } catch {}
  };

  const t = (k) => I18N[state.lang][k] ?? k;
  const pick = (o, k) => state.lang === 'zh' ? o[k + 'Zh'] : o[k + 'En'];
  const fmtSockets = (n) => state.lang === 'zh' ? `${n} 路` : `${n} ${n === 1 ? 'socket' : 'sockets'}`;
  const listFor = (os = state.os) => D.order[os].map((id) => D.editions[id]);
  const allEds = () => [...listFor('11'), ...listFor('10')];
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');
  const rootEl = $('#mRoot');

  let toastTimer;
  const hideToast = () => { clearTimeout(toastTimer); $('#mToast').classList.remove('show'); };
  const notify = (msg) => {
    const el = $('#mToast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  };

  const applyTheme = () => {
    const dark = state.themePref === 'dark' || (state.themePref === 'system' && sysDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#10141a' : '#f3f5f8');
  };

  const syncChrome = () => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('appTitle');
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('.tabbar [data-tab]').forEach((b) => {
      const target = b.dataset.tab;
      const active = target === state.view || (state.view === 'detail' && target === (state.prevView === 'search' ? 'search' : 'editions'));
      b.classList.toggle('on', active);
    });
    const badge = $('#mCmpBadge');
    badge.hidden = !state.pending;
    const tray = $('#mTray');
    const showTray = Boolean(state.pending) && (state.view === 'editions' || state.view === 'search');
    tray.hidden = !showTray;
    if (showTray) {
      const pe = D.editions[state.pending];
      $('#mTrayDot').style.setProperty('--c', pe.color);
      $('#mTrayText').textContent = `${pe.os === '11' ? 'W11' : 'W10'} ${pick(pe, 'short')} · ${t('trayHint')}`;
      $('#mTrayGo').textContent = t('trayReady');
    }
    applyTheme();
  };

  const footerHTML = () => `<footer class="m-footer">
    <span>${t('footer')}</span>
    <div class="m-footer-row">
      <button type="button" data-open-notes>${t('notesLbl')}</button>
      <a href="index.html?view=desktop${location.hash}">${t('desktopLbl')}</a>
      <a href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer">${t('msLbl')} ↗</a>
    </div>
  </footer>`;

  /* ---------------- View 1: Discover (Zero Desktop Hero!) ---------------- */
  function renderDiscover() {
    const os = state.os;
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const tlTracks = [
      { id: 'w10-home', lbl: t('tlWin10'), end: '2025-10-14', cls: 'bad', txt: `${t('ended')} 2025` },
      { id: 'w10-ltsc', lbl: t('tlW10Ltsc'), end: '2027-01-12', cls: 'warn', txt: `${t('until')} 2027-01` },
      { id: 'w11-home', lbl: t('tlW11Main'), end: '2028-10-10', cls: 'ok', txt: `${t('until')} 2028-10` },
      { id: 'w11-enterprise', lbl: t('tlW11Ent'), end: '2029-10-09', cls: 'ok', txt: `${t('until')} 2029-10` },
      { id: 'w11-iot', lbl: t('tlW11Iot'), end: '2034-10-10', cls: 'iot', txt: `${t('until')} 2034-10` }
    ];
    const scenes = os === '11' ? [
      { id: 'w11-home', tag: t('sceneDaily'), noteZh: '家用游戏直接选', noteEn: 'Home & gaming PCs' },
      { id: 'w11-pro', tag: t('sceneDev'), noteZh: '含加密与虚拟机', noteEn: 'BitLocker & Hyper-V' },
      { id: 'w11-workstations', tag: t('sceneWs'), noteZh: '4 路 CPU · ReFS', noteEn: '4-socket · ReFS' },
      { id: 'w11-ltsc', tag: t('sceneFixed'), noteZh: '无商店 · 仅修复', noteEn: 'No Store · 5 yrs' },
      { id: 'w11-iot', tag: 'IoT LTSC', noteZh: '十年稳定至 2034', noteEn: '10-yr support' }
    ] : [
      { id: 'w10-home', tag: t('sceneLegacy'), noteZh: 'ESU 延至 2027', noteEn: 'ESU to Oct 2027' },
      { id: 'w10-pro', tag: t('sceneDev'), noteZh: '商业 ESU 至 2028', noteEn: 'Comm. ESU to 2028' },
      { id: 'w10-ltsc', tag: t('sceneFixed'), noteZh: '2027-01 主流止', noteEn: 'Ends Jan 2027' },
      { id: 'w10-iot', tag: 'IoT LTSC', noteZh: '扩展支持至 2032', noteEn: 'Ext. to 2032' }
    ];
    const pairs = [
      ['w11-home', 'w11-pro', 'W11 Home vs Pro', '差 BitLocker、Hyper-V 与 2 TB 内存', 'BitLocker, Hyper-V & 2 TB RAM'],
      ['w11-pro', 'w10-pro', 'W11 vs W10 Pro', '功能接近，差 2028 官方安全更新', 'Main diff: active support to 2028'],
      ['w11-enterprise', 'w11-ltsc', 'Ent vs LTSC', '差 Microsoft Store 与功能更新', 'Store, Sandbox & update cadence'],
      ['w11-ltsc', 'w11-iot', 'LTSC vs IoT', '功能相同，支持年限 5 年 vs 10 年', '5-year vs 10-year support']
    ];

    rootEl.innerHTML = `<div class="page">
      <header class="lt-head">
        <div class="lt-title-row"><span class="win-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h1>${t('appTitle')}</h1></div>
        <button type="button" class="round-btn" data-open-prefs aria-label="${t('prefsTitle')}">${ICONS.prefs}</button>
      </header>

      <div class="os-seg" role="group" aria-label="Windows version">
        <button type="button" class="${os === '11' ? 'on' : ''}" data-os="11" aria-pressed="${os === '11'}">Windows 11</button>
        <button type="button" class="${os === '10' ? 'on' : ''}" data-os="10" aria-pressed="${os === '10'}">Windows 10</button>
      </div>

      <button type="button" class="finder-hero" data-open-adv>
        <span class="fh-kicker">${t('fhKicker')}</span>
        <span class="fh-title">${t('fhTitle')}</span>
        <span class="fh-sub">${t('fhSub')}</span>
        <span class="fh-cta">${t('fhCta')}${ICONS.arrow}</span>
      </button>

      <div class="sec-head"><h2>${t('secScenes')} · Win ${os}</h2><button type="button" data-go-tab="editions">${t('seeAll')} ›</button></div>
      <div class="snap-rail">
        ${scenes.map((s) => {
          const e = D.editions[s.id];
          return `<button type="button" class="sc-card" data-detail="${e.id}">
            <span class="tile" style="--c:${e.color}">${ROLE_ICONS[e.role]}</span>
            <span class="sc-tag">${s.tag}</span>
            <strong class="sc-name">${esc(pick(e, 'short'))}</strong>
            <span class="sc-desc">${state.lang === 'zh' ? s.noteZh : s.noteEn}</span>
            <span class="sc-foot st ${e.supportState}">${esc(pick(e, 'supportShort'))}</span>
          </button>`;
        }).join('')}
      </div>

      <div class="sec-head"><h2>${t('secTimeline')}</h2><a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft ↗</a></div>
      <section class="group-card tl-card">
        <div class="tl-legend"><span>2024 – 2034</span><span class="tl-now-lbl">${t('tlNow')}</span></div>
        <div class="tl-body">
          ${tlTracks.map((tr) => `<button type="button" class="tl-row" data-detail="${tr.id}">
            <span class="tl-meta"><strong>${tr.lbl}</strong><span class="st ${tr.cls === 'iot' ? 'ok' : tr.cls}">${tr.txt}</span></span>
            <span class="tl-track"><span class="tl-fill ${tr.cls}" style="width:${pct(Date.parse(tr.end)).toFixed(1)}%"></span><span class="tl-tick-now" style="left:${nowLeft}%" aria-hidden="true"></span></span>
          </button>`).join('')}
          <div class="tl-ticks"><span>24</span><span>26</span><span>28</span><span>30</span><span>32</span><span>34</span></div>
        </div>
        <p class="tl-note">${t('tlHint')}</p>
      </section>

      <div class="sec-head"><h2>${t('secPairs')}</h2><button type="button" data-go-tab="compare">${t('tabCompare')} ›</button></div>
      <div class="snap-rail">
        ${pairs.map(([a, b, title, dz, de]) => {
          const eA = D.editions[a], eB = D.editions[b];
          return `<button type="button" class="vs-card" data-pair="${a},${b}">
            <span class="vs-dots"><i class="dot" style="--c:${eA.color}"></i><span>VS</span><i class="dot" style="--c:${eB.color}"></i></span>
            <strong>${title}</strong>
            <span class="vs-sub">${state.lang === 'zh' ? dz : de}</span>
          </button>`;
        }).join('')}
      </div>
      ${footerHTML()}
    </div>`;
  }

  /* ---------------- View 2: Editions (Inset Grouped List + Tray!) ---------------- */
  const edRowHTML = (e, showOs = false) => {
    const isPicked = state.pending === e.id;
    return `<div class="ed-item">
      <button type="button" class="ed-main" data-detail="${e.id}">
        <span class="tile" style="--c:${e.color}">${ROLE_ICONS[e.role]}</span>
        <span class="ed-txt">
          <strong>${esc(pick(e, 'short'))}${showOs ? `<span class="os-badge">W${e.os}</span>` : ''}</strong>
          <small>${esc(pick(e, 'desc'))}</small>
          <span class="ed-yr"><span class="st ${e.supportState}">${esc(pick(e, 'supportShort'))}</span><span>${e.ram}</span></span>
        </span>
      </button>
      <button type="button" class="cmp-pill${isPicked ? ' picked' : ''}" data-pick-tray="${e.id}" aria-pressed="${isPicked}">${isPicked ? t('picked') : `+ ${t('addCmp')}`}</button>
    </div>`;
  };

  function renderEditions() {
    const os = state.os;
    const all = listFor(os);
    const list = state.filter === 'all' ? all : state.filter === 'common' ? all.filter((e) => e.common) : all.filter((e) => e.cat === state.filter);
    const catLbl = (c) => ({ all: t('catAll'), common: t('catCommon'), home: t('catHome'), pro: t('catPro'), enterprise: t('catEnt'), education: t('catEdu'), ltsc: t('catLtsc') })[c] || c;
    const body = state.filter === 'all'
      ? [
          [t('grpPersonal'), all.filter((e) => ['home', 'pro', 'workstations'].includes(e.role))],
          [t('grpOrg'), all.filter((e) => ['enterprise', 'education', 'proedu'].includes(e.role))],
          [t('grpFixed'), all.filter((e) => ['ltsc', 'iot'].includes(e.role))]
        ].map(([h, items]) => `<h2 class="grp-lbl">${h}</h2><div class="group-card">${items.map((e) => edRowHTML(e)).join('')}</div>`).join('')
      : `<div class="group-card">${list.map((e) => edRowHTML(e)).join('')}</div>`;

    rootEl.innerHTML = `<div class="page${state.pending ? ' has-tray' : ''}">
      <header class="lt-head">
        <h1>${t('tabEditions')}</h1>
        <button type="button" class="round-btn" data-open-prefs aria-label="${t('prefsTitle')}">${ICONS.prefs}</button>
      </header>
      <div class="os-seg" role="group" aria-label="Windows version">
        <button type="button" class="${os === '11' ? 'on' : ''}" data-os="11" aria-pressed="${os === '11'}">Windows 11</button>
        <button type="button" class="${os === '10' ? 'on' : ''}" data-os="10" aria-pressed="${os === '10'}">Windows 10</button>
      </div>
      <div class="chip-rail">
        ${CATS.map((c) => `<button type="button" class="chip${state.filter === c ? ' on' : ''}" data-filter="${c}">${catLbl(c)}</button>`).join('')}
      </div>
      ${body}
      ${footerHTML()}
    </div>`;
  }

  /* ---------------- View 3: Compare (Apple Diff-First + Cross-OS!) ---------------- */
  const allSpecDefs = () => [
    { key: 'support', grp: 'life', label: t('support'), val: (e) => esc(pick(e, 'supportShort')), cmp: (e) => pick(e, 'supportShort') + e.supportState },
    { key: 'channel', grp: 'life', label: t('channel'), val: (e) => esc(pick(e, 'channels')), cmp: (e) => pick(e, 'channels') },
    { key: 'update', grp: 'life', label: t('update'), val: (e) => esc(pick(e, 'update')), cmp: (e) => pick(e, 'update') },
    ...D.matrixRows.map((r) => ({
      key: r.key, grp: 'feat', label: state.lang === 'zh' ? r.zh : r.en,
      isBool: true, val: (e) => e.caps[r.key] ? t('yes') : t('no'), cmp: (e) => Boolean(e.caps[r.key])
    }))
  ];

  function buildVerdict(eA, eB, diffs) {
    const bullets = [];
    if (eA.ramGB !== eB.ramGB) {
      bullets.push(state.lang === 'zh'
        ? `内存上限：${eA.ram} vs ${eB.ram}`
        : `Max RAM: ${eA.ram} vs ${eB.ram}`);
    }
    if (eA.sockets !== eB.sockets || eA.cores !== eB.cores) {
      bullets.push(state.lang === 'zh'
        ? `CPU 上限：${fmtSockets(eA.sockets)}/${eA.cores}核 vs ${fmtSockets(eB.sockets)}/${eB.cores}核`
        : `CPU cap: ${fmtSockets(eA.sockets)}/${eA.cores} vs ${fmtSockets(eB.sockets)}/${eB.cores}`);
    }
    if (eA.supportLabelZh !== eB.supportLabelZh) {
      bullets.push(state.lang === 'zh'
        ? `支持期：${pick(eA, 'supportShort')} vs ${pick(eB, 'supportShort')}`
        : `Support: ${pick(eA, 'supportShort')} vs ${pick(eB, 'supportShort')}`);
    }
    const featDiffs = diffs.filter((d) => d.isBool);
    if (featDiffs.length) {
      const sep = state.lang === 'zh' ? '、' : ', ';
      const names = featDiffs.slice(0, 3).map((d) => d.label.replace(/（.*?）|\(.*?\)/g, '').replace(/ 磁盘加密| 虚拟化| 登录| 商店| 主机| 沙盒/g, '').replace('Hyper-V', 'Hyper\u2011V').trim()).join(sep);
      bullets.push(state.lang === 'zh'
        ? `功能差异 ${featDiffs.length} 项：含 ${names}${featDiffs.length > 3 ? ' 等' : ''}`
        : `${featDiffs.length} feature diffs incl. ${names}`);
    }
    return bullets;
  }

  function renderCompare() {
    const eA = D.editions[state.pair[0]] || D.editions['w11-home'];
    const eB = D.editions[state.pair[1]] || D.editions['w11-pro'];
    state.pair = [eA.id, eB.id];

    const specs = allSpecDefs();
    const hwSame = eA.ramGB === eB.ramGB && eA.sockets === eB.sockets && eA.cores === eB.cores;
    const hwDiffCount = (eA.ramGB !== eB.ramGB ? 1 : 0) + (eA.sockets !== eB.sockets ? 1 : 0) + (eA.cores !== eB.cores ? 1 : 0);
    const diffs = specs.filter((s) => s.cmp(eA) !== s.cmp(eB));
    const sames = specs.filter((s) => s.cmp(eA) === s.cmp(eB));
    const totalDiffs = diffs.length + hwDiffCount;
    const bullets = buildVerdict(eA, eB, diffs);

    const logPct = (gb) => Math.max(16, Math.round((Math.log2(gb / 32) / Math.log2(6144 / 32)) * 100));
    const nameA = `${eA.os === eB.os ? '' : 'W' + eA.os + ' '}${pick(eA, 'short')}`;
    const nameB = `${eA.os === eB.os ? '' : 'W' + eB.os + ' '}${pick(eB, 'short')}`;

    const lifeDiffs = diffs.filter((d) => d.grp === 'life');
    const featDiffs = diffs.filter((d) => d.grp === 'feat');
    const diffCard = (title, items) => items.length ? `<h2 class="diff-grp-lbl">${title}</h2><div class="group-card">${items.map((it) => {
      const aYes = it.isBool ? Boolean(eA.caps[it.key]) : null;
      const bYes = it.isBool ? Boolean(eB.caps[it.key]) : null;
      const aCls = it.key === 'support' ? ` ${eA.supportState}` : aYes === true ? ' yes' : aYes === false ? ' no' : '';
      const bCls = it.key === 'support' ? ` ${eB.supportState}` : bYes === true ? ' yes' : bYes === false ? ' no' : '';
      return `<div class="diff-row">
        <div class="diff-name">${esc(it.label)}</div>
        <div class="diff-cols">
          <div class="diff-cell"><span class="diff-who"><i class="dot" style="--c:${eA.color}"></i>${esc(nameA)}</span><span class="diff-val${aCls}">${it.val(eA)}</span></div>
          <div class="diff-cell"><span class="diff-who"><i class="dot" style="--c:${eB.color}"></i>${esc(nameB)}</span><span class="diff-val${bCls}">${it.val(eB)}</span></div>
        </div>
      </div>`;
    }).join('')}</div>` : '';

    const presets = [
      ['w11-home', 'w11-pro', 'Home · Pro'],
      ['w11-pro', 'w10-pro', 'W11 · W10 Pro'],
      ['w11-enterprise', 'w11-ltsc', 'Ent · LTSC'],
      ['w11-ltsc', 'w11-iot', 'LTSC · IoT']
    ];

    rootEl.innerHTML = `<div class="cmp-sticky">
      <div class="cmp-sticky-inner">
        <button type="button" class="slot-btn" data-open-picker="0" style="--c:${eA.color}">
          <span class="tile sm" style="--c:${eA.color}">${ROLE_ICONS[eA.role]}</span>
          <span class="slot-txt"><span>Win ${eA.os}</span><strong>${esc(pick(eA, 'short'))}</strong></span>
          <span class="slot-caret">${ICONS.down}</span>
        </button>
        <button type="button" class="swap-btn" data-swap aria-label="Swap">${ICONS.swap}</button>
        <button type="button" class="slot-btn" data-open-picker="1" style="--c:${eB.color}">
          <span class="tile sm" style="--c:${eB.color}">${ROLE_ICONS[eB.role]}</span>
          <span class="slot-txt"><span>Win ${eB.os}</span><strong>${esc(pick(eB, 'short'))}</strong></span>
          <span class="slot-caret">${ICONS.down}</span>
        </button>
      </div>
    </div>

    <div class="cmp-body">
      <section class="group-card verdict">
        <div class="verdict-top">
          <h1>${totalDiffs === 0 ? t('cmpSameAll') : `${esc(nameA)} ${state.lang === 'zh' ? '与' : 'vs'} ${esc(nameB)} ${t('cmpDiffWord')} ${totalDiffs} ${t('cmpItemUnit')}`}</h1>
        </div>
        ${bullets.length ? `<ul class="verdict-bullets">${bullets.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        <div class="verdict-actions">
          <button type="button" data-open-spec>${ICONS.list}${t('bySpec')}</button>
          <button type="button" data-share-cmp>${ICONS.share}${t('share')}</button>
        </div>
      </section>

      <div class="preset-strip">
        ${presets.map(([a, b, lbl]) => `<button type="button" class="preset-chip" data-pair="${a},${b}">${lbl}</button>`).join('')}
      </div>

      ${!hwSame ? `<section class="group-card hbar-card">
        <div class="hbar-head"><h2>${t('hwTitle')}</h2><span>${t('hwNote')}</span></div>
        ${eA.ramGB !== eB.ramGB ? `<div class="hbar-item"><div class="hbar-lbl">${t('maxRam')}</div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eA.color};width:${logPct(eA.ramGB)}%;display:block"></span></span><span class="hbar-val">${eA.ram}</span></div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eB.color};width:${logPct(eB.ramGB)}%;display:block"></span></span><span class="hbar-val">${eB.ram}</span></div>
        </div>` : ''}
        ${eA.sockets !== eB.sockets ? `<div class="hbar-item"><div class="hbar-lbl">${t('sockets')}</div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eA.color};width:${(eA.sockets / 4) * 100}%;display:block"></span></span><span class="hbar-val">${fmtSockets(eA.sockets)}</span></div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eB.color};width:${(eB.sockets / 4) * 100}%;display:block"></span></span><span class="hbar-val">${fmtSockets(eB.sockets)}</span></div>
        </div>` : ''}
        ${eA.cores !== eB.cores ? `<div class="hbar-item"><div class="hbar-lbl">${t('cores')}</div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameA)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eA.color};width:${(eA.cores / 256) * 100}%;display:block"></span></span><span class="hbar-val">${eA.cores} ${t('coreU')}</span></div>
          <div class="hbar-row"><span class="hbar-name">${esc(nameB)}</span><span class="hbar-track"><span class="hbar-fill" style="--c:${eB.color};width:${(eB.cores / 256) * 100}%;display:block"></span></span><span class="hbar-val">${eB.cores} ${t('coreU')}</span></div>
        </div>` : ''}
      </section>` : ''}

      ${diffCard(t('diffLife'), lifeDiffs)}
      ${diffCard(t('diffFeat'), featDiffs)}

      ${sames.length || hwSame ? `<div class="group-card acc${state.sameOpen ? ' open' : ''}">
        <button type="button" class="acc-btn" data-toggle-same><span>${t('sameToggle')}（${sames.length + (hwSame ? 3 : 0)}）</span>${ICONS.down}</button>
        ${state.sameOpen ? `<div class="acc-body">
          ${hwSame ? `<div class="same-row"><span>${t('maxRam')} / CPU</span><strong>${eA.ram} · ${fmtSockets(eA.sockets)} · ${eA.cores} ${t('coreU')}</strong></div>` : ''}
          ${sames.map((it) => `<div class="same-row"><span>${esc(it.label)}</span><strong>${it.val(eA)}</strong></div>`).join('')}
        </div>` : ''}
      </div>` : ''}
      ${footerHTML()}
    </div>`;
  }

  /* ---------------- View 4: Search (Thumb-Zone Global Search + FAQ!) ---------------- */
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

  const renderSearchResults = () => {
    const q = state.search;
    $('#mSearchClear').hidden = !q.length;
    const body = $('#mSearchRes');
    if (!body) return;
    if (!q.trim()) {
      body.innerHTML = `
        <h2 class="grp-lbl" style="margin-top:0">${t('hotTitle')}</h2>
        <div class="hot-wrap">${HOT.map((h) => `<button type="button" class="hot-tag" data-hot="${h}">${h}</button>`).join('')}</div>
        <h2 class="grp-lbl">${t('faqTitle')}</h2>
        <div class="group-card">${FAQ.map((f, i) => `<div class="acc" style="margin-top:0;border-bottom:1px solid var(--line)" data-faq="${i}">
          <button type="button" class="acc-btn" data-toggle-faq="${i}"><span>${state.lang === 'zh' ? f.qZh : f.qEn}</span>${ICONS.down}</button>
          <div class="faq-ans" hidden>${state.lang === 'zh' ? f.aZh : f.aEn}</div>
        </div>`).join('')}</div>`;
      return;
    }
    const hits = matchGlobal(q);
    body.innerHTML = hits.length
      ? `<div class="group-card">${hits.map((e) => edRowHTML(e, true)).join('')}</div>`
      : `<div class="group-card" style="padding:28px 16px;text-align:center;color:var(--muted)">${t('noRes')}</div>`;
  };

  function renderSearch() {
    rootEl.innerHTML = `<div class="page${state.pending ? ' has-tray' : ''}">
      <header class="lt-head">
        <h1>${t('tabSearch')}</h1>
        <button type="button" class="round-btn" data-open-prefs aria-label="${t('prefsTitle')}">${ICONS.prefs}</button>
      </header>
      <div class="search-box">
        ${ICONS.search}
        <input id="mSearchIn" type="search" autocomplete="off" value="${esc(state.search)}" placeholder="${t('searchPh')}">
        <button type="button" id="mSearchClear" aria-label="Clear" ${state.search ? '' : 'hidden'}>${ICONS.clear}</button>
      </div>
      <div id="mSearchRes"></div>
      ${footerHTML()}
    </div>`;
    renderSearchResults();
  }

  /* ---------------- Detail View (App Store / Fluent Mobile Product Sheet) ---------------- */
  function renderDetail() {
    const ed = D.editions[state.detailId];
    if (!ed) { go('discover'); return; }
    const req = D.requirements[ed.os];
    const nowLeft = pct(TL_TODAY).toFixed(2);
    const endPct = pct(parseEnd(ed)).toFixed(1);
    const tlCls = ed.supportState === 'bad' ? 'bad' : ed.supportState === 'warn' ? 'warn' : ed.role === 'iot' ? 'iot' : 'ok';
    const yesCount = D.matrixRows.filter((r) => ed.caps[r.key]).length;

    rootEl.innerHTML = `<div class="page">
      <section class="det-banner" style="--c:${ed.color}">
        <button type="button" class="back-pill" data-back>${ICONS.back}<span>${t('back')}</span></button>
        <div class="det-hero-row">
          <span class="tile lg" style="--c:${ed.color}">${ROLE_ICONS[ed.role]}</span>
          <div><h1>${esc(ed.name)}</h1><span class="st ${ed.supportState}">${esc(pick(ed, 'supportLabel'))}</span></div>
        </div>
        <p class="det-desc">${esc(pick(ed, 'desc'))}</p>
        <div class="det-tl">
          <div class="det-tl-top"><span style="color:var(--muted)">2024 – 2034</span><strong style="color:var(--brand)">${t('tlNow')}</strong></div>
          <div class="tl-body" style="gap:0">
            <span class="tl-track"><span class="tl-fill ${tlCls}" style="width:${endPct}%"></span><span class="tl-tick-now" style="left:${nowLeft}%" aria-hidden="true"></span></span>
          </div>
          <p class="det-tl-note">${esc(pick(ed, 'supportNote'))}</p>
        </div>
      </section>

      <div class="det-ctas">
        <a class="btn btn-p" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
        <button type="button" class="btn btn-s" data-cmp-ed="${ed.id}">${t('cmpPick')}</button>
      </div>

      <div class="stat-strip">
        <div class="stat-cell"><span>${t('maxRam')}</span><strong>${ed.ram}</strong></div>
        <div class="stat-cell"><span>${t('sockets')}</span><strong>${fmtSockets(ed.sockets)}</strong></div>
        <div class="stat-cell"><span>${t('cores')}</span><strong>${ed.cores} ${t('coreU')}</strong></div>
        <div class="stat-cell"><span>${t('update')}</span><strong>${esc(pick(ed, 'update'))}</strong></div>
        <div class="stat-cell"><span>${t('channel')}</span><strong>${esc(pick(ed, 'channels'))}</strong></div>
      </div>

      <section class="group-card fit-card">
        <div class="fit-row"><strong>${t('fitYes')}</strong>${esc(pick(ed, 'fit'))}</div>
        <div class="fit-row"><strong>${t('fitNo')}</strong>${esc(pick(ed, 'excluded'))}</div>
      </section>

      <div class="group-card acc">
        <button type="button" class="acc-btn" data-toggle-acc><span>${t('featList')}（${yesCount}/${D.matrixRows.length}）</span>${ICONS.down}</button>
        <div class="acc-body" hidden>
          ${D.matrixRows.map((r) => `<div class="same-row"><span style="${ed.caps[r.key] ? '' : 'color:var(--muted)'}">${esc(state.lang === 'zh' ? r.zh : r.en)}</span><strong style="color:${ed.caps[r.key] ? 'var(--ok)' : 'var(--muted)'}">${ed.caps[r.key] ? '✓' : '—'}</strong></div>`).join('')}
        </div>
      </div>

      <div class="group-card acc">
        <button type="button" class="acc-btn" data-toggle-acc><span>${t('reqTitle')}</span>${ICONS.down}</button>
        <div class="acc-body" hidden>
          ${req.items.map((it) => `<div class="same-row"><span>${esc(state.lang === 'zh' ? it.kZh : it.kEn)}</span><strong>${esc(state.lang === 'zh' ? it.vZh : it.vEn)}</strong></div>`).join('')}
          <div style="padding:10px 15px"><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer" style="font-size:12.5px;font-weight:600">${t('hwSrc')} ↗</a></div>
        </div>
      </div>
      ${footerHTML()}
    </div>`;
  }

  /* ---------------- Sheets & Full-Screen Advisor ---------------- */
  const openSheet = (title, html) => {
    $('#mSheetTitle').textContent = title;
    $('#mSheetBody').innerHTML = html;
    $('#mSheet').hidden = false;
  };
  const closeSheet = () => { $('#mSheet').hidden = true; state.pickerSlot = null; };

  const openPickerSheet = (slot, osTab = D.editions[state.pair[slot]]?.os || '11') => {
    state.pickerSlot = slot;
    const curId = state.pair[slot];
    openSheet(`${t('pickTitle')} ${slot === 0 ? 'A' : 'B'}`, `
      <div class="os-seg" style="margin-bottom:12px">
        <button type="button" class="${osTab === '11' ? 'on' : ''}" data-pick-os="11">Windows 11</button>
        <button type="button" class="${osTab === '10' ? 'on' : ''}" data-pick-os="10">Windows 10</button>
      </div>
      <div class="group-card">
        ${listFor(osTab).map((e) => `<button type="button" class="pick-opt${e.id === curId ? ' on' : ''}" data-pick-id="${e.id}">
          <span class="tile sm" style="--c:${e.color}">${ROLE_ICONS[e.role]}</span>
          <span class="pick-opt-mid"><strong>${esc(pick(e, 'short'))}</strong><small>${esc(pick(e, 'supportShort'))} · ${e.ram}</small></span>
          ${e.id === curId ? '<span class="st ok">✓</span>' : ''}
        </button>`).join('')}
      </div>`);
  };

  const openSpecSheet = (key = state.specKey, osTab = D.editions[state.pair[0]]?.os || '11') => {
    state.specKey = key;
    const defs = [
      { key: 'support', label: t('support'), val: (e) => `<span class="st ${e.supportState}">${esc(pick(e, 'supportShort'))}</span>` },
      { key: 'ram', label: t('maxRam'), val: (e) => `<strong>${e.ram}</strong>` },
      { key: 'sockets', label: t('sockets'), val: (e) => `<strong>${fmtSockets(e.sockets)}</strong>` },
      ...D.matrixRows.map((r) => ({ key: r.key, label: state.lang === 'zh' ? r.zh : r.en, val: (e) => e.caps[r.key] ? `<span class="st ok">${t('yes')}</span>` : `<span style="color:var(--muted)">${t('no')}</span>` }))
    ];
    const cur = defs.find((d) => d.key === key) || defs[0];
    openSheet(t('pickSpecTitle'), `
      <div class="os-seg" style="margin-bottom:10px">
        <button type="button" class="${osTab === '11' ? 'on' : ''}" data-spec-os="11">Windows 11</button>
        <button type="button" class="${osTab === '10' ? 'on' : ''}" data-spec-os="10">Windows 10</button>
      </div>
      <div class="chip-rail" style="margin-left:-16px;margin-right:-16px;padding-left:16px;padding-right:16px">
        ${defs.map((d) => `<button type="button" class="chip${d.key === cur.key ? ' on' : ''}" data-spec-key="${d.key}" data-spec-cur-os="${osTab}">${esc(d.label.replace(/（.*?）|\(.*?\)/g, '').trim())}</button>`).join('')}
      </div>
      <div class="group-card">
        ${listFor(osTab).map((e) => `<div class="same-row"><span style="display:inline-flex;align-items:center;gap:8px"><i class="dot" style="--c:${e.color}"></i><strong>${esc(pick(e, 'short'))}</strong></span>${cur.val(e)}</div>`).join('')}
      </div>`);
    $('.sheet .chip.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  };

  const openPrefsSheet = () => {
    const th = state.themePref === 'system' ? t('themeSys') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    openSheet(t('prefsTitle'), `<div class="group-card">
      <button type="button" class="pref-row" data-cycle-theme><span>${th}</span><span>↻</span></button>
      <button type="button" class="pref-row" data-toggle-lang><span>${t('langLbl')}</span><span>${t('langVal')}</span></button>
      <button type="button" class="pref-row" data-open-notes><span>${t('notesLbl')}</span><span>›</span></button>
      <a class="pref-row" href="index.html?view=desktop${location.hash}"><span>${t('desktopLbl')}</span><span>↗</span></a>
      <a class="pref-row" href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer"><span>${t('msLbl')}</span><span>↗</span></a>
    </div>`);
  };

  const openNotesSheet = () => {
    openSheet(t('notesLbl'), state.lang === 'zh' ? `
      <p>非官方独立参考，与 Microsoft 无隶属关系。不展示虚构跑分、价格、评分或下载量。</p>
      <p><strong>核对日期：2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>：Home/Pro/工作站/专业教育至 2028-10-10；Enterprise/Education 至 2029-10-09；24H2 家庭/专业已于 2026-10-13 结束更新。</li>
        <li><strong>Win 11 LTSC 2024</strong>：Enterprise 至 2029-10-09；IoT Enterprise 至 2034-10-10（最高 6 TB 内存）。</li>
        <li><strong>Win 10 22H2</strong>：常规已于 2025-10-14 结束（消费级 ESU 至 2027-10-12，商业最多至 2028-10-10）。</li>
        <li><strong>Win 10 LTSC 2021</strong>：主流至 2027-01-12，付费 ESU 最多至 2030-01-08；IoT LTSC 2021 至 2032-01-13。</li>
      </ul>
      <p style="margin-top:12px"><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits ↗</a> · <a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft Lifecycle ↗</a></p>`
      : `<p>Unofficial independent reference, not affiliated with Microsoft. No fake benchmarks, prices, ratings, or downloads.</p>
      <p><strong>Verified: 2026-12-26</strong></p>
      <ul>
        <li><strong>Win 11 26H2</strong>: Home/Pro/WS/Pro Edu to 2028-10-10; Ent/Edu to 2029-10-09.</li>
        <li><strong>Win 11 LTSC 2024</strong>: Ent to 2029-10-09; IoT to 2034-10-10 (up to 6 TB RAM).</li>
        <li><strong>Win 10 22H2</strong>: Ended 2025-10-14 (consumer ESU to 2027-10-12; commercial to 2028-10-10).</li>
        <li><strong>Win 10 LTSC 2021</strong>: Mainstream to 2027-01-12; paid ESU to 2030-01-08; IoT to 2032-01-13.</li>
      </ul>`);
  };

  /* Stepped Advisor Modal */
  const pickAdvisorPair = () => {
    const { os = '11', use = 'daily', life = 'main' } = state.adv.answers;
    if (use === 'fixed' || life === 'fixed') return [`w${os}-ltsc`, `w${os}-iot`];
    if (use === 'ws' && os === '11') return ['w11-workstations', 'w11-pro'];
    if (use === 'edu') return [`w${os}-education`, `w${os}-proedu`];
    if (use === 'org') return [`w${os}-enterprise`, `w${os}-pro`];
    if (use === 'dev') return [`w${os}-pro`, `w${os}-enterprise`];
    return [`w${os}-home`, `w${os}-pro`];
  };
  const renderAdvisor = () => {
    $('#mAdvTitle').textContent = t('advTitle');
    const w = state.adv;
    const bars = `<div class="adv-bars">${[0, 1, 2, 3].map((i) => `<span class="${i <= (w.done ? 3 : w.step) ? 'on' : ''}"></span>`).join('')}</div>`;
    if (w.done) {
      const [a, b] = pickAdvisorPair();
      const e1 = D.editions[a], e2 = D.editions[b];
      $('#mAdvBody').innerHTML = `${bars}
        <h2 class="adv-q">${esc(e1.name)}</h2>
        <p class="adv-hint">${t('rec')} · ${esc(pick(e1, 'supportLabel'))}</p>
        <div class="group-card" style="margin-bottom:16px">
          ${[[e1, t('rec'), 'ok'], [e2, t('alt'), '']].map(([e, tag, cls]) => `<button type="button" class="pick-opt" data-adv-detail="${e.id}">
            <span class="tile" style="--c:${e.color}">${ROLE_ICONS[e.role]}</span>
            <span class="pick-opt-mid"><strong>${esc(e.name)}</strong><small>${cls ? `<span class="st ok">${tag}</span>` : tag} · ${esc(pick(e, 'desc'))}</small></span>
          </button>`).join('')}
        </div>
        <div class="adv-foot" style="flex-direction:column">
          <a class="btn btn-p btn-block" href="${e1.url}" target="_blank" rel="noopener noreferrer">${esc(pick(e1, 'cta'))}${ICONS.ext}</a>
          <button type="button" class="btn btn-s btn-block" data-adv-cmp="${a},${b}">${t('cmpTwo')}</button>
        </div>`;
      return;
    }
    const step = WIZ[w.step], cur = w.answers[step.key];
    $('#mAdvBody').innerHTML = `${bars}
      <h2 class="adv-q">${state.lang === 'zh' ? step.zh : step.en}</h2>
      <p class="adv-hint">${state.lang === 'zh' ? step.hintZh : step.hintEn}</p>
      <div class="adv-opts">${step.opts.map(([v, tz, te, sz, se]) => `<button type="button" class="adv-opt${cur === v ? ' on' : ''}" data-adv-opt="${step.key}:${v}"><strong>${state.lang === 'zh' ? tz : te}</strong><small>${state.lang === 'zh' ? sz : se}</small></button>`).join('')}</div>
      <div class="adv-foot">
        ${w.step > 0 ? `<button type="button" class="btn btn-s" data-adv-prev>${t('prev')}</button>` : ''}
        <button type="button" class="btn btn-p" data-adv-next ${cur ? '' : 'disabled'}>${w.step === 2 ? t('seeRes') : t('next')}</button>
      </div>`;
  };
  const openAdvisor = () => { state.adv.answers.os = state.os; renderAdvisor(); $('#mAdvisor').hidden = false; };
  const closeAdvisor = () => { $('#mAdvisor').hidden = true; };

  /* ---------------- Routing ---------------- */
  const hashOf = () => {
    if (state.view === 'discover') return '#/home';
    if (state.view === 'editions') return `#/store/${state.os}/${state.filter}`;
    if (state.view === 'compare') return `#/compare/${state.pair.join(',')}`;
    if (state.view === 'search') return '#/search';
    if (state.view === 'detail' && state.detailId) return `#/edition/${state.detailId}`;
    return '#/home';
  };
  const parseHash = (h = location.hash) => {
    if (!h.startsWith('#/')) return null;
    const p = h.slice(2).split('/');
    if (p[0] === 'home' || p[0] === 'wizard') return { view: 'discover', openAdv: p[0] === 'wizard' };
    if (p[0] === 'store') return { view: 'editions', os: p[1] === '10' ? '10' : '11', filter: CATS.includes(p[2]) ? p[2] : 'all' };
    if (p[0] === 'matrix') return { view: 'compare', os: p[1] === '10' ? '10' : '11', pair: p[1] === '10' ? ['w10-home', 'w10-pro'] : ['w11-home', 'w11-pro'] };
    if (p[0] === 'search') return { view: 'search' };
    if (p[0] === 'edition' && D.editions[p[1]]) return { view: 'detail', os: D.editions[p[1]].os, id: p[1] };
    if (p[0] === 'compare' && p[1]) {
      const ids = p[1].split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) return { view: 'compare', pair: [ids[0], ids[1]] };
    }
    return null;
  };
  const render = () => {
    syncChrome();
    ({ discover: renderDiscover, editions: renderEditions, compare: renderCompare, search: renderSearch, detail: renderDetail })[state.view]?.();
  };
  const go = (view, push = true) => {
    hideToast();
    state.view = view;
    rootEl.scrollTop = 0;
    render();
    if (push) {
      const target = hashOf();
      if (location.hash !== target) history.pushState(null, '', target);
    }
  };

  /* ---------------- Events ---------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) { closeSheet(); return; }
    if (e.target.closest('[data-open-prefs]')) { openPrefsSheet(); return; }
    if (e.target.closest('[data-open-notes]')) { openNotesSheet(); return; }
    if (e.target.closest('[data-open-adv]')) { openAdvisor(); return; }
    if (e.target.closest('#mAdvClose')) { closeAdvisor(); return; }
    if (e.target.closest('#mAdvReset')) { state.adv = { step: 0, answers: { os: state.os }, done: false }; renderAdvisor(); return; }
    if (e.target.closest('[data-cycle-theme]')) {
      const seq = ['system', 'light', 'dark'];
      state.themePref = seq[(seq.indexOf(state.themePref) + 1) % 3];
      save(); applyTheme(); openPrefsSheet(); return;
    }
    if (e.target.closest('[data-toggle-lang]')) { state.lang = state.lang === 'zh' ? 'en' : 'zh'; save(); closeSheet(); render(); return; }
    if (e.target.closest('[data-swap]')) { state.pair = [state.pair[1], state.pair[0]]; save(); renderCompare(); history.replaceState(null, '', hashOf()); return; }
    if (e.target.closest('[data-toggle-same]')) { state.sameOpen = !state.sameOpen; renderCompare(); return; }
    if (e.target.closest('[data-share-cmp]')) {
      const url = `${location.href.split('#')[0]}#/compare/${state.pair.join(',')}`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => notify(t('copied')), () => notify(t('copyFail')));
      else notify(t('copyFail'));
      return;
    }
    if (e.target.closest('[data-open-spec]')) { openSpecSheet(); return; }
    if (e.target.closest('#mTrayClear')) { state.pending = null; render(); return; }
    if (e.target.closest('#mTrayGo')) {
      const a = state.pending, other = a.startsWith('w11-') ? (a === 'w11-pro' ? 'w11-home' : 'w11-pro') : (a === 'w10-pro' ? 'w10-home' : 'w10-pro');
      state.pending = null; state.pair = [a, other]; save(); go('compare'); return;
    }
    if (e.target.closest('#mSearchClear')) { state.search = ''; const i = $('#mSearchIn'); if (i) { i.value = ''; i.focus(); } renderSearchResults(); return; }

    const tab = e.target.closest('[data-tab], [data-go-tab]');
    if (tab) { go(tab.dataset.tab || tab.dataset.goTab); return; }
    const osBtn = e.target.closest('[data-os]');
    if (osBtn) { state.os = osBtn.dataset.os; save(); render(); if (state.view === 'editions') history.replaceState(null, '', hashOf()); return; }
    const flt = e.target.closest('[data-filter]');
    if (flt) { state.filter = flt.dataset.filter; renderEditions(); $('.chip-rail .chip.on')?.scrollIntoView({ inline: 'center', block: 'nearest' }); history.replaceState(null, '', hashOf()); return; }

    const trayBtn = e.target.closest('[data-pick-tray]');
    if (trayBtn) {
      const id = trayBtn.dataset.pickTray;
      if (!state.pending) { state.pending = id; render(); }
      else if (state.pending === id) { state.pending = null; render(); }
      else { state.pair = [state.pending, id]; state.pending = null; save(); go('compare'); }
      return;
    }
    const picker = e.target.closest('[data-open-picker]');
    if (picker) { openPickerSheet(Number(picker.dataset.openPicker)); return; }
    const pickOs = e.target.closest('[data-pick-os]');
    if (pickOs) { openPickerSheet(state.pickerSlot ?? 0, pickOs.dataset.pickOs); return; }
    const pickId = e.target.closest('[data-pick-id]');
    if (pickId) {
      const slot = state.pickerSlot ?? 0;
      state.pair[slot] = pickId.dataset.pickId; state.sameOpen = false;
      save(); closeSheet(); renderCompare(); history.replaceState(null, '', hashOf()); return;
    }
    const specOs = e.target.closest('[data-spec-os]');
    if (specOs) { openSpecSheet(state.specKey, specOs.dataset.specOs); return; }
    const specKey = e.target.closest('[data-spec-key]');
    if (specKey) { openSpecSheet(specKey.dataset.specKey, specKey.dataset.specCurOs); return; }

    const pairBtn = e.target.closest('[data-pair], [data-adv-cmp]');
    if (pairBtn) {
      const ids = (pairBtn.dataset.pair || pairBtn.dataset.advCmp).split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) { state.pair = [ids[0], ids[1]]; state.sameOpen = false; save(); closeAdvisor(); go('compare'); }
      return;
    }
    const cmpEd = e.target.closest('[data-cmp-ed]');
    if (cmpEd) {
      const id = cmpEd.dataset.cmpEd;
      const other = id.startsWith('w11-') ? (id === 'w11-pro' ? 'w11-home' : 'w11-pro') : (id === 'w10-pro' ? 'w10-home' : 'w10-pro');
      state.pair = [id, other]; save(); go('compare'); openPickerSheet(1); return;
    }
    const det = e.target.closest('[data-detail], [data-adv-detail]');
    if (det) {
      closeAdvisor();
      if (state.view !== 'detail') state.prevView = state.view;
      state.detailId = det.dataset.detail || det.dataset.advDetail;
      go('detail'); return;
    }
    if (e.target.closest('[data-back]')) { go(state.prevView || 'discover'); return; }
    const hot = e.target.closest('[data-hot]');
    if (hot) { state.search = hot.dataset.hot; const i = $('#mSearchIn'); if (i) i.value = state.search; renderSearchResults(); return; }
    const faq = e.target.closest('[data-toggle-faq]');
    if (faq) {
      const wrap = faq.closest('.acc'), ans = wrap.querySelector('.faq-ans');
      const open = ans.hidden; ans.hidden = !open; wrap.classList.toggle('open', open); return;
    }
    const acc = e.target.closest('[data-toggle-acc]');
    if (acc) {
      const wrap = acc.closest('.acc'), body = wrap.querySelector('.acc-body');
      const open = body.hidden; body.hidden = !open; wrap.classList.toggle('open', open); return;
    }
    const advOpt = e.target.closest('[data-adv-opt]');
    if (advOpt) { const [k, v] = advOpt.dataset.advOpt.split(':'); state.adv.answers[k] = v; renderAdvisor(); return; }
    if (e.target.closest('[data-adv-next]')) { if (state.adv.step < 2) state.adv.step++; else state.adv.done = true; renderAdvisor(); return; }
    if (e.target.closest('[data-adv-prev]')) { if (state.adv.step > 0) state.adv.step--; renderAdvisor(); return; }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'mSearchIn') { state.search = e.target.value; renderSearchResults(); }
  });
  window.addEventListener('popstate', () => {
    const r = parseHash(); if (!r) return;
    if (r.os) state.os = r.os;
    if (r.filter) state.filter = r.filter;
    if (r.id) state.detailId = r.id;
    if (r.pair) state.pair = r.pair;
    go(r.view, false);
  });
  sysDark.addEventListener?.('change', () => { if (state.themePref === 'system') applyTheme(); });

  const init = parseHash();
  if (init) {
    if (init.os) state.os = init.os;
    if (init.filter) state.filter = init.filter;
    if (init.id) state.detailId = init.id;
    if (init.pair) state.pair = init.pair;
    go(init.view, false);
    if (init.openAdv) openAdvisor();
  } else go('discover', false);
})();
