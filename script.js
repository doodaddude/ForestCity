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

  // 2. Icon Gallery Filter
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
