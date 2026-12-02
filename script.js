/* Redhead Sassy Nails Mobile Nail Tech LLC — site behaviour
   Progressive enhancement only: the form posts natively without JS. */

(function () {
  'use strict';

  var ENDPOINT = 'https://vision.leadrai.com/api/forms/3844c031bb780dad050beb7160d5eb4d';

  /* ---------- Current year in footer ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Hidden _page field = current URL ---------- */
  var pageField = document.getElementById('form-page');
  if (pageField) pageField.value = window.location.href;

  var form = document.getElementById('booking-form');
  var success = document.getElementById('form-success');
  var submitBtn = document.getElementById('form-submit');

  /* ---------- Show confirmation after a plain HTML submission ---------- */
  function showSuccess(scroll) {
    if (!success) return;
    success.hidden = false;
    if (scroll) {
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  try {
    if (new URLSearchParams(window.location.search).get('submitted') === '1') {
      showSuccess(true);
      if (form) form.hidden = true;
    }
  } catch (e) { /* URLSearchParams unsupported — native flow still fine */ }

  if (!form) return;

  /* ---------- Inline validation helpers ---------- */
  function clearError(field) {
    field.removeAttribute('aria-invalid');
    var msg = field.parentNode.querySelector('.field-error');
    if (msg) msg.parentNode.removeChild(msg);
  }

  function setError(field, text) {
    clearError(field);
    field.setAttribute('aria-invalid', 'true');
    var msg = document.createElement('span');
    msg.className = 'field-error';
    msg.textContent = text;
    field.parentNode.appendChild(msg);
  }

  function validate() {
    var ok = true;
    var firstBad = null;

    var checks = [
      { id: 'f-name', message: 'Please tell Nikki your name.' },
      { id: 'f-phone', message: 'A phone number helps Nikki confirm faster.' },
      { id: 'f-email', message: 'Please add an email address.' }
    ];

    checks.forEach(function (check) {
      var field = document.getElementById(check.id);
      if (!field) return;
      var value = field.value.trim();
      if (!value) {
        setError(field, check.message);
        ok = false;
        if (!firstBad) firstBad = field;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        setError(field, 'That email address looks incomplete.');
        ok = false;
        if (!firstBad) firstBad = field;
      } else {
        clearError(field);
      }
    });

    if (firstBad) firstBad.focus();
    return ok;
  }

  ['f-name', 'f-phone', 'f-email'].forEach(function (id) {
    var field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('input', function () {
      if (field.getAttribute('aria-invalid') === 'true' && field.value.trim()) {
        clearError(field);
      }
    });
  });

  /* ---------- Submit via fetch, posting to the same endpoint ---------- */
  form.addEventListener('submit', function (event) {
    if (!validate()) {
      event.preventDefault();
      return;
    }

    // No fetch support: let the browser submit natively.
    if (typeof window.fetch !== 'function') return;

    event.preventDefault();

    if (pageField) pageField.value = window.location.href;

    var data = new FormData(form);
    var payload = {};
    data.forEach(function (value, key) { payload[key] = value; });
    payload._page = window.location.href;

    var originalLabel = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (response) {
        if (!response.ok) throw new Error('Request failed');
        return response.json().catch(function () { return { ok: true }; });
      })
      .then(function (result) {
        if (result && result.ok === false) throw new Error('Rejected');
        form.reset();
        if (pageField) pageField.value = window.location.href;
        form.hidden = true;
        showSuccess(true);
      })
      .catch(function () {
        // Fall back to a native POST so the message is never silently lost.
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
        form.submit();
      });
  });
})();
