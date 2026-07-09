/* Gallery lightbox */
(function () {
  const group = document.querySelector('[data-lightbox-group]');
  if (!group) return;

  const triggers = Array.from(group.querySelectorAll('[data-lightbox-trigger]'));
  const lightbox = document.querySelector('[data-lightbox]');
  const imgEl = lightbox.querySelector('[data-lightbox-img]');
  const captionEl = lightbox.querySelector('[data-lightbox-caption]');
  const closeBtn = lightbox.querySelector('[data-lightbox-close]');
  const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
  const nextBtn = lightbox.querySelector('[data-lightbox-next]');

  let currentIndex = 0;
  let lastFocused = null;

  function show(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    const trigger = triggers[currentIndex];
    imgEl.src = trigger.getAttribute('data-full');
    imgEl.alt = trigger.getAttribute('data-caption') || '';
    captionEl.textContent = trigger.getAttribute('data-caption') || '';
  }

  function open(index) {
    lastFocused = document.activeElement;
    show(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  triggers.forEach((trigger, i) => {
    trigger.addEventListener('click', () => open(i));
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(currentIndex - 1));
  nextBtn.addEventListener('click', () => show(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });
})();
