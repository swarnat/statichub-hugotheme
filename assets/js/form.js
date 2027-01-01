// Formular: Schritte, bedingte Felder, Fehlermeldungen am Feld, Spamfalle.
// Ohne Skript bleibt ein gewöhnliches Formular mit allen Feldern untereinander, das der Browser prüft.
// Feldnamen verdecken Eigenschaften des Formulars (name="action"), deshalb hier nur getAttribute und Selektoren.
const CONTROLS = 'input:not([type=hidden]),select,textarea';

function form(form) {
  const $ = (s) => form.querySelector(s);
  const all = (s, root = form) => [...root.querySelectorAll(s)];
  const fields = all('.field');
  const steps = all('.form__step');
  const multi = steps.length > 1;
  const items = all('.form__steps li');
  const progress = $('.form__progress');
  const [back, next, send] = ['back', 'next', 'send'].map((n) => $(`[data-${n}]`));
  const trap = $('[name=_website]');
  const canSend = form.hasAttribute('action');
  const start = Date.now();
  const id = form.getAttribute('id');
  let current = 0;

  form.setAttribute('novalidate', '');

  // Bedingungen

  const valuesOf = (name) => all(`[name="${name}"]:not(:disabled)`)
    .filter((c) => !/^(radio|checkbox)$/.test(c.type) || c.checked)
    .map((c) => c.value.trim()).filter(Boolean);
  const holds = (json) => {
    const [name, not, wanted] = JSON.parse(json);
    const values = valuesOf(name);
    return wanted.length ? values.some((v) => wanted.includes(v)) !== not : values.length > 0;
  };
  const conditional = fields.filter((f) => f.dataset.showIf || f.dataset.requiredIf)
    .map((el) => ({ el, always: 'required' in el.dataset || !!el.querySelector('[required]') }));

  function apply() {
    // Ein ausgeblendetes Feld zählt als leer. Hängt eins am anderen, braucht es mehrere Durchgänge;
    // begrenzt, damit sich zwei gegenseitig abhängige Felder nicht endlos umschalten.
    for (let round = 0, changed = true; changed && round <= conditional.length; round++) {
      changed = false;
      for (const { el, always } of conditional) {
        const visible = !el.dataset.showIf || holds(el.dataset.showIf);
        const required = always || (!!el.dataset.requiredIf && holds(el.dataset.requiredIf));
        if (el.hidden === visible) changed = true;
        el.hidden = !visible;
        const star = el.querySelector('abbr');
        if (star) star.hidden = !required;
        for (const c of all(CONTROLS, el)) {
          c.disabled = !visible;
          if (c.type !== 'checkbox' || !el.matches('fieldset')) c.required = required;
        }
        if (el.matches('fieldset.field--checkbox')) el.toggleAttribute('data-any', required);
      }
    }
  }

  // Prüfung

  function check(field) {
    if (field.hidden) return true;
    const controls = all(CONTROLS, field);
    const first = controls[0];
    if (!first) return true;
    if (field.matches('fieldset.field--checkbox')) {
      first.setCustomValidity('any' in field.dataset && !controls.some((c) => c.checked) ? form.dataset.choose : '');
    }
    const message = controls.find((c) => !c.validity.valid)?.validationMessage ?? '';
    let slot = field.querySelector('.field__error');
    if (message && !slot) {
      slot = document.createElement('span');
      slot.className = 'field__error';
      slot.id = `${id}-e${fields.indexOf(field)}`;
      field.append(slot);
    }
    if (slot) { slot.textContent = message; slot.hidden = !message; }
    field.classList.toggle('is-invalid', !!message);
    for (const c of controls) {
      c.toggleAttribute('aria-invalid', false);
      if (message) c.setAttribute('aria-invalid', 'true');
      const ids = (c.getAttribute('aria-describedby') ?? '').split(' ').filter((i) => i && i !== slot?.id);
      if (message) ids.push(slot.id);
      if (ids.length) c.setAttribute('aria-describedby', ids.join(' ')); else c.removeAttribute('aria-describedby');
    }
    return !message;
  }

  function validate(root) {
    const wrong = fields.filter((f) => root.contains(f)).filter((f) => !check(f));
    if (!wrong.length) return true;
    const step = steps.indexOf(wrong[0].closest('.form__step'));
    if (multi && step >= 0 && step !== current) show(step, false);
    all(CONTROLS, wrong[0]).find((c) => !c.validity.valid)?.focus();
    return false;
  }

  // Schritte

  function show(index, focus = true) {
    current = index;
    const last = index === steps.length - 1;
    steps.forEach((s, i) => { s.hidden = i !== index; });
    items.forEach((li, i) => {
      li.classList.toggle('is-done', i < index);
      li.classList.toggle('is-current', i === index);
      if (i === index) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      li.firstElementChild.disabled = i >= index;
    });
    const heading = steps[index].querySelector('h3');
    progress.textContent = progress.dataset.text.replace('{current}', index + 1).replace('{title}', heading.textContent);
    back.hidden = index === 0;
    // Die Eingabetaste löst den ersten aktiven Sendeknopf aus: das muss immer der sichtbare sein
    next.hidden = next.disabled = last;
    send.hidden = $('.form__end').hidden = !last;
    if (focus) {
      heading.focus({ preventScroll: true });
      if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start' });
    }
  }

  // Ereignisse

  form.addEventListener('input', ({ target }) => {
    const output = target.type === 'range' && target.parentElement.querySelector('output');
    if (output) output.value = target.value;
    apply();
    const field = target.closest('.field');
    if (field?.classList.contains('is-invalid')) check(field);
  });
  // Erst beim Verlassen prüfen, und nur was ausgefüllt ist: niemand soll beim Durchtippen angemahnt werden
  form.addEventListener('focusout', ({ target }) => {
    const field = target.closest('.field');
    if (field && target.matches(CONTROLS) && target.value && !/^(radio|checkbox)$/.test(target.type)) check(field);
  });
  back?.addEventListener('click', () => show(current - 1));
  items.forEach((li, i) => li.firstElementChild.addEventListener('click', () => show(i)));

  form.addEventListener('submit', (e) => {
    if (multi && current < steps.length - 1) {
      e.preventDefault();
      if (validate(steps[current])) show(current + 1);
      return;
    }
    const blocked = trap.value !== '';
    $('.form__blocked').hidden = !blocked;
    if (blocked || !validate(form) || !canSend) { e.preventDefault(); return; }
    $('[name=_seconds]').value = Math.round((Date.now() - start) / 1000);
    // Erst nach dem Absenden sperren, sonst bricht der Browser es ab
    setTimeout(() => { send.disabled = true; send.dataset.label = send.textContent; send.textContent = form.dataset.sending; });
  });

  // Zurück im Browser: Werte kommen ohne Ereignis wieder, und der Knopf wäre noch gesperrt
  addEventListener('pageshow', () => {
    if (send.dataset.label) { send.textContent = send.dataset.label; send.disabled = false; delete send.dataset.label; }
    apply();
    all('input[type=range]').forEach((r) => { r.parentElement.querySelector('output').value = r.value; });
  });

  apply();
  all('input[type=range]').forEach((r) => { r.parentElement.querySelector('output').value = r.value; });
  if (multi) show(0, false);
  form.classList.add('is-ready');
}

document.querySelectorAll('[data-form]').forEach(form);
