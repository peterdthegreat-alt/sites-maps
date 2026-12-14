// Demo only: forms check required fields and confirm without sending anything.
document.querySelectorAll('[data-demo-form]').forEach((form) => {
  const status = form.querySelector('.form__status');
  const file = form.querySelector('input[type="file"]');
  if (file) {
    const hint = form.querySelector('.upload__hint');
    const empty = hint.textContent;
    file.addEventListener('change', () => {
      const n = file.files.length;
      hint.textContent = n === 0 ? empty : n === 1 ? file.files[0].name : n + ' files chosen';
    });
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const missing = [...form.querySelectorAll('[required]')].filter((el) => !el.value.trim());
    if (missing.length) {
      missing.forEach((el) => el.setAttribute('aria-invalid', 'true'));
      missing[0].focus();
      status.textContent = 'Fill in the highlighted fields.';
      status.className = 'form__status is-error';
      return;
    }
    status.textContent = form.dataset.demoForm + ' In this demo nothing is sent.';
    status.className = 'form__status is-ok';
  });
});

// Videos load from YouTube only after a click.
document.querySelectorAll('[data-video]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.video + '?autoplay=1';
    frame.title = btn.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    btn.replaceWith(frame);
  });
});
