import './style.css';
import 'lenis/dist/lenis.css';
import { serializeBrief } from './brief.js';
import { createMotion } from './motion.js';
import { createHeroEye } from './hero-eye.js';

const events = new AbortController();
const on = (target, name, handler) => target?.addEventListener(name, handler, { signal: events.signal });
const html = document.documentElement;
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#primary-navigation');
const mobile = window.matchMedia('(max-width: 767px)');

function setMenu(open, keyboard = false) {
  open = mobile.matches && open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.nav-label').textContent = open ? 'Close' : 'Menu';
  toggle.classList.toggle('is-keyboard', keyboard);
  nav.classList.toggle('is-keyboard', keyboard);
  nav.classList.toggle('is-open', open);
  nav.toggleAttribute('inert', mobile.matches && !open);
  if (mobile.matches) nav.setAttribute('aria-hidden', String(!open));
  else nav.removeAttribute('aria-hidden');
}

// Fluid Nav Indicator (Apple Design)
const indicator = document.querySelector('.nav-indicator');
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
function updateIndicator(anchor) {
  if (!indicator) return;
  if (!anchor) {
    indicator.style.opacity = '0';
    return;
  }
  const rect = anchor.getBoundingClientRect();
  const parentRect = anchor.parentElement.getBoundingClientRect();
  indicator.style.width = `${rect.width}px`;
  indicator.style.transform = `translate3d(${rect.left - parentRect.left}px, 0, 0)`;
  if (!indicator.style.opacity || indicator.style.opacity === '0') {
    indicator.style.opacity = '1';
  }
}

// Track active sections on scroll
const sections = navLinks.map(link => {
  const url = new URL(link.href, location.href);
  return document.getElementById(url.hash.slice(1));
}).filter(Boolean);

const observer = new IntersectionObserver((entries) => {
  // Find the first intersecting section (or the most recently intersected one)
  const visible = entries.filter(e => e.isIntersecting);
  if (visible.length) {
    const activeId = visible[0].target.id;
    if (activeId === 'top') {
      updateIndicator(null);
    } else {
      const activeLink = navLinks.find(link => new URL(link.href, location.href).hash === `#${activeId}`);
      updateIndicator(activeLink);
    }
  }
}, { rootMargin: '-40% 0px -60% 0px' });

// Observe sections + the hero section (#top)
sections.forEach(s => observer.observe(s));
const topSection = document.getElementById('top');
if (topSection) observer.observe(topSection);


on(toggle, 'click', event => setMenu(toggle.getAttribute('aria-expanded') !== 'true', event.detail === 0));
on(nav, 'click', event => {
  const anchor = event.target.closest('a');
  if (!anchor) return;
  const wasOpen = mobile.matches && toggle.getAttribute('aria-expanded') === 'true';
  setMenu(false, event.detail === 0);
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.hasAttribute('download') || anchor.target && anchor.target !== '_self') return;
  const url = new URL(anchor.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
  
  updateIndicator(anchor);

  const destination = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!destination) return;
  requestAnimationFrame(() => {
    if (events.signal.aborted) return;
    const temporary = !destination.hasAttribute('tabindex');
    if (temporary) {
      destination.setAttribute('tabindex', '-1');
      const restoreTabindex = () => destination.removeAttribute('tabindex');
      on(destination, 'blur', restoreTabindex);
      events.signal.addEventListener('abort', restoreTabindex, { once: true });
    }
    destination.focus({ preventScroll: true });
  });
});
on(document, 'pointerdown', event => {
  if (mobile.matches && toggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) setMenu(false);
});
on(document, 'keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
    toggle.focus();
  }
});
on(document, 'focusin', event => {
  if (toggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) setMenu(false, true);
});
on(mobile, 'change', () => setMenu(false, true));
setMenu(false, true);

// This is a direct submission to the PAU5E inbox.
const form = document.querySelector('#brief-form');
const fields = document.querySelector('#brief-fields');
const submit = document.querySelector('#submit-brief');
const status = document.querySelector('#form-status');
const selectedNode = document.querySelector('#selected-services');
const selected = new Set();
const serviceButtons = [...document.querySelectorAll('.service-select')];
const setStatus = (text, state = 'info') => { status.textContent = text; status.dataset.state = state; };
const draft = () => serializeBrief({
  name: form.elements.namedItem('name').value,
  email: form.elements.namedItem('email').value,
  message: form.elements.namedItem('message').value,
  services: [...selected],
});

function syncServices() {
  serviceButtons.forEach(button => {
    const active = selected.has(button.dataset.service);
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('.selection-label').textContent = active ? 'Added to brief' : 'Add to brief';
    button.setAttribute('aria-label', `${active ? 'Remove' : 'Add'} ${button.dataset.service} ${active ? 'from' : 'to'} brief`);
  });
  if (selected.size > 0) {
    selectedNode.innerHTML = '';
    const arr = [...selected];
    arr.forEach((service, i) => {
      const pill = document.createElement('span');
      pill.className = 'service-pill';
      pill.textContent = service;
      selectedNode.appendChild(pill);
      if (i < arr.length - 1) {
        const comma = document.createElement('span');
        comma.className = 'visually-hidden';
        comma.textContent = ', ';
        selectedNode.appendChild(comma);
      }
    });
  } else {
    selectedNode.innerHTML = '<p class="empty-services">No services selected. You can choose them above.</p>';
  }
}
serviceButtons.forEach(button => on(button, 'click', () => {
  const service = button.dataset.service;
  if (selected.has(service)) selected.delete(service);
  else selected.add(service);
  syncServices();
}));
syncServices();

