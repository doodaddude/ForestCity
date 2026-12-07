(() => {
  'use strict';

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. Interactive 4-Tab Bar Customizer
  const tokensEl = document.getElementById('tab-tokens');
  const statusEl = document.getElementById('tab-status');
  const resetBtn = document.getElementById('btn-reset-tabs');
  const clearBtn = document.getElementById('btn-clear-tabs');
  const tabTiles = document.querySelectorAll('.tab-tile');

  const allTabs = [
    { id: 'Trash', emoji: '♻️', note: 'Curbside pickup zones A to F, interactive calendar, and local bin reminders.' },
    { id: 'Transit', emoji: '🚌', note: 'Live LTC bus radar, My vs All route toggle, stop countdowns, and Holiday Bus 687.' },
    { id: 'Property', emoji: '🌳', note: 'Lot lines, 2026 aerial map, municipal roll & zoning info, plus 192,750+ city trees.' },
    { id: 'Trails', emoji: '🥾', note: 'Thames Valley Parkway trails, trailhead directions, and private on-device Trail Log.' },
    { id: 'Bylaws', emoji: '⚖️', note: 'Noise, property standards, trees, and yards collapsed neatly by category with instant search.' },
    { id: 'City', emoji: '🏛️', note: 'Electoral Ward & City Councillor lookup plus verified civic phone numbers.' },
    { id: 'Shop Local', emoji: '🛍️', note: 'Around 250 independent London businesses with 1 to 3 locations and one-tap LTC directions.' }
  ];

  let pinned = ['Trash', 'Transit', 'Property', 'Trails'];

  function renderTabBuilder(announcement) {
    if (!tokensEl) return;
    tokensEl.textContent = '';

    for (const id of pinned) {
      const info = allTabs.find((item) => item.id === id);
      const chip = document.createElement('span');
      chip.className = 'tab-chip';

      const emojiSpan = document.createElement('span');
      emojiSpan.setAttribute('aria-hidden', 'true');
      emojiSpan.textContent = info ? info.emoji : '•';

      const labelSpan = document.createElement('span');
      labelSpan.textContent = id;

      chip.append(emojiSpan, labelSpan);
      tokensEl.appendChild(chip);
    }

    const settingsChip = document.createElement('span');
    settingsChip.className = 'tab-chip tab-chip-locked';
    settingsChip.textContent = '⚙️ Settings (Pinned)';
    tokensEl.appendChild(settingsChip);

    tabTiles.forEach((tile) => {
      const id = tile.dataset.tab || '';
      const active = pinned.includes(id);
      tile.setAttribute('aria-pressed', String(active));
    });

    if (statusEl) {
      const remaining = allTabs
        .map((item) => item.id)
        .filter((id) => !pinned.includes(id));
      const menuText = remaining.length > 0 ? remaining.join(', ') : 'None';
      const prefix = announcement ? `${announcement} ` : '';
      statusEl.textContent = `${prefix}Bottom bar: ${pinned.length}/4 pinned (+ Settings). In 2x2 upper-left menu: ${menuText}.`;
    }
  }

  if (tokensEl && tabTiles.length > 0) {
    tabTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.tab || '';
        const info = allTabs.find((item) => item.id === id);
        if (!id) return;

        if (pinned.includes(id)) {
          pinned = pinned.filter((item) => item !== id);
          renderTabBuilder(`Moved ${id} to the 2x2 menu.`);
        } else {
          if (pinned.length >= 4) {
            const removed = pinned.shift();
            pinned.push(id);
            renderTabBuilder(`Pinned ${id} (moved ${removed} to 2x2 menu): ${info ? info.note : ''}`);
          } else {
            pinned.push(id);
            renderTabBuilder(`Pinned ${id}: ${info ? info.note : ''}`);
          }
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        pinned = ['Trash', 'Transit', 'Property', 'Trails'];
        renderTabBuilder('Restored recommended 4-tab layout.');
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        pinned = [];
        renderTabBuilder('Cleared pinned tabs.');
      });
    }

    renderTabBuilder('');
  }

  // 3. Icon Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const shotCards = document.querySelectorAll('.shot-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      shotCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 4. Native Lightbox <dialog> with closedby="any" + Safari fallback
  const dialog = document.getElementById('icon-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');
  const dialogCaption = document.getElementById('lightbox-caption');
  const dialogClose = document.getElementById('lightbox-close');
  const shotTriggers = document.querySelectorAll('.shot-trigger');

  if (dialog && dialogImg && dialogTitle && dialogCaption) {
    shotTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.dataset.src || '';
        const title = trigger.dataset.title || 'Forest City App Icon';
        const caption = trigger.dataset.caption || '';

        dialogTitle.textContent = title;
        dialogCaption.textContent = caption;
        dialogImg.setAttribute('alt', `${title}: ${caption}`);
        if (src) dialogImg.src = src;

        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', () => dialog.close());
    }

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!inside) dialog.close();
      });
    }
  }
})();
