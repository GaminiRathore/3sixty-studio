/* Contact form: date min, honeypot + time-trap, WhatsApp fallback submission */
(function () {
  // Set date picker minimum to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const form = document.getElementById('booking-form');
  if (!form) return;

  // Time-trap: record when the form was rendered
  const loadedAt = Date.now();
  const tsField = document.getElementById('form-ts');
  if (tsField) tsField.value = String(loadedAt);

  // Spam checks shared by both submission paths.
  // Returns true when the submission looks like a bot.
  function isSpam() {
    const honeypot = form.querySelector('#company');
    if (honeypot && honeypot.value.trim() !== '') return true;
    // Real users take more than 3 seconds to fill a booking form
    if (Date.now() - loadedAt < 3000) return true;
    return false;
  }

  const action = form.getAttribute('action') || '';
  const hasRealEndpoint = action && !action.includes('REPLACE_WITH');

  form.addEventListener('submit', function (e) {
    if (isSpam()) {
      // Silent drop — don't tell bots they were caught
      e.preventDefault();
      return;
    }

    if (hasRealEndpoint) return; // let the normal POST proceed

    // No backend wired yet — fall back to WhatsApp
    e.preventDefault();

    const name    = (form.querySelector('#name')?.value || '').trim();
    const phone   = (form.querySelector('#phone')?.value || '').trim();
    const service = (form.querySelector('#service')?.value || '').trim();
    const date    = (form.querySelector('#date')?.value || '').trim();
    const time    = (form.querySelector('#time')?.value || '').trim();
    const message = (form.querySelector('#message')?.value || '').trim();

    const parts = [
      'Hi 3sixty, I\'d like to book an appointment.',
      name    ? 'Name: ' + name       : '',
      phone   ? 'Phone: ' + phone     : '',
      service ? 'Service: ' + service : '',
      date    ? 'Date: ' + date       : '',
      time    ? 'Time: ' + time       : '',
      message ? 'Notes: ' + message   : '',
    ].filter(Boolean).join('\n');

    const url = 'https://wa.me/917003815089?text=' + encodeURIComponent(parts);
    window.open(url, '_blank', 'noopener,noreferrer');
    window.location.href = '/thank-you';
  });
})();
