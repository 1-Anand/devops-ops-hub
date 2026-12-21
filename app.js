(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const cardsGrid = $('cards-grid');
  const emptyState = $('empty-state');
  const searchInput = $('search-input');
  const sumTotal = $('sum-total');
  const sumOk = $('sum-ok');
  const sumWarn = $('sum-warn');
  const sumTime = $('sum-time');
  const refreshBtn = $('refresh-btn');
  const openCoreBtn = $('open-core-btn');
  const themeToggle = $('theme-toggle');
  const toastEl = $('toast');
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const tileAll = $('tile-all');
  const tileOk = $('tile-ok');
  const tileWarn = $('tile-warn');
  const tileRefresh = $('tile-refresh');

  let links = [];
  let activeCategory = 'all';
  // Default to showing Live Operational ("active") services; unchecking shows all
  let activeStatusFilter = 'ok';
  let hasCheckedOnce = false;
  const liveStatus = new Map();
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '\u2600 Light Mode' : '\u263E Dark Mode';
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });

  function badgeInfoFor(link) {
    if (!link.statusApi) {
      return {
        label: link.category === 'status' ? 'Open Live' : link.category === 'azure' ? 'Azure' : 'Tool',
        cls: 'badge-idle',
        title: link.category === 'status' ? 'Status site blocks direct browser API/iframe access' : 'Utility link'
      };
    }
    const st = liveStatus.get(link.id);
    if (!st) return { label: 'Checking…', cls: 'badge-idle', title: 'Fetching live status API' };
    if (st.kind === 'error') return { label: 'Unreachable', cls: 'badge-idle', title: 'Browser request blocked or timed out' };
    if (st.indicator === 'none') return { label: 'Operational', cls: 'badge-ok', title: st.description };
    if (st.indicator === 'minor') return { label: 'Minor Issue', cls: 'badge-warn', title: st.description };
    return { label: st.description || 'Incident', cls: 'badge-err', title: st.description };
  }

  function updateSummary() {
    sumTotal.textContent = String(links.length);
    let ok = 0;
    let warn = 0;
    for (const l of links) {
      const st = liveStatus.get(l.id);
      if (!st || st.kind === 'error') continue;
      if (st.indicator === 'none') ok++;
      else warn++;
    }
    sumOk.textContent = String(ok);
    sumWarn.textContent = String(warn);
  }

  function syncTileState() {
    const tiles = [
      { el: tileAll, key: 'all', hintOn: 'Showing all links', hintOff: 'Click to show all' },
      { el: tileOk, key: 'ok', hintOn: 'Active filter \u2022 click to show all', hintOff: 'Click to filter operational' },
      { el: tileWarn, key: 'warn', hintOn: 'Active filter \u2022 click to show all', hintOff: 'Click to filter incidents' }
    ];
    for (const { el, key, hintOn, hintOff } of tiles) {
      const selected = activeStatusFilter === key;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-pressed', String(selected));
      const check = el.querySelector('.tile-check');
      if (check) check.textContent = selected ? '\u2713' : '';
      const hint = el.querySelector('.summary-hint');
      if (hint) hint.textContent = selected ? hintOn : hintOff;
    }
  }

  function setStatusFilter(next) {
    // Clicking an already-selected active/warn tile unchecks it and shows all
    if (next === activeStatusFilter && next !== 'all') {
      activeStatusFilter = 'all';
    } else {
      activeStatusFilter = next;
    }
    syncTileState();
    renderCards();
  }

  function renderCards() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = links.filter((l) => {
      if (activeCategory !== 'all' && l.category !== activeCategory) return false;

      if (activeStatusFilter === 'ok') {
        if (!l.statusApi) return false;
        const st = liveStatus.get(l.id);
        if (!st || st.kind !== 'ok' || st.indicator !== 'none') return false;
      } else if (activeStatusFilter === 'warn') {
        if (!l.statusApi) return false;
        const st = liveStatus.get(l.id);
        if (!st || st.kind !== 'ok' || st.indicator === 'none') return false;
      }

      if (!query) return true;
      const hay = `${l.name} ${l.display} ${l.description} ${(l.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(query);
    });

    const frag = document.createDocumentFragment();

    for (const link of filtered) {
      const card = document.createElement('article');
      card.className = 'card link-card';

      const top = document.createElement('div');
      top.className = 'link-card-top';

      const titleWrap = document.createElement('div');
      const h2 = document.createElement('h2');
      h2.className = 'link-title';
      h2.textContent = link.name;
      const domain = document.createElement('div');
      domain.className = 'link-domain';
      domain.textContent = link.display;
      titleWrap.appendChild(h2);
      titleWrap.appendChild(domain);

      const info = badgeInfoFor(link);
      const badge = document.createElement('span');
      badge.className = `badge ${info.cls}`;
      badge.title = info.title || '';
      const dot = document.createElement('span');
      dot.className = 'dot';
      badge.appendChild(dot);
      badge.appendChild(document.createTextNode(info.label));

      top.appendChild(titleWrap);
      top.appendChild(badge);

      const desc = document.createElement('p');
      desc.className = 'link-desc';
      desc.textContent = link.description;

      const tagsEl = document.createElement('div');
      tagsEl.className = 'tags';
      for (const t of (link.tags || [])) {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = `#${t}`;
        tagsEl.appendChild(tag);
      }

      const actions = document.createElement('div');
      actions.className = 'link-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-sm btn-ghost';
      copyBtn.textContent = 'Copy URL';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(link.url);
          showToast(`Copied ${link.name} URL`);
        } catch {
          showToast('Could not copy URL');
        }
      });

      const openLink = document.createElement('a');
      openLink.className = 'btn btn-sm btn-outline';
      openLink.href = link.url;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.textContent = 'Open \u2197';

      actions.appendChild(copyBtn);
      actions.appendChild(openLink);

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(tagsEl);
      card.appendChild(actions);
      frag.appendChild(card);
    }

    cardsGrid.replaceChildren(frag);
    if (filtered.length === 0) {
      emptyState.textContent = (!hasCheckedOnce && activeStatusFilter !== 'all')
        ? 'Checking live service statuses\u2026'
        : activeStatusFilter === 'warn'
          ? 'No active degraded services or incidents right now. Click the tile again to show all links.'
          : 'No matching links found. Try clearing your search or unchecking the active filter tile.';
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');
    }
  }

  async function fetchOneStatus(link) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(link.statusApi, { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      liveStatus.set(link.id, {
        kind: 'ok',
        indicator: (data.status && data.status.indicator) || 'none',
        description: (data.status && data.status.description) || 'Operational'
      });
    } catch {
      liveStatus.set(link.id, { kind: 'error' });
    }
  }

  async function refreshAllStatuses() {
    refreshBtn.disabled = true;
    const statusLinks = links.filter((l) => l.statusApi);
    await Promise.allSettled(statusLinks.map(fetchOneStatus));
    const now = new Date();
    hasCheckedOnce = true;
    sumTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    updateSummary();
    renderCards();
    refreshBtn.disabled = false;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.cat;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCards();
    });
  });

  tileAll.addEventListener('click', () => setStatusFilter('all'));
  tileOk.addEventListener('click', () => setStatusFilter('ok'));
  tileWarn.addEventListener('click', () => setStatusFilter('warn'));
  tileRefresh.addEventListener('click', () => {
    refreshAllStatuses();
    showToast('Refreshing live status APIs\u2026');
  });

  searchInput.addEventListener('input', renderCards);
  refreshBtn.addEventListener('click', () => {
    refreshAllStatuses();
    showToast('Refreshing live status APIs…');
  });

  openCoreBtn.addEventListener('click', () => {
    const core = links.filter((l) => l.core);
    core.forEach((l) => window.open(l.url, '_blank', 'noopener,noreferrer'));
    showToast(`Opened ${core.length} core status tabs`);
  });

  async function init() {
    try {
      const res = await fetch('links.json', { cache: 'no-store' });
      links = await res.json();
      syncTileState();
      updateSummary();
      renderCards();
      refreshAllStatuses();
    } catch {
      sumTime.textContent = 'Load failed';
      showToast('Failed to load links.json');
    }
  }

  init();
})();
