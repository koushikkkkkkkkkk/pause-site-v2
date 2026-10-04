const STILL = 'data-still-src';
const ANIMATED = 'data-animated-src';

export function createHeroEye(root = document) {
  const wrapper = root.querySelector('.hero-eye');
  const image = root.querySelector('#hero-eye-image');
  if (!wrapper || !image) return () => {};

  const events = new AbortController();
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stillSrc = image.getAttribute(STILL) || image.src;
  const animatedSrc = image.getAttribute(ANIMATED);
  let visible = false;
  let suspended = document.hidden;
  let failed = false;

  // Progressive enhancement: unsupported browsers retain the original still.
  if (!animatedSrc || !('IntersectionObserver' in window)) return () => {};

  const setSource = source => {
    if (source && image.getAttribute('src') !== source) image.setAttribute('src', source);
  };
  const canAnimate = () => visible && !suspended && !motion.matches && !failed;
  const sync = () => setSource(canAnimate() ? animatedSrc : stillSrc);

  const observer = new IntersectionObserver(entries => {
    visible = entries[0]?.isIntersecting === true;
    sync();
  }, { threshold: 0, rootMargin: '0px' });

  observer.observe(wrapper);
  image.addEventListener('error', () => {
    if (image.getAttribute('src') !== animatedSrc) return;
    failed = true;
    setSource(stillSrc);
  }, { signal: events.signal });
  motion.addEventListener?.('change', sync, { signal: events.signal });
  document.addEventListener('visibilitychange', () => {
    suspended = document.hidden;
    sync();
  }, { signal: events.signal });
  window.addEventListener('pagehide', () => {
    suspended = true;
    sync();
  }, { signal: events.signal });
  window.addEventListener('pageshow', () => {
    suspended = document.hidden;
    sync();
  }, { signal: events.signal });

  return () => {
    events.abort();
    observer.disconnect();
    setSource(stillSrc);
  };
}
