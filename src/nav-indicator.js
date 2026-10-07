export function createNavIndicator(signal) {
  const indicator = document.querySelector('.nav-indicator');
  const links = [...document.querySelectorAll('.nav-links a')];
  const parent = indicator?.parentElement;
  if (!parent) return () => {};
  let active;
  let initialized = false;
  let frame;
  const measure = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (signal.aborted) return;
      indicator.style.opacity = active ? '1' : '0';
      if (!active) return;
      const rect = active.getBoundingClientRect();
      const bounds = parent.getBoundingClientRect();
      if (!initialized) indicator.style.transition = 'none';
      indicator.style.width = `${rect.width}px`;
      indicator.style.height = `${rect.height}px`;
      indicator.style.transform = `translate3d(${rect.left - bounds.left - parent.clientLeft + parent.scrollLeft}px, ${rect.top - bounds.top - parent.clientTop + parent.scrollTop}px, 0)`;
      if (!initialized) {
        indicator.getBoundingClientRect();
        indicator.style.transition = '';
        initialized = true;
      }
    });
  };
  const select = anchor => {
    active = links.includes(anchor) ? anchor : undefined;
    links.forEach(link => active === link ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
    measure();
  };
  const fromHash = () => select(links.find(link => new URL(link.href).hash === location.hash));
  window.addEventListener('hashchange', fromHash, { signal });
  window.addEventListener('resize', measure, { signal });
  const resize = new ResizeObserver(measure);
  resize.observe(parent);
  links.forEach(link => resize.observe(link));
  document.fonts?.ready.then(() => { if (!signal.aborted) measure(); });
  signal.addEventListener('abort', () => { resize.disconnect(); cancelAnimationFrame(frame); links.forEach(link => link.removeAttribute('aria-current')); indicator.removeAttribute('style'); }, { once: true });
  fromHash();
  return select;
}
