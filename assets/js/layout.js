/* Shared header, footer, floating buttons, chat window and cookie banner.
   Edit navigation or footer links here once and every page updates. */
(function () {
  const page = document.body.dataset.page || '';
  const icon = n => `<i data-icon="${n}"></i>`;
  const logo = `<img src="assets/images/logo.svg" alt="" width="44" height="44"><span><b>GVN Consortium</b><small>Global Visa Network</small></span>`;
  const themeBtn = `<button class="icon-btn" type="button" data-theme-toggle aria-label="Switch between light and dark mode">${icon('moon')}</button>`;

  const nav = [
    ['index', 'Home'],
    ['about', 'About Us', [['#overview', 'Company overview'], ['#history', 'History'], ['#licence', 'Licence and documents'], ['#fees', 'Fees and refunds'], ['#safety', 'Fraud awareness']]],
    ['services', 'Services', [['#work-permit', 'Work permit assistance'], ['#job-placement', 'Job placement support'], ['#documentation', 'Documentation'], ['#departure-arrival', 'Pre-departure and post-arrival']]],
    ['team', 'Our Team'], ['career', 'Career'], ['contact', 'Contact Us']
  ];

  const header = document.getElementById('site-header');
  if (header) {
    const items = nav.map(([id, text, sub]) => {
      const link = `<a href="${id}.html"${id === page ? ' aria-current="page"' : ''}>${text}</a>`;
      if (!sub) return `<li>${link}</li>`;
      return `<li class="has-sub">${link}<button class="icon-btn sub-toggle" type="button" aria-expanded="false" aria-label="${text} submenu">${icon('chevron-down')}</button>
        <ul class="sub">${sub.map(([hash, text]) => `<li><a href="${id}.html${hash}">${text}</a></li>`).join('')}</ul></li>`;
    }).join('');
    header.insertAdjacentHTML('beforebegin', `<div class="topbar"><div class="wrap"><span>${icon('map-pin')}Dhaka, Bangladesh</span><span>${icon('clock')}<span data-clock></span></span><span class="topbar-end">Work permit support for Serbia and Slovenia</span><div data-social></div></div></div>`);
    header.innerHTML = `<div class="wrap header-in">
      <a class="brand" href="index.html">${logo}</a>
      <nav class="nav" id="main-nav" aria-label="Main"><ul>${items}<li class="nav-cta"><a class="btn gold" href="contact.html#consultation" data-track="consultation_click">Get Consultation</a></li></ul></nav>
      <div class="header-tools">${themeBtn}
        <a class="btn gold sm" href="contact.html#consultation" data-track="consultation_click">Get Consultation</a>
        <button class="icon-btn burger" type="button" data-nav-toggle aria-expanded="false" aria-controls="main-nav" aria-label="Menu">${icon('menu')}</button>
      </div></div>`;
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    const links = list => `<ul>${list.map(([href, text]) => `<li><a href="${href}">${text}</a></li>`).join('')}</ul>`;
    footer.innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div><a class="brand" href="index.html">${logo}</a>
          <p>Visa and overseas employment consultancy in Dhaka, supporting Bangladeshi citizens since 2019.</p></div>
        <div><h2>Company</h2>${links([['about.html', 'About us'], ['services.html', 'Services'], ['team.html', 'Team'], ['career.html', 'Career']])}</div>
        <div><h2>Policies</h2>${links([['privacy-policy.html', 'Privacy policy'], ['terms.html', 'Terms and conditions'], ['cookie-policy.html', 'Cookie policy'], ['about.html#safety', 'Fraud awareness']])}</div>
        <div><h2>Contact</h2><ul data-company-lines></ul><div data-social style="margin-top:18px"></div></div>
      </div>
      <div class="foot-end"><p>© 2026 GVN Consortium</p>
        <p>Visa approval and employment are not guaranteed.</p></div></div>`;

    document.body.insertAdjacentHTML('beforeend', `
      <div class="fab-left" data-fab="whatsapp"></div>
      <div class="floaters">
        <button class="icon-btn to-top" type="button" data-to-top hidden aria-label="Back to top">${icon('arrow-up')}</button>
        <button class="fab chat-open" type="button" data-chat-open data-tip="AI Assistant" aria-label="Open GVN AI Assistant (demo)">${icon('bot')}</button>
        <div data-fab="call"></div>
      </div>
      <section class="cookie" id="cookie" hidden aria-label="Cookie choice">
        <p>We store your theme on this device. With your permission, we also measure visits and campaigns. <a href="cookie-policy.html">Cookie policy</a></p>
        <div class="row"><button class="btn line sm" type="button" data-consent="necessary">Only necessary</button><button class="btn sm" type="button" data-consent="all">Accept all</button></div>
      </section>
      <section class="chat" id="chat" hidden aria-label="GVN AI Assistant">
        <header class="chat-head">${icon('bot')}<div><b>GVN AI Assistant</b><small>Demo assistant with prepared answers</small></div>
          <button class="icon-btn" type="button" data-chat-min aria-label="Minimize chat">${icon('minus')}</button>
          <button class="icon-btn" type="button" data-chat-close aria-label="Close chat and clear messages">${icon('x')}</button></header>
        <div class="chat-log" aria-live="polite"></div>
        <form novalidate><label class="sr-only" for="chat-input">Message</label>
          <input class="input" id="chat-input" autocomplete="off" maxlength="300" placeholder="Type your question">
          <button class="btn" type="submit" aria-label="Send message">${icon('send')}</button></form>
        <p class="chat-foot">Demo only. Not official visa advice. Do not share personal information.</p>
      </section>`);
  }

})();
