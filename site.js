// js/site.js
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (e.target.closest('#site-nav') || e.target.closest('.nav-toggle')) return;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Contact form: mailto fallback (no backend needed).
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  const sendBtn = document.getElementById('contactSendBtn');

  function setBtnEnabled(enabled) {
    if (!sendBtn) return;
    sendBtn.disabled = !enabled;
    sendBtn.setAttribute('aria-disabled', String(!enabled));
  }

  function updateContactUI() {
    if (!form || !status) return;

    const name = String(form.elements.namedItem('name')?.value || '').trim();
    const message = String(form.elements.namedItem('message')?.value || '').trim();

    // Use built-in validity for required fields.
    const ready = Boolean(name) && Boolean(message);

    setBtnEnabled(ready);

    // Optional lightweight guidance (don’t spam after user starts typing)
    if (!ready) {
      if (!name || !message) status.textContent = 'Fill all fields to enable Send.';
      else status.textContent = '';
    } else {
      status.textContent = '';
    }
  }

  if (form && status) {
    // initialize disabled state correctly on load
    updateContactUI();

    // keep button state synced while typing
    form.addEventListener('input', updateContactUI);
    form.addEventListener('change', updateContactUI);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      updateContactUI();

      // If still disabled, don’t proceed
      if (sendBtn && sendBtn.disabled) return;

      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const message = String(fd.get('message') || '').trim();

      // hard stop (defense in depth)
      if (!name || !message) {
        status.textContent = 'Fill all fields.';
        setBtnEnabled(false);
        return;
      }

      const to = 'joebyrddevextraordinaire@gmail.com'; // change this
      const subject = encodeURIComponent(`Website message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\n\n${message}\n`);
      const mailto = `mailto:${to}?subject=${subject}&body=${body}`;

      status.textContent = 'Opening your email client…';
      window.location.href = mailto;
    });
  }
})();
