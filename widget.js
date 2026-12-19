// Embeddable chat widget in a Shadow DOM, so the host page's styles do not leak in.
(function () {
  'use strict';
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<link rel="stylesheet" href="widget.css">
    <button class="launch" type="button" aria-expanded="false">Ask us</button>
    <section class="panel" aria-label="Assistant" hidden>
      <header><strong>Demo Garage assistant</strong><button type="button" class="close" aria-label="Close">×</button></header>
      <div class="log" role="log" aria-live="polite"></div>
      <form><input aria-label="Your question" placeholder="Type your question" maxlength="500"><button>Send</button></form>
    </section>`;
  const $ = (s) => root.querySelector(s);
  const add = (who, text) => {
    const p = document.createElement('p');
    p.className = who; p.textContent = text; // textContent: visitor text is never read as HTML
    $('.log').appendChild(p); p.scrollIntoView({ block: 'nearest' });
  };
  const toggle = (open) => { $('.panel').hidden = !open; $('.launch').hidden = open; $('.launch').setAttribute('aria-expanded', open); if (open) $('input').focus(); };
  const ask = (q) => {
    add('you', window.Assistant.redact(q));
    const r = window.Assistant.answer(KB, q);
    add('bot', r.reply + (r.source ? ` (source: ${r.source})` : ''));
  };
  $('.launch').onclick = () => toggle(true);
  $('.close').onclick = () => toggle(false);
  $('form').onsubmit = (e) => { e.preventDefault(); const q = $('input').value.trim(); if (q) { ask(q); $('input').value = ''; } };
  add('bot', 'Hello. Ask about hours, prices, location or changes.');
  if (location.search === '?demo') { toggle(true); ['What are your opening hours?', 'Do you repair boats?'].forEach(ask); }
})();
