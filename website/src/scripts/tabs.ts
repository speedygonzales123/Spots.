// Umschalter (Tabs) für die Website: Klick, Pfeiltasten, Pos1/Ende und auf Wunsch Wischen.
// Erwartet im Wurzelelement Schaltflächen mit role="tab" und aria-controls auf die zugehörigen Bereiche.
// Der aktive Bereich trägt die Klasse „is-active“. Nach dem ersten Wechsel bekommt die Wurzel „is-live“
// (ab dann dürfen Einblend-Animationen laufen). Offene <details> in verlassenen Bereichen werden geschlossen.
// „onChange“ meldet jeden Wechsel mit der Nummer des neuen Bereichs (ab 0).
export function initTabs(root: HTMLElement, options: { swipe?: HTMLElement | null; onChange?: (index: number) => void } = {}): void {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  if (tabs.length === 0) return;
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
  let current = Math.max(0, tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true'));
  const select = (index: number, focus = false) => {
    const next = (index + tabs.length) % tabs.length;
    if (next !== current) {
      tabs.forEach((tab, n) => {
        tab.setAttribute('aria-selected', String(n === next));
        tab.tabIndex = n === next ? 0 : -1;
      });
      panels.forEach((panel, n) => {
        panel?.classList.toggle('is-active', n === next);
        if (n !== next) panel?.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
      });
      root.classList.add('is-live');
      current = next;
      options.onChange?.(next);
    }
    if (focus) tabs[next].focus();
  };
  tabs.forEach((tab, n) => {
    tab.addEventListener('click', () => select(n));
    tab.addEventListener('keydown', (event) => {
      const target = event.key === 'ArrowRight' ? current + 1 : event.key === 'ArrowLeft' ? current - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
      if (target === null) return;
      event.preventDefault();
      select(target, true);
    });
  });
  const stage = options.swipe;
  if (!stage) return;
  let startX = 0;
  let startY = 0;
  stage.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const next = current + (dx < 0 ? 1 : -1);
    if (next >= 0 && next < tabs.length) select(next);
  }, { passive: true });
}
