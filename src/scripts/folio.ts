/* Minimal progressive-enhancement interactions (~1.2 KB gzip).
 * All essential content, real screenshots, links, and mobile menu work cleanly without JS.
 */

const root = document.documentElement;
root.classList.add('js-enhanced');

// 1. Mobile native <details> drawer enhancements (Escape, outside click, anchor click)
const navDrawer = document.querySelector<HTMLDetailsElement>('[data-nav-drawer]');
if (navDrawer) {
  const toggleSummary = navDrawer.querySelector<HTMLElement>('summary');

  navDrawer.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) {
      navDrawer.open = false;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer.open) {
      navDrawer.open = false;
      toggleSummary?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node | null;
    if (navDrawer.open && target && !navDrawer.contains(target)) {
      navDrawer.open = false;
    }
  });
}

// 2. Hero Layered Exhibition Deck (3 real production captures)
const heroDeck = document.querySelector<HTMLElement>('[data-hero-deck]');
if (heroDeck) {
  const cards = Array.from(heroDeck.querySelectorAll<HTMLElement>('[data-deck-card]'));
  const triggers = Array.from(heroDeck.querySelectorAll<HTMLButtonElement>('[data-deck-trigger]'));
  const count = cards.length;

  const setActiveDeck = (activeIndex: number, focusTrigger = false) => {
    heroDeck.dataset.active = String(activeIndex);

    cards.forEach((card, i) => {
      const pos = (i - activeIndex + count) % count;
      card.dataset.pos = String(pos);
      const isFront = pos === 0;
      card.setAttribute('aria-hidden', isFront ? 'false' : 'true');
      const link = card.querySelector<HTMLAnchorElement>('a');
      if (link) link.tabIndex = isFront ? 0 : -1;
    });

    triggers.forEach((btn, i) => {
      const selected = i === activeIndex;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      btn.tabIndex = selected ? 0 : -1;
      if (selected && focusTrigger) btn.focus();
    });
  };

  if (count > 0 && triggers.length === count) {
    triggers.forEach((btn, index) => {
      btn.addEventListener('click', () => setActiveDeck(index));
      btn.addEventListener('keydown', (event) => {
        let next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % count;
        else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = count - 1;

        if (next !== -1) {
          event.preventDefault();
          setActiveDeck(next, true);
        }
      });
    });
  }
}

// 3. DoctorChart / TurnosMédicos 3-screen accessible exhibition switcher
const switcher = document.querySelector<HTMLElement>('[data-screen-switcher]');
if (switcher) {
  const tabs = Array.from(switcher.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(switcher.querySelectorAll<HTMLElement>('[data-switch-panel]'));

  const activate = (targetId: string, focusTab = false) => {
    for (const tab of tabs) {
      const selected = tab.dataset.switchTarget === targetId;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.switchPanel !== targetId;
    }
  };

  if (tabs.length > 0 && panels.length > 0) {
    switcher.setAttribute('data-screen-switcher', 'enhanced');
    activate(tabs[0].dataset.switchTarget ?? '');

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.switchTarget) activate(tab.dataset.switchTarget);
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = -1;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== -1) {
          event.preventDefault();
          const nextTab = tabs[nextIndex];
          if (nextTab?.dataset.switchTarget) activate(nextTab.dataset.switchTarget, true);
        }
      });
    });
  }
}

// 4. Copy email with polite live-region announcement and safe timer cancellation
const copyButton = document.querySelector<HTMLButtonElement>('[data-copy-email]');
if (copyButton) {
  const email = copyButton.dataset.copyEmail ?? '';
  const labelEl = copyButton.querySelector<HTMLElement>('[data-copy-label]');
  const statusEl = document.querySelector<HTMLElement>('[data-copy-status]');
  let resetTimer: number | undefined;

  copyButton.addEventListener('click', async () => {
    if (!email) return;
    window.clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(email);
      if (labelEl) labelEl.textContent = 'Correo copiado';
      if (statusEl) statusEl.textContent = `Correo copiado al portapapeles: ${email}`;
    } catch {
      if (labelEl) labelEl.textContent = 'Copiar manualmente';
      if (statusEl) statusEl.textContent = `No se pudo copiar automáticamente. Dirección: ${email}`;
    }

    resetTimer = window.setTimeout(() => {
      if (labelEl) labelEl.textContent = 'Copiar correo';
      if (statusEl) statusEl.textContent = '';
    }, 2600);
  });
}
