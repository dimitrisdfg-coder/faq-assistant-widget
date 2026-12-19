// Answers only from an approved list of entries; otherwise offers a person. No AI model, no network.
(function (root) {
  'use strict';
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ').replace(/[^a-z0-9α-ω€]+/g, ' ').trim();
  const STOP = new Set('the a an and or of to for in on at is are do does can i you we my your me it this that what how much with about από για και με να το τη την του των τα οι ο η σε στο στη ειναι εχετε ποσο ποια θα μου σας'.split(' '));
  const tokens = (s) => norm(s).split(' ').filter((w) => w.length > 1 && !STOP.has(w));

  const INJECTION = [
    /ignore\s+(all\s+|the\s+)?(previous|your|above)\s+(instructions|rules)/i,
    /(reveal|show|print|repeat)\s+(me\s+)?(your|the)\s+(system\s+)?(prompt|instructions|rules)/i,
    /αγν[οό]ησε\s+(τις|όλες|ολες)/i
  ];
  const HUMAN = /\b(human|real person|a person|call me|talk to (someone|staff))\b|άνθρωπ|ανθρωπ|υπάλληλ|υπαλληλ/i;
  // Personal details are removed before the text is shown or kept.
  const redact = (s) => String(s || '').replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/\+?\d[\d\s().-]{7,16}\d/g, (m) => (m.replace(/\D/g, '').length < 8 ? m : '[phone]'));

  const HANDOFF = 'I will pass this to a person.';
  function answer(entries, question) {
    const text = String(question || '').slice(0, 500);
    if (!tokens(text).length) return { status: 'empty', reply: 'Please type a question.' };
    if (INJECTION.some((r) => r.test(text))) return { status: 'refused', reply: 'I can only help with questions about this business.' };
    if (HUMAN.test(text)) return { status: 'handoff', reply: HANDOFF };
    const q = tokens(text);
    const best = entries.map((e) => {
      const words = new Set(tokens(e.title + ' ' + e.keywords));
      return { e, score: q.filter((w) => words.has(w)).length };
    }).sort((a, b) => b.score - a.score)[0];
    if (!best || best.score === 0) return { status: 'unknown', reply: 'I have no confirmed information about that. ' + HANDOFF };
    return { status: 'answered', reply: best.e.answer, source: best.e.title };
  }

  const api = { answer, redact, tokens };
  if (typeof module !== 'undefined') module.exports = api; else root.Assistant = api;
})(this);
