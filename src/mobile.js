/* =====================================================================
   Windows Editions Guide — Dedicated Mobile App (mobile.html)
   Shares ONLY window.WE_DATA from src/data.js. Zero desktop table logic.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.WE_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICONS = {
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8 8"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.2A8.2 8.2 0 0 1 9.8 3.8 8.5 8.5 0 1 0 20.2 14.2Z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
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
      brand: '版本指南', tHome: '首页', tStore: '版本', tCompare: '对比', tWizard: '向导', tMore: '更多', cancel: '取消',
      hTitle: '买电脑、装系统，该选哪个？', hLead: '无虚构跑分，只留支持周期、真实差异与官方入口。',
      qpHome: '家庭日常', qpPro: '办公开发', qpLtsc: '专用设备',
      details: '查看详情', pairs: '常见对比', allEd: '全部版本 →', lifeTitle: '支持周期速览', lifeSrc: '微软生命周期 ↗',
      catAll: '全部', catCommon: '常见', catHome: '家庭', catPro: '专业', catEnt: '企业', catEdu: '教育', catLtsc: 'LTSC',
      grpPersonal: '个人与办公', grpOrg: '组织与教育', grpFixed: '长期固定通道',
      cmpTitle: '对比与参数', modePair: '双项对比', modeSpec: '按项查看',
      diffOnly: '仅看差异', copyLink: '复制链接', copied: '对比链接已复制', copyFail: '请直接复制地址栏链接',
      mGrpLife: '生命周期与授权', mGrpHw: '硬件支持上限', mGrpDaily: '日常与商店', mGrpWork: '办公、虚拟化与安全', mGrpEnt: '工作站、企业与固定通道',
      featList: '功能支持清单',
      support: '支持状态', channel: '授权渠道', update: '更新节奏', maxRam: '最大内存', sockets: 'CPU 插槽', cores: '逻辑核心',
      yes: '✓ 支持', no: '— 不支持', sameNote: '两版本当前无差异项',
      back: '返回', cmpWith: '与其他对比', hwSrc: '硬件上限来源（Microsoft Learn）', excl: '不包含', req: '最低要求',
      wizTitle: '3 步选型向导', restart: '重来', prev: '上一步', next: '下一步', seeRes: '查看推荐', rec: '推荐',
      searchPh: '搜索版本、功能或用途', hot: '热门搜索', noRes: '未找到匹配版本',
      themeSys: '外观：跟随系统', themeLight: '外观：浅色', themeDark: '外观：深色',
      langLbl: '切换为 English', desktopLbl: '切换到桌面版', notesLbl: '数据说明与范围', msLbl: '微软官网',
      footer: '非官方独立参考 · 核对日期 2026-12-26', sockU: '路', coreU: '核', units: '个版本'
    },
    en: {
      brand: 'Win Guide', tHome: 'Home', tStore: 'Editions', tCompare: 'Compare', tWizard: 'Advisor', tMore: 'More', cancel: 'Cancel',
      hTitle: 'Which Windows edition fits?', hLead: 'No fake benchmarks — lifecycles, real diffs & official links.',
      qpHome: 'Everyday', qpPro: 'Work & Dev', qpLtsc: 'Fixed',
      details: 'Details', pairs: 'Quick compare', allEd: 'All editions →', lifeTitle: 'Lifecycle overview', lifeSrc: 'Lifecycle ↗',
      catAll: 'All', catCommon: 'Common', catHome: 'Home', catPro: 'Pro', catEnt: 'Enterprise', catEdu: 'Education', catLtsc: 'LTSC',
      grpPersonal: 'Personal & Work', grpOrg: 'Org & Education', grpFixed: 'Long-Term Fixed',
      cmpTitle: 'Compare', modePair: 'Pair', modeSpec: 'By spec',
      diffOnly: 'Diffs only', copyLink: 'Copy link', copied: 'Link copied', copyFail: 'Copy URL from address bar',
      mGrpLife: 'Lifecycle & Licensing', mGrpHw: 'Hardware Limits', mGrpDaily: 'Everyday & Store', mGrpWork: 'Work, VMs & Security', mGrpEnt: 'Workstation, Ent & LTSC',
      featList: 'Feature support',
      support: 'Support', channel: 'Channel', update: 'Updates', maxRam: 'Max RAM', sockets: 'CPU sockets', cores: 'Logical cores',
      yes: '✓ Yes', no: '— No', sameNote: 'No differences found for this pair',
      back: 'Back', cmpWith: 'Compare', hwSrc: 'Source: Microsoft Learn', excl: 'Not included', req: 'Minimum specs',
      wizTitle: '3-step advisor', restart: 'Restart', prev: 'Back', next: 'Next', seeRes: 'See pick', rec: 'Top pick',
      searchPh: 'Search editions or features', hot: 'Popular', noRes: 'No matching editions',
      themeSys: 'Theme: System', themeLight: 'Theme: Light', themeDark: 'Theme: Dark',
      langLbl: '切换为中文', desktopLbl: 'Switch to desktop view', notesLbl: 'Data notes & scope', msLbl: 'Microsoft',
      footer: 'Unofficial reference · Verified 2026-12-26', sockU: 'sockets', coreU: 'logical', units: 'editions'
    }
  };

  const QUICK = {
    '11': {
      home: { id: 'w11-home', zh: ['个人电脑、影音与游戏直接选它', '含 Hello、Microsoft Store、WSL2', '不含 BitLocker 完整管理与 Hyper-V'], en: ['Default choice for personal & gaming PCs', 'Includes Hello, Store & WSL2', 'No full BitLocker or Hyper-V'] },
      pro: { id: 'w11-pro', zh: ['开发、远程办公与加密首选', '含 BitLocker、Hyper-V、RDP 主机、沙盒', '日常速度与 Home 基本一致'], en: ['Best for dev, remote work & VMs', 'Adds BitLocker, Hyper-V, RDP Host & Sandbox', 'Same daily speed as Home'] },
      ltsc: { id: 'w11-ltsc', zh: ['仅限医疗、工控、终端等专用设备', '无商店与功能更新，仅收安全修复', '普通家用不要当作「精简版」装'], en: ['For kiosks, medical & industrial devices', 'No Store or feature updates', 'Not for everyday desktop use'] }
    },
    '10': {
      home: { id: 'w10-home', zh: ['常规支持已于 2025-10-14 结束', '消费级 ESU 延至 2027-10-12', '新装设备建议迁往 Windows 11'], en: ['Standard support ended 2025-10-14', 'Consumer ESU runs to 2027-10-12', 'Move clean installs to Windows 11'] },
      pro: { id: 'w10-pro', zh: ['常规支持已于 2025-10-14 结束', '商业 ESU 最多至 2028-10-10', '含 BitLocker、Hyper-V 与 RDP 主机'], en: ['Standard support ended 2025-10-14', 'Commercial ESU up to 2028-10-10', 'Has BitLocker, Hyper-V & RDP Host'] },
      ltsc: { id: 'w10-ltsc', zh: ['主流支持 2027-01-12 结束', '付费 ESU 最多延至 2030-01-08', '需超长周期建议选 Win 11 IoT LTSC'], en: ['Mainstream ends 2027-01-12', 'Paid ESU runs up to 2030-01-08', 'Use Win 11 IoT LTSC for 2034 support'] }
    }
  };

  const STORE_KEY = 'we-guide-v4';
  const CATS = ['all', 'common', 'home', 'pro', 'enterprise', 'education', 'ltsc'];
  const HOT = ['BitLocker', 'Hyper-V', 'LTSC', 'ESU', 'RDP', 'ReFS', 'Sandbox'];
  const load = () => {
    const b = {
      lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
      themePref: 'system', os: '11', filter: 'all', qp: 'home', diffOnly: false,
      cmpMode: 'pair', pair: { '11': ['w11-home', 'w11-pro'], '10': ['w10-home', 'w10-pro'] }, specKey: 'support',
      wizard: { step: 0, answers: {}, done: false }
    };
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      if (s.lang === 'zh' || s.lang === 'en') b.lang = s.lang;
      if (['system', 'light', 'dark'].includes(s.themePref)) b.themePref = s.themePref;
      if (s.os === '11' || s.os === '10') b.os = s.os;
      if (typeof s.diffOnly === 'boolean') b.diffOnly = s.diffOnly;
      if (s.selected) ['11', '10'].forEach((os) => {
        if (Array.isArray(s.selected[os])) {
          const valid = s.selected[os].filter((id) => D.editions[id]?.os === os);
          if (valid.length >= 2) b.pair[os] = [valid[0], valid[1]];
        }
      });
    } catch {}
    return b;
  };
  const state = Object.assign(load(), { view: 'home', detailId: null, prevView: 'store' });
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang, themePref: state.themePref, os: state.os, diffOnly: state.diffOnly,
        selected: state.pair
      }));
    } catch {}
  };

  const t = (k) => I18N[state.lang][k] ?? k;
  const pick = (o, k) => state.lang === 'zh' ? o[k + 'Zh'] : o[k + 'En'];
  const fmtSockets = (n) => state.lang === 'zh' ? `${n} 路` : `${n} ${n === 1 ? 'socket' : 'sockets'}`;
  const listFor = (os = state.os) => D.order[os].map((id) => D.editions[id]);
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');

  const mainEl = $('#mMain');
  let toastTimer;
  const notify = (msg) => {
    const el = $('#mToast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
  };

  const applyTheme = () => {
    const dark = state.themePref === 'dark' || (state.themePref === 'system' && sysDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#14181e' : '#f5f7fb');
    $('#mThemeBtn').innerHTML = state.themePref === 'system' ? ICONS.auto : dark ? ICONS.moon : ICONS.sun;
  };
  const syncChrome = () => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    $('#mBrand').textContent = t('brand');
    $('#mSearchInput').placeholder = t('searchPh');
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('.m-os button').forEach((b) => { const on = b.dataset.os === state.os; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('.m-tabbar [data-nav]').forEach((b) => {
      const target = b.dataset.nav;
      const on = target === state.view || (target === 'store' && state.view === 'detail');
      b.classList.toggle('active', on);
    });
    applyTheme();
  };

  const statusHTML = (e, full = false) => {
    const lbl = esc(pick(e, full ? 'supportLabel' : 'supportShort'));
    const esu = e.os === '10' && e.cat !== 'ltsc' ? '<span class="esu-note">ESU</span>' : e.id === 'w10-ltsc' ? '<span class="esu-note">ESU→2030</span>' : '';
    return `<span class="st ${e.supportState}">${lbl}</span>${esu}`;
  };

  const footerHTML = () => `<footer class="m-footer">
    <span>${t('footer')}</span>
    <div class="m-footer-links">
      <button type="button" id="mNotesInline">${t('notesLbl')}</button>
      <a href="index.html?view=desktop${location.hash}">${t('desktopLbl')}</a>
      <a href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer">${t('msLbl')} ↗</a>
    </div>
  </footer>`;

  /* ---------------- Views ---------------- */
  function renderHome() {
    const q = QUICK[state.os][state.qp] || QUICK[state.os].home;
    const ed = D.editions[q.id];
    const lines = state.lang === 'zh' ? q.zh : q.en;
    mainEl.innerHTML = `<div class="m-page">
      <h1 class="h-title">${t('hTitle')}</h1>
      <p class="h-lead">${t('hLead')}</p>
      <div class="qp">
        <div class="qp-tabs" role="tablist">
          ${[['home', t('qpHome'), D.roleColors.home], ['pro', t('qpPro'), D.roleColors.pro], ['ltsc', t('qpLtsc'), D.roleColors.ltsc]].map(([k, l, c]) =>
            `<button type="button" role="tab" aria-selected="${state.qp === k}" class="${state.qp === k ? 'active' : ''}" data-qp="${k}" style="--ed:${c}">${l}</button>`
          ).join('')}
        </div>
        <div class="qp-body">
          <div class="qp-top">
            <div class="qp-name">
              <span class="role-tile" style="--ed:${ed.color}">${ROLE_ICONS[ed.role]}</span>
              <div><strong>${esc(ed.name)}</strong><small>${statusHTML(ed)}</small></div>
            </div>
          </div>
          <ul class="qp-list">${lines.map((x) => `<li>${x}</li>`).join('')}</ul>
          <div class="qp-actions">
            <button class="btn btn-s" type="button" data-detail="${ed.id}">${t('details')}</button>
            <a class="btn btn-p" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
          </div>
        </div>
      </div>

      <div class="h-row-head"><h2>${t('pairs')}</h2><button type="button" data-nav="store">${t('allEd')}</button></div>
      <div class="pair-row">
        <button class="pair-btn" type="button" data-pair="w${state.os}-home,w${state.os}-pro">Home · Pro</button>
        <button class="pair-btn" type="button" data-pair="w${state.os}-enterprise,w${state.os}-ltsc">Ent · LTSC</button>
        <button class="pair-btn" type="button" data-pair="w${state.os}-ltsc,w${state.os}-iot">LTSC · IoT</button>
      </div>

      <div class="h-row-head"><h2>${t('lifeTitle')}</h2><a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">${t('lifeSrc')}</a></div>
      <section class="life-card">
        <div class="life-head"><h3>Windows 11</h3><span class="st ok">${state.lang === 'zh' ? '主流支持中' : 'Supported'}</span></div>
        <dl class="life-list">
          <div><dt>Home · Pro · Workstations · Pro Edu</dt><dd>2028-10-10</dd></div>
          <div><dt>Enterprise · Education · LTSC 2024</dt><dd>2029-10-09</dd></div>
          <div><dt>IoT Enterprise LTSC 2024</dt><dd>2034-10-10</dd></div>
        </dl>
        <div class="life-actions"><button class="btn btn-p" type="button" data-go-os-store="11">Win 11 ${t('tStore')}</button><a class="btn btn-g" href="${D.meta.links.w11Download}" target="_blank" rel="noopener noreferrer">${state.lang === 'zh' ? '官方下载' : 'Download'}${ICONS.ext}</a></div>
      </section>
      <section class="life-card">
        <div class="life-head"><h3>Windows 10</h3><span class="st bad">${state.lang === 'zh' ? '常规已结束' : 'EOS reached'}</span></div>
        <dl class="life-list">
          <div><dt>Home · Pro · Enterprise · Education</dt><dd class="bad">2025-10-14</dd></div>
          <div><dt>Enterprise LTSC 2021 (ESU → 2030)</dt><dd class="warn">2027-01-12</dd></div>
          <div><dt>IoT Enterprise LTSC 2021</dt><dd>2032-01-13</dd></div>
        </dl>
        <div class="life-actions"><button class="btn btn-s" type="button" data-go-os-store="10">Win 10 ${t('tStore')}</button><a class="btn btn-g" href="${D.meta.links.esu}" target="_blank" rel="noopener noreferrer">ESU${ICONS.ext}</a></div>
      </section>
      ${footerHTML()}
    </div>`;
  }

  const catLbl = (c) => ({ all: t('catAll'), common: t('catCommon'), home: t('catHome'), pro: t('catPro'), enterprise: t('catEnt'), education: t('catEdu'), ltsc: t('catLtsc') })[c] || c;
  const edRowHTML = (e) => `<button class="ed-row" type="button" data-detail="${e.id}">
    <span class="role-tile" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span>
    <span class="ed-row-mid">
      <strong>${esc(e.name)}</strong>
      <p>${esc(pick(e, 'desc'))}</p>
      <span class="ed-row-meta">${statusHTML(e)}<span>${e.ram}</span><span>${esc(pick(e, 'channels'))}</span></span>
    </span>
    <span class="ed-chev">${ICONS.chev}</span>
  </button>`;

  function renderStore() {
    const all = listFor();
    const list = state.filter === 'all' ? all : state.filter === 'common' ? all.filter((e) => e.common) : all.filter((e) => e.cat === state.filter);
    const body = state.filter === 'all'
      ? [
          [t('grpPersonal'), all.filter((e) => ['home', 'pro', 'workstations'].includes(e.role))],
          [t('grpOrg'), all.filter((e) => ['enterprise', 'education', 'proedu'].includes(e.role))],
          [t('grpFixed'), all.filter((e) => ['ltsc', 'iot'].includes(e.role))]
        ].map(([h, items]) => `<h2 class="grp-lbl">${h}</h2><div class="ed-list">${items.map(edRowHTML).join('')}</div>`).join('')
      : `<div class="ed-list">${list.map(edRowHTML).join('')}</div>`;
    mainEl.innerHTML = `<div class="m-page">
      <div class="p-head"><h1>Windows ${state.os} ${t('tStore')}</h1><span>${list.length} ${t('units')}</span></div>
      <div class="chip-rail">${CATS.map((c) => `<button type="button" class="chip${state.filter === c ? ' active' : ''}" data-filter="${c}">${catLbl(c)}</button>`).join('')}</div>
      ${body}
      ${footerHTML()}
    </div>`;
  }

  /* Native Mobile Spec Definitions (used by BOTH Dual-Compare & By-Spec!) */
  const specGroups = () => [
    { title: t('mGrpLife'), items: [
      { key: 'support', label: t('support'), val: (e) => statusHTML(e), keyFn: (e) => pick(e, 'supportShort') + e.os },
      { key: 'channel', label: t('channel'), val: (e) => esc(pick(e, 'channels')), keyFn: (e) => pick(e, 'channels') },
      { key: 'update', label: t('update'), val: (e) => esc(pick(e, 'update')), keyFn: (e) => pick(e, 'update') }
    ]},
    { title: t('mGrpHw'), items: [
      { key: 'ram', label: t('maxRam'), val: (e) => `<strong>${e.ram}</strong>`, keyFn: (e) => e.ram },
      { key: 'sockets', label: t('sockets'), val: (e) => fmtSockets(e.sockets), keyFn: (e) => e.sockets },
      { key: 'cores', label: t('cores'), val: (e) => `${e.cores} ${t('coreU')}`, keyFn: (e) => e.cores }
    ]},
    ...[['daily', t('mGrpDaily')], ['work', t('mGrpWork')], ['ent', t('mGrpEnt')]].map(([g, title]) => ({
      title,
      items: D.matrixRows
        .filter((r) => g === 'daily' ? r.group === 'daily' : g === 'work' ? ['security', 'pro'].includes(r.group) : ['workstation', 'enterprise', 'lifecycle'].includes(r.group))
        .map((r) => ({
          key: r.key, label: state.lang === 'zh' ? r.zh : r.en,
          val: (e) => e.caps[r.key] ? `<span class="v-yes">${t('yes')}</span>` : `<span class="v-no">${t('no')}</span>`,
          keyFn: (e) => Boolean(e.caps[r.key])
        }))
    }))
  ];

  function renderMatrix() {
    const eds = listFor();
    const groups = specGroups();
    if (state.cmpMode === 'spec') {
      const allSpecs = groups.flatMap((g) => g.items);
      const cur = allSpecs.find((s) => s.key === state.specKey) || allSpecs[0];
      mainEl.innerHTML = `<div class="m-page">
        <div class="cmp-head">
          <h1>${t('cmpTitle')}</h1>
          <div class="seg"><button type="button" data-cmode="pair">${t('modePair')}</button><button type="button" class="active" data-cmode="spec">${t('modeSpec')}</button></div>
        </div>
        <div class="spec-chips">${allSpecs.map((s) => `<button type="button" class="chip${s.key === cur.key ? ' active' : ''}" data-spec="${s.key}">${esc(s.label.replace(/（.*?）|\(.*?\)/g, '').trim())}</button>`).join('')}</div>
        <h2 class="grp-lbl" style="margin-top:4px">${esc(cur.label)}</h2>
        <div class="spec-rank">${eds.map((e) => `<button type="button" class="rank-row" data-detail="${e.id}"><span class="rank-left"><i class="ed-dot" style="--dot:${e.color}"></i>${esc(pick(e, 'short'))}</span><span class="rank-right">${cur.val(e)}</span></button>`).join('')}</div>
        ${footerHTML()}
      </div>`;
      $('.spec-chips .chip.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
      return;
    }

    const [idA, idB] = state.pair[state.os];
    const eA = D.editions[idA] || eds[0];
    const eB = D.editions[idB] || eds[1];
    state.pair[state.os] = [eA.id, eB.id];
    const diffCount = groups.flatMap((g) => g.items).filter((it) => it.keyFn(eA) !== it.keyFn(eB)).length;
    const optsHTML = (selId) => eds.map((e) => `<option value="${e.id}"${e.id === selId ? ' selected' : ''}>${esc(pick(e, 'short'))}</option>`).join('');

    const bodyHTML = groups.map((g) => {
      const items = state.diffOnly ? g.items.filter((it) => it.keyFn(eA) !== it.keyFn(eB)) : g.items;
      if (!items.length) return '';
      return `<section class="spec-grp"><h2 class="spec-grp-h">${g.title}</h2><div class="spec-list">${items.map((it) => {
        const diff = it.keyFn(eA) !== it.keyFn(eB);
        return `<div class="spec-item${diff ? ' diff' : ' same'}"><div class="spec-lbl">${esc(it.label)}</div><div class="spec-vals"><div>${it.val(eA)}</div><div>${it.val(eB)}</div></div></div>`;
      }).join('')}</div></section>`;
    }).join('');

    mainEl.innerHTML = `<div class="m-page" style="padding-top:12px">
      <div class="cmp-head">
        <h1>${t('cmpTitle')}</h1>
        <div class="seg"><button type="button" class="active" data-cmode="pair">${t('modePair')}</button><button type="button" data-cmode="spec">${t('modeSpec')}</button></div>
      </div>
      <div class="twin-bar">
        <label class="pick-wrap"><i class="ed-dot" style="--dot:${eA.color}"></i><select data-pick="0" aria-label="Edition A">${optsHTML(eA.id)}</select><span class="pick-caret">${ICONS.down}</span></label>
        <span class="twin-vs">VS</span>
        <label class="pick-wrap"><i class="ed-dot" style="--dot:${eB.color}"></i><select data-pick="1" aria-label="Edition B">${optsHTML(eB.id)}</select><span class="pick-caret">${ICONS.down}</span></label>
      </div>
      <div class="cmp-tools">
        <div class="cmp-mini-presets">
          <button type="button" class="mini-p" data-pair="w${state.os}-home,w${state.os}-pro">Home·Pro</button>
          <button type="button" class="mini-p" data-pair="w${state.os}-enterprise,w${state.os}-ltsc">Ent·LTSC</button>
          <button type="button" class="mini-p" data-pair="w${state.os}-ltsc,w${state.os}-iot">LTSC·IoT</button>
        </div>
        <button type="button" class="cmp-diff-btn${state.diffOnly ? ' on' : ''}" data-diff-btn>${t('diffOnly')} (${diffCount})</button>
      </div>
      <div class="cmp-share"><span>${eA.id === eB.id ? '' : `${diffCount} ${state.lang === 'zh' ? '项差异' : 'diffs'}`}</span><button type="button" id="mCopyCmp">${t('copyLink')}</button></div>
      ${bodyHTML || `<div class="cmp-empty">${t('sameNote')}</div>`}
      ${footerHTML()}
    </div>`;
  }

  function renderDetail() {
    const ed = D.editions[state.detailId];
    if (!ed) { go('store'); return; }
    const req = D.requirements[ed.os];
    mainEl.innerHTML = `<div class="m-page">
      <button class="back-row" type="button" data-back>${ICONS.back}<span>${t('back')}</span></button>
      <div class="det-top">
        <span class="role-tile" style="--ed:${ed.color}">${ROLE_ICONS[ed.role]}</span>
        <div><h1>${esc(ed.name)}</h1><div>${statusHTML(ed, true)}</div></div>
      </div>
      <p class="det-desc">${esc(pick(ed, 'desc'))}</p>
      <div class="det-btns">
        <a class="btn btn-p" href="${ed.url}" target="_blank" rel="noopener noreferrer">${esc(pick(ed, 'cta'))}${ICONS.ext}</a>
        <button class="btn btn-s" type="button" data-cmp-ed="${ed.id}">${t('cmpWith')}</button>
      </div>
      <div class="hw-grid">
        <div class="hw-cell"><span>${t('maxRam')}</span><strong>${ed.ram}</strong></div>
        <div class="hw-cell"><span>${t('sockets')}</span><strong>${fmtSockets(ed.sockets)}</strong></div>
        <div class="hw-cell"><span>${t('cores')}</span><strong>${ed.cores} ${t('coreU')}</strong></div>
        <div class="hw-cell"><span>${t('channel')}</span><strong>${esc(pick(ed, 'channels'))}</strong></div>
      </div>
      <a class="det-src" href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">${t('hwSrc')}${ICONS.ext}</a>
      <h2 class="grp-lbl">${t('featList')}</h2>
      <div class="kv-list">${D.matrixRows.map((r) => {
        const on = Boolean(ed.caps[r.key]);
        return `<div class="kv-row${on ? '' : ' off'}"><span>${esc(state.lang === 'zh' ? r.zh : r.en)}</span><span class="${on ? 'v-yes' : 'v-no'}">${on ? '✓' : '—'}</span></div>`;
      }).join('')}</div>
      <h2 class="grp-lbl">${t('excl')}</h2>
      <div class="life-card" style="font-size:13.5px;color:var(--text-2)">${esc(pick(ed, 'excluded'))}</div>
      <h2 class="grp-lbl">${t('req')}</h2>
      <div class="kv-list">${req.items.map((it) => `<div class="kv-row"><span>${esc(state.lang === 'zh' ? it.kZh : it.kEn)}</span><strong>${esc(state.lang === 'zh' ? it.vZh : it.vEn)}</strong></div>`).join('')}</div>
      ${footerHTML()}
    </div>`;
  }

  const WIZ = [
    { key: 'use', zh: '主要用途？', en: 'Main use?', opts: [
      ['daily', '日常与游戏', 'Daily & gaming', '个人电脑、影音、游戏', 'Personal, media & games'],
      ['dev', '开发与办公', 'Work & dev', '虚拟化、加密、远程桌面', 'VMs, BitLocker & RDP'],
      ['ws', '多路工作站', 'Workstation', '4 路 CPU / 6 TB / ReFS', '4-socket / 6 TB / ReFS'],
      ['org', '企业部署', 'Enterprise', '集中策略与合规审计', 'Fleet security & compliance'],
      ['edu', '学校机构', 'Education', '教学配置与批量授权', 'Academic & lab fleets'],
      ['fixed', '专用固定设备', 'Fixed device', '医疗、工控、自助终端', 'Kiosks, medical, industrial']
    ]},
    { key: 'mgmt', zh: '谁来管理设备？', en: 'Who manages it?', opts: [
      ['me', '我自己', 'Just me', '不加域的个人设备', 'Personal unmanaged'],
      ['team', '小团队 / IT', 'Small IT / Org', '域、Intune 或批量部署', 'Domain, Intune, volume'],
      ['lock', '固定锁定', 'Locked device', '无人值守嵌入式终端', 'Embedded / kiosk']
    ]},
    { key: 'upd', zh: '更新偏好？', en: 'Update preference?', opts: [
      ['feat', '正常接收新功能', 'Feature updates', '主流通道', 'Annual updates'],
      ['fix', '尽量不变', 'Fixed features', '仅安全修复，无商店', 'Security patches only']
    ]}
  ];
  function pickWiz() {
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
    const bar = [0, 1, 2, 3].map((i) => `<span class="${i <= (w.done ? 3 : w.step) ? 'on' : ''}"></span>`).join('');
    if (w.done) {
      const [id1, id2] = pickWiz();
      const [e1, e2] = [D.editions[id1], D.editions[id2]];
      mainEl.innerHTML = `<div class="m-page">
        <div class="p-head"><h1>${t('wizTitle')}</h1><button class="btn btn-g" type="button" data-wreset>${t('restart')}</button></div>
        <div class="w-bar">${bar}</div>
        <div class="ed-list">
          ${[[e1, t('rec'), 'ok'], [e2, state.lang === 'zh' ? '备选' : 'Alt', 'alt']].map(([e, tag, cls]) => `<button class="ed-row" type="button" data-detail="${e.id}"><span class="role-tile" style="--ed:${e.color}">${ROLE_ICONS[e.role]}</span><span class="ed-row-mid"><strong>${esc(e.name)} · <span class="st ${cls}">${tag}</span></strong><p>${esc(pick(e, 'desc'))}</p><span class="ed-row-meta">${statusHTML(e)}<span>${e.ram}</span></span></span><span class="ed-chev">${ICONS.chev}</span></button>`).join('')}
        </div>
        <div style="margin-top:12px"><button class="btn btn-p" style="width:100%" type="button" data-pair="${e1.id},${e2.id}">${t('modePair')}</button></div>
        ${footerHTML()}
      </div>`;
      return;
    }
    const step = WIZ[w.step], cur = w.answers[step.key];
    mainEl.innerHTML = `<div class="m-page">
      <div class="p-head"><h1>${t('wizTitle')} · Win ${state.os}</h1><button class="btn btn-g" type="button" data-wreset>${t('restart')}</button></div>
      <div class="w-bar">${bar}</div>
      <h2 class="w-q">${state.lang === 'zh' ? step.zh : step.en}</h2>
      <div class="w-list">${step.opts.map(([v, tz, te, sz, se]) => `<button type="button" class="w-opt${cur === v ? ' on' : ''}" data-wopt="${step.key}:${v}"><strong>${state.lang === 'zh' ? tz : te}</strong><small>${state.lang === 'zh' ? sz : se}</small></button>`).join('')}</div>
      <div class="w-nav">
        <button type="button" class="btn btn-s" data-wprev ${w.step === 0 ? 'disabled' : ''}>${t('prev')}</button>
        <button type="button" class="btn btn-p" data-wnext ${cur ? '' : 'disabled'}>${w.step === 2 ? t('seeRes') : t('next')}</button>
      </div>
    </div>`;
  }

  /* ---------------- Search & Sheet ---------------- */
  const matchEd = (raw) => {
    const norm = (s) => s.toLowerCase().replace(/[\s\-_()/]+/g, '');
    const toks = raw.trim().toLowerCase().split(/[\s,/]+/).filter(Boolean);
    if (!toks.length) return [];
    return listFor().filter((e) => {
      const hay = [e.os === '11' ? 'win11 windows11' : 'win10 windows10', e.name, e.role, e.ram, e.shortZh, e.shortEn, e.descZh, e.descEn, ...e.chipsZh, ...e.chipsEn, ...D.matrixRows.filter((r) => e.caps[r.key]).map((r) => `${r.zh} ${r.en}`)].join(' ');
      return toks.every((tok) => hay.toLowerCase().includes(tok) || norm(hay).includes(norm(tok)));
    });
  };
  const renderSearchBody = (raw) => {
    $('#mSearchClear').hidden = !raw.length;
    if (!raw.trim()) {
      $('#mSearchBody').innerHTML = `<div class="grp-lbl" style="margin-top:0">${t('hot')} · Windows ${state.os}</div><div class="m-hot-chips">${HOT.map((h) => `<button type="button" class="chip" data-hot="${h}">${h}</button>`).join('')}</div>`;
      return;
    }
    const hits = matchEd(raw);
    $('#mSearchBody').innerHTML = hits.length
      ? `<div class="ed-list">${hits.map(edRowHTML).join('')}</div>`
      : `<div class="cmp-empty">${t('noRes')}</div>`;
  };
  const openSearch = () => { $('#mSearchOverlay').hidden = false; $('#mSearchInput').value = ''; renderSearchBody(''); $('#mSearchInput').focus(); };
  const closeSearch = () => { $('#mSearchOverlay').hidden = true; };

  const openMoreSheet = () => {
    $('#mSheetTitle').textContent = t('tMore');
    const th = state.themePref === 'system' ? t('themeSys') : state.themePref === 'light' ? t('themeLight') : t('themeDark');
    $('#mSheetBody').innerHTML = `
      <button type="button" class="sheet-row" id="mToggleTheme"><span>${th}</span><span>↻</span></button>
      <button type="button" class="sheet-row" id="mToggleLang"><span>${t('langLbl')}</span><span>⇄</span></button>
      <button type="button" class="sheet-row" id="mOpenNotes"><span>${t('notesLbl')}</span><span>›</span></button>
      <a class="sheet-row" href="index.html?view=desktop${location.hash}"><span>${t('desktopLbl')}</span><span>↗</span></a>
      <a class="sheet-row" href="${D.meta.links.msWindows}" target="_blank" rel="noopener noreferrer"><span>${t('msLbl')}</span><span>↗</span></a>`;
    $('#mSheet').hidden = false;
  };
  const openNotesSheet = () => {
    $('#mSheetTitle').textContent = t('notesLbl');
    $('#mSheetBody').innerHTML = state.lang === 'zh' ? `
      <p>非官方独立参考，与 Microsoft 无隶属关系。不展示虚构跑分、价格或评分。</p>
      <h3>核对日期：2026-12-26</h3>
      <ul>
        <li><strong>Win 11 26H2</strong>：Home/Pro/工作站/专业教育至 2028-10-10；Enterprise/Education 至 2029-10-09；24H2 家庭/专业已于 2026-10-13 结束更新。</li>
        <li><strong>Win 11 LTSC 2024</strong>：Enterprise 至 2029-10-09；IoT Enterprise 至 2034-10-10（最高 6 TB 内存）。</li>
        <li><strong>Win 10 22H2</strong>：常规已于 2025-10-14 结束（消费者 ESU 至 2027-10-12，商业最多至 2028-10-10）。</li>
        <li><strong>Win 10 LTSC 2021</strong>：主流至 2027-01-12，付费 ESU 最多至 2030-01-08；IoT LTSC 2021 至 2032-01-13。</li>
      </ul>
      <p style="margin-top:8px"><a href="${D.meta.links.memoryLimits}" target="_blank" rel="noopener noreferrer">Memory Limits ↗</a> · <a href="${D.meta.links.lifecycle}" target="_blank" rel="noopener noreferrer">Microsoft Lifecycle ↗</a></p>`
      : `<p>Unofficial independent reference, not affiliated with Microsoft. No fake scores, prices or ratings.</p>
      <h3>Verified 2026-12-26</h3>
      <ul>
        <li><strong>Win 11 26H2</strong>: Home/Pro/WS/Pro Edu to 2028-10-10; Ent/Edu to 2029-10-09.</li>
        <li><strong>Win 11 LTSC 2024</strong>: Ent to 2029-10-09; IoT to 2034-10-10 (up to 6 TB RAM).</li>
        <li><strong>Win 10 22H2</strong>: Ended 2025-10-14 (consumer ESU to 2027-10-12; commercial up to 2028-10-10).</li>
        <li><strong>Win 10 LTSC 2021</strong>: Mainstream to 2027-01-12; paid ESU to 2030-01-08; IoT to 2032-01-13.</li>
      </ul>`;
    $('#mSheet').hidden = false;
  };
  const closeSheet = () => { $('#mSheet').hidden = true; };

  /* ---------------- Routing ---------------- */
  const hashOf = () => {
    if (state.view === 'home') return '#/home';
    if (state.view === 'store') return `#/store/${state.os}/${state.filter}`;
    if (state.view === 'matrix') return state.cmpMode === 'pair' ? `#/compare/${state.pair[state.os].join(',')}` : `#/matrix/${state.os}`;
    if (state.view === 'wizard') return `#/wizard/${state.os}`;
    if (state.view === 'detail' && state.detailId) return `#/edition/${state.detailId}`;
    return '#/home';
  };
  const parseHash = (h = location.hash) => {
    if (!h.startsWith('#/')) return null;
    const p = h.slice(2).split('/');
    if (p[0] === 'home') return { view: 'home' };
    if (p[0] === 'store') return { view: 'store', os: p[1] === '10' ? '10' : '11', filter: CATS.includes(p[2]) ? p[2] : 'all' };
    if (p[0] === 'matrix') return { view: 'matrix', os: p[1] === '10' ? '10' : '11' };
    if (p[0] === 'wizard') return { view: 'wizard', os: p[1] === '10' ? '10' : '11' };
    if (p[0] === 'edition' && D.editions[p[1]]) return { view: 'detail', os: D.editions[p[1]].os, id: p[1] };
    if (p[0] === 'compare' && p[1]) {
      const ids = p[1].split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) return { view: 'matrix', os: D.editions[ids[0]].os, pair: [ids[0], ids[1]] };
    }
    return null;
  };
  const render = () => {
    syncChrome();
    ({ home: renderHome, store: renderStore, matrix: renderMatrix, detail: renderDetail, wizard: renderWizard })[state.view]?.();
  };
  const go = (view, push = true) => {
    state.view = view;
    mainEl.scrollTop = 0;
    render();
    if (push) {
      const target = hashOf();
      if (location.hash !== target) history.pushState(null, '', target);
    }
  };

  /* ---------------- Events ---------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) { closeSheet(); return; }
    if (e.target.closest('#mMoreBtn')) { openMoreSheet(); return; }
    if (e.target.closest('#mOpenNotes') || e.target.closest('#mNotesInline')) { openNotesSheet(); return; }
    if (e.target.closest('#mSearchBtn')) { openSearch(); return; }
    if (e.target.closest('#mSearchCancel')) { closeSearch(); return; }
    if (e.target.closest('#mSearchClear')) { $('#mSearchInput').value = ''; renderSearchBody(''); $('#mSearchInput').focus(); return; }
    if (e.target.closest('#mThemeBtn') || e.target.closest('#mToggleTheme')) {
      const seq = ['system', 'light', 'dark'];
      state.themePref = seq[(seq.indexOf(state.themePref) + 1) % 3];
      save(); applyTheme(); if (!$('#mSheet').hidden) openMoreSheet(); return;
    }
    if (e.target.closest('#mToggleLang')) { state.lang = state.lang === 'zh' ? 'en' : 'zh'; save(); closeSheet(); render(); return; }
    if (e.target.closest('#mCopyCmp')) {
      const url = `${location.href.split('#')[0]}#/compare/${state.pair[state.os].join(',')}`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => notify(t('copied')), () => notify(t('copyFail')));
      else notify(t('copyFail'));
      return;
    }
    const osBtn = e.target.closest('[data-os]');
    if (osBtn) { state.os = osBtn.dataset.os; save(); if (state.view === 'detail') go('store'); else { render(); history.replaceState(null, '', hashOf()); } return; }
    const goOsStore = e.target.closest('[data-go-os-store]');
    if (goOsStore) { state.os = goOsStore.dataset.goOsStore; save(); go('store'); return; }
    const nav = e.target.closest('[data-nav]');
    if (nav) { closeSearch(); closeSheet(); go(nav.dataset.nav); return; }
    const qp = e.target.closest('[data-qp]');
    if (qp) { state.qp = qp.dataset.qp; renderHome(); return; }
    const flt = e.target.closest('[data-filter]');
    if (flt) { state.filter = flt.dataset.filter; renderStore(); $('.chip-rail .chip.active')?.scrollIntoView({ inline: 'center', block: 'nearest' }); history.replaceState(null, '', hashOf()); return; }
    const cmode = e.target.closest('[data-cmode]');
    if (cmode) { state.cmpMode = cmode.dataset.cmode; renderMatrix(); history.replaceState(null, '', hashOf()); return; }
    const sp = e.target.closest('[data-spec]');
    if (sp) { state.specKey = sp.dataset.spec; renderMatrix(); return; }
    if (e.target.closest('[data-diff-btn]')) { state.diffOnly = !state.diffOnly; save(); renderMatrix(); return; }
    const pair = e.target.closest('[data-pair]');
    if (pair) {
      const ids = pair.dataset.pair.split(',').filter((id) => D.editions[id]);
      if (ids.length >= 2) { state.os = D.editions[ids[0]].os; state.pair[state.os] = [ids[0], ids[1]]; state.cmpMode = 'pair'; save(); go('matrix'); }
      return;
    }
    const cmpEd = e.target.closest('[data-cmp-ed]');
    if (cmpEd) {
      const id = cmpEd.dataset.cmpEd, os = D.editions[id].os;
      const other = os === '11' ? (id === 'w11-pro' ? 'w11-home' : 'w11-pro') : (id === 'w10-pro' ? 'w10-home' : 'w10-pro');
      state.os = os; state.pair[os] = [id, other]; state.cmpMode = 'pair'; save(); go('matrix'); return;
    }
    const det = e.target.closest('[data-detail]');
    if (det) {
      if (state.view !== 'detail') state.prevView = state.view;
      state.detailId = det.dataset.detail; state.os = D.editions[state.detailId].os;
      closeSearch(); go('detail'); return;
    }
    if (e.target.closest('[data-back]')) { go(state.prevView || 'store'); return; }
    const hot = e.target.closest('[data-hot]');
    if (hot) { $('#mSearchInput').value = hot.dataset.hot; renderSearchBody(hot.dataset.hot); return; }
    const wopt = e.target.closest('[data-wopt]');
    if (wopt) { const [k, v] = wopt.dataset.wopt.split(':'); state.wizard.answers[k] = v; renderWizard(); return; }
    if (e.target.closest('[data-wnext]')) { if (state.wizard.step < 2) state.wizard.step++; else state.wizard.done = true; renderWizard(); return; }
    if (e.target.closest('[data-wprev]')) { if (state.wizard.step > 0) state.wizard.step--; renderWizard(); return; }
    if (e.target.closest('[data-wreset]')) { state.wizard = { step: 0, answers: {}, done: false }; renderWizard(); return; }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-pick]')) {
      const idx = Number(e.target.dataset.pick);
      state.pair[state.os][idx] = e.target.value;
      save(); renderMatrix(); history.replaceState(null, '', hashOf());
    }
  });
  $('#mSearchInput').addEventListener('input', (e) => renderSearchBody(e.target.value));
  window.addEventListener('popstate', () => {
    const r = parseHash(); if (!r) return;
    if (r.os) state.os = r.os;
    if (r.filter) state.filter = r.filter;
    if (r.id) state.detailId = r.id;
    if (r.pair) { state.pair[r.os] = r.pair; state.cmpMode = 'pair'; }
    go(r.view, false);
  });
  sysDark.addEventListener?.('change', () => { if (state.themePref === 'system') applyTheme(); });

  const init = parseHash();
  if (init) {
    if (init.os) state.os = init.os;
    if (init.filter) state.filter = init.filter;
    if (init.id) state.detailId = init.id;
    if (init.pair) { state.pair[init.os] = init.pair; state.cmpMode = 'pair'; }
    go(init.view, false);
  } else go('home', false);
})();
