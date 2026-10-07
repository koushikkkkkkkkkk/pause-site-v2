import './style.css';
import 'lenis/dist/lenis.css';
import { createMotion } from './motion.js';
import { createHeroEye } from './hero-eye.js';
import { createNavIndicator } from './nav-indicator.js';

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

// Keep the selected destination stable throughout a smooth-scroll journey.
const updateIndicator = createNavIndicator(events.signal);


on(toggle, 'click', event => setMenu(toggle.getAttribute('aria-expanded') !== 'true', event.detail === 0));
on(nav, 'click', event => {
  const anchor = event.target.closest('a');
  if (!anchor) return;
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

// A receipt is shown only after the endpoint confirms the brief was recorded.
const form = document.querySelector('#brief-form');
const fields = document.querySelector('#brief-fields');
const submit = document.querySelector('#submit-brief');
const status = document.querySelector('#form-status');
const selectedNode = document.querySelector('#selected-services');
const selected = new Set();
const serviceButtons = [...document.querySelectorAll('.service-select')];
const setStatus = (text, state = 'info') => { status.textContent = text; status.dataset.state = state; };
let busy = false;
let recorded = false;
const clearReceipt = () => {
  if (busy || !recorded) return;
  recorded = false;
  setStatus('');
  submit.disabled = false;
};

function syncServices() {
  serviceButtons.forEach(button => {
    const active = selected.has(button.dataset.service);
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('.selection-label').textContent = active ? 'Added to brief' : 'Add to brief';
    button.setAttribute('aria-label', `${active ? 'Added to brief' : 'Add to brief'}: ${button.dataset.service}`);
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
  if (busy) return;
  clearReceipt();
  const service = button.dataset.service;
  if (selected.has(service)) selected.delete(service);
  else selected.add(service);
  syncServices();
}));
syncServices();

// Native details toggling remains interruptible and works with reduced motion.

function valid() {
  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  
  const nameValid = name.value.trim().length > 0;
  name.setCustomValidity(nameValid ? '' : 'Please enter your name.');
  
  email.setCustomValidity('');
  const emailValid = email.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value);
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
  clearReceipt();
});
on(form, 'change', clearReceipt);

on(form, 'submit', async event => {
  event.preventDefault();
  if (busy || recorded || events.signal.aborted || !valid()) return;
  // Capture values before disabling the form and its independent service controls.
  const brief = {
    name: form.elements.namedItem('name').value,
    email: form.elements.namedItem('email').value,
    message: form.elements.namedItem('message').value,
    services: [...selected],
    website: form.elements.namedItem('website').value,
  };
  const controls = [fields, ...serviceButtons];
  const disabledStates = controls.map(control => control.disabled);
  const request = new AbortController();
  const abortRequest = () => request.abort();
  events.signal.addEventListener('abort', abortRequest, { once: true });
  const timeout = window.setTimeout(abortRequest, 15000);
  busy = true;
  controls.forEach(control => { control.disabled = true; });
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  const btnText = submit.querySelector('.button-text');
  btnText.textContent = 'Sending…';
  setStatus('Sending your brief…');
  const uncertain = 'Your brief may have been received, but we could not confirm it. Check with us by direct email before resubmitting.';
  try {
    const response = await fetch('/api/submit-brief', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(brief),
      signal: request.signal,
    });
    const payload = await response.json();
    if (events.signal.aborted) return;
    if (response.ok && payload?.ok === true) {
      recorded = true;
      setStatus('Your brief has been recorded. Thank you.', 'success');
    } else if (payload?.errorCode === 'SUBMISSION_UNCONFIRMED') {
      setStatus(uncertain, 'error');
    } else if (response.status !== 504 && payload?.ok === false && typeof payload.errorCode === 'string' && typeof payload.message === 'string' && payload.message.trim()) {
      setStatus(payload.message, 'error');
    } else {
      setStatus(uncertain, 'error');
    }
  } catch {
    if (!events.signal.aborted) setStatus(uncertain, 'error');
  } finally {
    window.clearTimeout(timeout);
    events.signal.removeEventListener('abort', abortRequest);
    busy = false;
    form.setAttribute('aria-busy', 'false');
    controls.forEach((control, i) => { control.disabled = disabledStates[i]; });
    submit.disabled = recorded || events.signal.aborted;
    if (events.signal.aborted) fields.disabled = true;
    btnText.textContent = 'Send brief';
  }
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
  fields.disabled = submit.disabled = true;
  form.noValidate = false;
  submit.querySelector('.button-text').textContent = 'Send brief';
  destroyMotion();
  destroyHeroEye();
  html.classList.remove('js');
  nav.removeAttribute('inert');
  nav.removeAttribute('aria-hidden');
});