// Animate FAQ Accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const summary = item.querySelector('summary');
  const content = item.querySelector('p');
  
  let isAnimating = false;
  
  on(summary, 'click', e => {
    e.preventDefault();
    if (isAnimating) return;
    
    const isOpen = item.hasAttribute('open');
    isAnimating = true;
    
    if (!isOpen) {
      const startHeight = item.offsetHeight;
      item.setAttribute('open', '');
      const targetHeight = item.offsetHeight;
      
      item.style.height = `${startHeight}px`;
      item.style.overflow = 'hidden';
      item.style.transition = 'height 200ms var(--ease-out)';
      
      content.style.opacity = '0';
      content.style.transition = 'opacity 200ms var(--ease-out)';
      
      // Force layout
      item.offsetHeight;
      
      item.style.height = `${targetHeight}px`;
      content.style.opacity = '1';
      
      const cleanup = (ev) => {
        if (ev.propertyName !== 'height') return;
        item.style.height = '';
        item.style.overflow = '';
        item.style.transition = '';
        content.style.transition = '';
        content.style.opacity = '';
        isAnimating = false;
        item.removeEventListener('transitionend', cleanup);
      };
      item.addEventListener('transitionend', cleanup);
    } else {
      item.classList.add('closing');
      const startHeight = item.offsetHeight;
      item.removeAttribute('open');
      const targetHeight = item.offsetHeight;
      item.setAttribute('open', '');
      
      item.style.height = `${startHeight}px`;
      item.style.overflow = 'hidden';
      item.style.transition = 'height 200ms var(--ease-out)';
      
      content.style.opacity = '1';
      content.style.transition = 'opacity 150ms ease';
      
      // Force layout
      item.offsetHeight;
      
      item.style.height = `${targetHeight}px`;
      content.style.opacity = '0';
      
      const cleanup = (ev) => {
        if (ev.propertyName !== 'height') return;
        item.removeAttribute('open');
        item.classList.remove('closing');
        item.style.height = '';
        item.style.overflow = '';
        item.style.transition = '';
        content.style.transition = '';
        content.style.opacity = '';
        isAnimating = false;
        item.removeEventListener('transitionend', cleanup);
      };
      item.addEventListener('transitionend', cleanup);
    }
  });
});

function valid() {
  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  
  const nameValid = name.value.trim().length > 0;
  name.setCustomValidity(nameValid ? '' : 'Please enter your name.');
  
  const emailValid = email.value.trim().length > 0 && email.validity.valid;
  email.setCustomValidity(emailValid ? '' : 'Please enter a valid email address.');
  
  const messageValid = message.value.trim().length >= 10;
  message.setCustomValidity(messageValid ? '' : 'Tell us a little more. Please enter at least 10 characters.');
  
  [name, email, message].forEach(input => input.toggleAttribute('aria-invalid', false));
  
  if (form.checkValidity()) return true;
  
  const invalid = !name.validity.valid ? name : !email.validity.valid ? email : message;
  invalid.setAttribute('aria-invalid', 'true');
  
  if (invalid === name) setStatus('Please tell us your name.', 'error');
  else if (invalid === email) setStatus('Please check the email format.', 'error');
  else setStatus('Please write at least 10 characters about your project.', 'error');
  
  invalid.focus();
  form.reportValidity();
  return false;
}
on(form, 'input', event => {
  event.target.setCustomValidity?.('');
  event.target.removeAttribute('aria-invalid');
});

let busy = false;
on(form, 'submit', async event => {
  event.preventDefault();
  if (busy || !valid()) return;
  busy = true;
  submit.disabled = true;
  
  const btnText = submit.querySelector('.button-text');
  btnText.textContent = 'Opening mail client…';
  
  const text = draft();
  const subject = encodeURIComponent(`Project Brief: ${form.elements.namedItem('name').value.trim() || 'New Inquiry'}`);
  const body = encodeURIComponent(text);
  window.location.href = `mailto:PAU5EMediaADMIN@gmail.com?subject=${subject}&body=${body}`;
  
  setStatus('Brief prepared. Check your email client.', 'info');
  window.setTimeout(() => {
    busy = false;
    submit.disabled = false;
    btnText.textContent = 'Send brief';
  }, 1000);
});

// Enhance only once event handlers exist. Disabled HTML is the no-JS safety net.
form.noValidate = true;
fields.disabled = submit.disabled = false;
html.classList.add('js');
document.querySelector('#year').textContent = String(new Date().getFullYear());
const destroyMotion = createMotion();
const destroyHeroEye = createHeroEye();

if (import.meta.hot) import.meta.hot.dispose(() => {
  events.abort();
  destroyMotion();
  html.classList.remove('js');
  nav.removeAttribute('inert');
  nav.removeAttribute('aria-hidden');
});
