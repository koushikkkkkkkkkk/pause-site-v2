import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function createMotion() {
  let media;
  let lenis;
  let introPlayed = false;
  let disposed = false;
  let suspended = false;
  const seen = new WeakSet();
  const events = new AbortController();
  const on = (target, name, handler) => target.addEventListener(name, handler, { signal: events.signal });

  function start() {
    if (disposed) return;
    media?.revert();
    media = gsap.matchMedia();
    media.add({
      reduced: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 1024px) and (min-height: 650px) and (hover: hover) and (pointer: fine)',
    }, context => {
      const { reduced, desktop } = context.conditions;
      const section = document.querySelector('.pause-section');
      let tick;
      let ticking = false;
      let smoothing;
      let removeTick = () => {};

      if (!reduced) {
        // The wordmark registers once. No replay when a breakpoint changes.
        if (!introPlayed) {
          introPlayed = true;
          gsap.from('.brand-letter:not(.brand-five)', { yPercent: 12, opacity: .65, stagger: .05, duration: .65, ease: 'power3.out', clearProps: 'transform,opacity' });
          gsap.from('.brand-five', { rotation: -18, yPercent: -10, duration: .85, ease: 'power3.out', clearProps: 'transform' });
        }

        // Group staggered entrances for lists
        document.querySelectorAll('.service-list, .method-list, .faq-list').forEach(list => {
          if (seen.has(list)) return;
          const items = Array.from(list.children);
          gsap.fromTo(items, { y: 16, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', stagger: 0.08,
            immediateRender: false, clearProps: 'transform,opacity',
            onComplete: () => seen.add(list),
            scrollTrigger: { trigger: list, start: 'top 90%', once: true },
          });
        });

        // Other individual reveals
        document.querySelectorAll('[data-reveal]').forEach(element => {
          if (seen.has(element)) return;
          gsap.fromTo(element, { y: 16, opacity: .6 }, {
            y: 0, opacity: 1, duration: .6, ease: 'power3.out',
            immediateRender: false, clearProps: 'transform,opacity',
            onComplete: () => seen.add(element),
            scrollTrigger: { trigger: element, start: 'top 94%', once: true },
          });
        });
      }

      if (desktop && !reduced && section) {
        section.classList.add('scroll-active');
        const stage = section.querySelector('.pause-stage');
        const noise = section.querySelectorAll('.noise-line');
        const left = section.querySelector('.pause-bar--left');
        const right = section.querySelector('.pause-bar--right');
        const title = section.querySelector('.pause-title');
        const caption = section.querySelector('.pause-caption');
        // Decorative traffic occupies its own space above the always-readable title.
        gsap.set(noise, { x: 0, y: 0, xPercent: i => [-12, 16, -4][i], yPercent: i => [-125, -50, 25][i], rotation: i => [-3, 2, -2][i], opacity: 1 });
        gsap.set([left, right], { scaleY: .2, opacity: 0 });
        const score = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            id: 'pause-with-purpose', trigger: stage, start: 'top top',
            end: () => `+=${Math.min(1000, window.innerHeight * 1.15)}`,
            pin: true, scrub: .4, invalidateOnRefresh: true,
          },
        });
        score.to(noise, { xPercent: i => i === 1 ? 115 : -115, opacity: 0, rotation: 0, duration: .48, stagger: .045 }, 0)
          .to([left, right], { scaleY: 1, opacity: 1, duration: .3 }, .26)
          .to(left, { x: -48, duration: .25 }, .58)
          .to(right, { x: 48, duration: .25 }, .58)
          .fromTo(title, { opacity: .68, y: 14 }, { opacity: 1, y: 0, duration: .4 }, .4)
          .fromTo(caption, { opacity: .85 }, { opacity: 1, duration: .3 }, .58)
          .to({}, { duration: .12 });

        // Lenis remains the only smooth-scroll owner; scrolling is never wheel-jacked.
        smoothing = new Lenis({ duration: 1.05, smoothWheel: true, anchors: false });
        lenis = smoothing;
        smoothing.on('scroll', ScrollTrigger.update);
        tick = time => smoothing.raf(time * 1000);
        const updateTick = () => {
          if (document.hidden && ticking) { gsap.ticker.remove(tick); ticking = false; }
          else if (!document.hidden && !ticking) { gsap.ticker.add(tick); ticking = true; }
        };
        updateTick();
        document.addEventListener('visibilitychange', updateTick);
        removeTick = () => {
          document.removeEventListener('visibilitychange', updateTick);
          if (ticking) gsap.ticker.remove(tick);
        };
      }

      return () => {
        removeTick();
        smoothing?.destroy();
        if (lenis === smoothing) lenis = null;
        section?.classList.remove('scroll-active');
      };
    });
    ScrollTrigger.refresh();
  }

  // Native anchor/focus semantics stay intact, including skip links and deep links.
  on(document, 'click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !event.defaultPrevented) {
      if (lenis) {
        event.preventDefault();
        lenis.scrollTo(link.hash, { duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        // Fallback for mobile/non-lenis
        const destination = document.getElementById(link.hash.slice(1));
        if (destination) {
          event.preventDefault();
          destination.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  });
  on(window, 'pagehide', () => { suspended = true; media?.revert(); });
  on(window, 'pageshow', event => { if (event.persisted || suspended) { suspended = false; start(); } });
  on(document, 'visibilitychange', () => { if (!document.hidden && !disposed) ScrollTrigger.refresh(); });
  document.fonts?.ready.then(() => { if (!disposed && !suspended) ScrollTrigger.refresh(); });

  start();
  return () => { disposed = true; events.abort(); media?.revert(); };
}
