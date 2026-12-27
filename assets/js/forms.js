/* Form validation, contact tabs and the job application.
   Everything is checked in the browser. Nothing is sent or stored. */
(function () {
  const { $, $$, esc, tx, icon, render, modal } = window.UI;

  /* ---------- Forms (validated here, never sent anywhere) ---------- */
  const messages = {
    required: 'Fill in this field.', select: 'Choose an option.',
    email: 'Enter an email address like name@example.com.',
    tel: 'Enter a phone number with 8 to 15 digits.',
    consent: 'Tick this box to continue.', short: 'Write at least 10 characters.',
    file: 'Choose your CV.', fileType: 'Use a PDF, DOC or DOCX file up to 5 MB.'
  };
  /* Phone keyboards set to Bangla type other digit characters: accept them */
  const digits = v => v.replace(/[\u09e6-\u09ef]/g, d => d.charCodeAt(0) - 0x9e6);
  function problem(el) {
    const v = el.type === 'file' ? '' : el.value.trim();
    if (el.type === 'checkbox') return el.required && !el.checked ? 'consent' : '';
    if (el.type === 'file') {
      const f = el.files[0];
      if (!f) return el.required ? 'file' : '';
      return /\.(pdf|docx?)$/i.test(f.name) && f.size <= 5 * 1024 * 1024 ? '' : 'fileType';
    }
    if (!v) return el.required ? (el.tagName === 'SELECT' ? 'select' : 'required') : '';
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'email';
    if (el.type === 'tel' && !(/^[+\d\s()-]+$/.test(digits(v)) && /^\d{8,15}$/.test(digits(v).replace(/\D/g, '')))) return 'tel';
    if (el.tagName === 'TEXTAREA' && v.length < 10) return 'short';
    return '';
  }
  function check(el) {
    const kind = problem(el);
    const box = el.closest('.field') || el.closest('.wide') || el.parentElement;
    let err = $('.error', box);
    if (!err) { err = document.createElement('span'); err.className = 'error'; err.id = `${el.id || el.name}-error`; box.append(err); }
    err.classList.toggle('show', !!kind);
    if (kind) err.innerHTML = tx(messages[kind]);
    el.setAttribute('aria-invalid', !!kind); el.setAttribute('aria-describedby', err.id);
    el.closest('.drop')?.setAttribute('aria-invalid', !!kind);
    return !kind;
  }
  const controls = f => [...f.elements].filter(e => e.matches('input:not([type=radio]), select, textarea'));
  function onForm(form, done) {
    form.noValidate = true;
    form.addEventListener('focusout', e => { if (e.target.matches('.input, select') && e.target.value) check(e.target); });
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = controls(form).filter(el => !check(el));
      $('.form-msg', form)?.remove();
      if (bad.length) {
        form.insertAdjacentHTML('beforeend', `<div class="form-msg bad" role="alert">${tx('Check the highlighted fields and try again.')}</div>`);
        bad[0].focus(); return;
      }
      done(Object.fromEntries(new FormData(form)), form);
    });
  }
  /* Replace this function with a request to your API when a backend exists. */
  function demoSent(_, form) {
    form.reset(); $$('[data-file-name]', form).forEach(n => { n.textContent = ''; });
    form.insertAdjacentHTML('beforeend', '<div class="form-msg good" role="status"></div>');
    const box = $('.form-msg', form);
    render(box, `<p>${tx('Your entries are valid, but this demo form did not send anything. To reach us, use WhatsApp or phone.')}</p>${UI.contactButtons()}`);
    box.scrollIntoView({ block: 'center' });
    UI.track('form_submit_attempt');
  }
  function filePicker(scope) {
    $$('.drop', scope).forEach(drop => {
      const input = $('input', drop), name = $('[data-file-name]', drop);
      input.addEventListener('change', () => { name.textContent = input.files[0]?.name || ''; check(input); });
      ['dragover', 'dragleave', 'drop'].forEach(t => drop.addEventListener(t, () => drop.classList.toggle('over', t === 'dragover')));
    });
  }

  /* ---------- Job application ---------- */
  UI.openApplication = function (job) {
    const field = (id, type, label, auto) => `<div class="field"><label for="ap-${id}">${tx(label)}</label><input class="input" id="ap-${id}" name="${id}" type="${type}" autocomplete="${auto}" required></div>`;
    const area = (id, label, req) => `<div class="field wide"><label for="ap-${id}">${tx(label)}</label><textarea class="input" id="ap-${id}" name="${id}"${req ? ' required' : ''}></textarea></div>`;
    modal({ title: 'Job application', tag: '<span class="chip warn">DEMO</span>', body: `<p class="muted">${tx('Demo vacancy. Your details and CV stay on your device; nothing is sent.')}</p>
      <form class="form" id="apply-form">${field('name', 'text', 'Full name', 'name')}${field('phone', 'tel', 'Phone number', 'tel')}${field('email', 'email', 'Email address', 'email')}
      <div class="field"><label for="ap-position">${tx('Position')}</label><select class="input" id="ap-position" name="position" required>${GVN.jobs.map(j => `<option value="${esc(j.title)}"${j === job ? ' selected' : ''}>${esc(j.title)}</option>`).join('')}</select></div>
      ${field('education', 'text', 'Highest education', 'off')}${field('experience', 'text', 'Work experience', 'off')}
      <div class="field wide"><span class="label">${tx('CV')}</span><div class="drop">${icon('upload')}<b>${tx('Choose a file or drop it here')}</b><span class="muted small">${tx('PDF, DOC or DOCX, up to 5 MB')}</span><span class="chip good" data-file-name></span><input type="file" id="ap-resume" name="cv" accept=".pdf,.doc,.docx" aria-label="CV" required></div></div>
      ${area('cover', 'Cover letter', true)}
      <div class="wide"><label class="check"><input type="checkbox" id="ap-consent" name="consent" required><span>${tx('I agree to the privacy policy.')}</span></label></div>
      <button class="btn gold wide" type="submit">${tx('Check my application')}</button></form>` });
    filePicker(UI.dialog); onForm($('#apply-form'), demoSent);
  };

  /* ---------- Contact tabs and forms ---------- */
  $$('[data-form]').forEach(f => onForm(f, demoSent));
  const tabs = $('[role="tablist"]');
  if (tabs) {
    const all = $$('[role="tab"]', tabs);
    const show = (tab, focus) => all.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; if (on && focus) t.focus(); });
    tabs.addEventListener('click', e => { const t = e.target.closest('[role="tab"]'); if (t) show(t); });
    tabs.addEventListener('keydown', e => { if (/Arrow(Left|Right)/.test(e.key)) show(all[(all.indexOf(document.activeElement) + 1) % all.length], true); });
    const hash = () => { if (location.hash === '#consultation') { show(all[1]); $('#forms').scrollIntoView(); } };
    addEventListener('hashchange', hash); hash();
  }
})();
