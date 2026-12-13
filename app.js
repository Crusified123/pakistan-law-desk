/* Pakistan Law Desk v1.0. No backend, no analytics, no storage, no network calls except loading its own files. */
(function () {
  'use strict';

  // ---------- Interface strings. Every Urdu string is a draft [TO REVIEW]. ----------
  var STR = {
    en: {
      skip: 'Skip to content', app_name: 'Pakistan Law Desk', draft_tag: 'v1.0',
      tagline: 'Free research aid for lawyers, judges and students.',
      draft_banner: 'Urdu text is a draft awaiting review.',
      update_ready: 'A new version is available.', reload: 'Reload',
      tab_limit: 'Limitation check', tab_checklists: 'Checklists', tab_sources: 'Official sources',
      tab_citations: 'Citations', tab_glossary: 'Glossary', tab_feedback: 'Feedback', tab_about: 'About',
      not_advice: 'General information only, not legal advice. Verify every point against the official text.',
      content_en: 'Legal content is in English for now; an Urdu version will follow review.',
      claim_type: 'Type of claim', trigger_date: 'Trigger date (see the rule above)',
      filing_date: 'Date you intend to file (optional)',
      date_hint: 'If no date picker appears, type the date as yyyy-mm-dd.',
      calc: 'Calculate', period: 'Period', starts: 'Time starts', source: 'Source', checked: 'Checked',
      last_date: 'Last date by simple count', manual_checks: 'Check these before relying on the date',
      weekend_flag: 'The last date falls on a weekend. Check s.4 (court closed) and the court calendar.',
      filing_after: 'Your filing date is after the last date by simple count. Look at the checks below before drawing any conclusion.',
      filing_before: 'Your filing date is on or before the last date by simple count. This is not a finding that the claim is in time.',
      need_date: 'Enter a valid trigger date (yyyy-mm-dd).',
      method: 'Method: the trigger date is excluded (s.12(1)); for years and months the last date is the same date in the final year or month, or the last day of that month if it has no such date.',
      result_advice: 'Not legal advice. This is a simple count only. The correct Article, the trigger date and the exclusions are for you to decide.',
      years: 'years', months: 'months',
      verified: 'Verified', partly_verified: 'Partly verified', unverified: 'Unverified',
      last_verified: 'Last verified', office_steps: 'Office steps (practice reminders, not legal rules)',
      open_source: 'Open source',
      fb_intro: 'Report an error or suggest a correction. Nothing is sent by this app: you choose to open your own mail app or save a text file. Do not include client names or case details.',
      fb_topic: 'Topic', fb_error: 'Error in content', fb_source: 'Broken or better source', fb_urdu: 'Urdu translation', fb_other: 'Other',
      fb_text: 'Your message', fb_mail: 'Open in mail app', fb_save: 'Save as text file',
      fb_empty: 'Write a message first.', fb_saved: 'Text file created. Nothing was sent.', fb_opened: 'Your mail app should open. Add the recipient yourself; nothing is sent until you press send.',
      glossary_note: 'Working draft. Urdu terms are awaiting review by a fluent reviewer.',
      to_review: 'to review',
      about_1: 'Version 1.0, content checked on 12–13 December 2026.',
      offline: 'Works offline after the first visit. Stores nothing and sends nothing.',
      about_3: 'Each entry shows its status (verified, partly verified, unverified), its source and the date it was checked.',
      about_4: 'Statute text is summarised with short quoted phrases. Always read the official text.',
      footer: 'Not legal advice. The maintainer is not responsible for reliance on this tool without checking the official text.',
      lang_btn: 'اردو', lang_label: 'Switch to Urdu',
      load_error: 'Could not load the data files. Reload the page while online.'
    },
    ur: {
      skip: 'مواد پر جائیں', app_name: 'پاکستان لاء ڈیسک', draft_tag: 'v1.0',
      tagline: 'وکلاء، ججوں اور طلبہ کے لیے مفت تحقیقی معاون۔',
      draft_banner: 'اردو متن مسودہ ہے اور نظرِ ثانی باقی ہے۔',
      update_ready: 'نیا ورژن دستیاب ہے۔', reload: 'دوبارہ لوڈ کریں',
      tab_limit: 'میعاد کی جانچ', tab_checklists: 'چیک لسٹیں', tab_sources: 'سرکاری ذرائع',
      tab_citations: 'نظائر', tab_glossary: 'فرہنگ', tab_feedback: 'رائے', tab_about: 'تعارف',
      not_advice: 'یہ صرف عمومی معلومات ہیں، قانونی مشورہ نہیں۔ ہر نکتہ سرکاری متن سے تصدیق کریں۔',
      content_en: 'قانونی مواد فی الحال انگریزی میں ہے؛ اردو ترجمہ نظرِ ثانی کے بعد آئے گا۔',
      claim_type: 'دعوے کی قسم', trigger_date: 'آغازِ میعاد کی تاریخ (اوپر قاعدہ دیکھیں)',
      filing_date: 'دائر کرنے کی متوقع تاریخ (اختیاری)',
      date_hint: 'اگر تاریخ کا انتخاب نظر نہ آئے تو تاریخ yyyy-mm-dd کی صورت میں لکھیں۔',
      calc: 'حساب کریں', period: 'مدت', starts: 'میعاد کا آغاز', source: 'ماخذ', checked: 'جانچ کی تاریخ',
      last_date: 'سادہ گنتی کے مطابق آخری تاریخ', manual_checks: 'اس تاریخ پر انحصار سے پہلے یہ جانچیں',
      weekend_flag: 'آخری تاریخ ہفتہ وار تعطیل پر ہے۔ دفعہ 4 اور عدالتی کیلنڈر دیکھیں۔',
      filing_after: 'آپ کی تاریخِ دائرگی سادہ گنتی کی آخری تاریخ کے بعد ہے۔ کوئی نتیجہ اخذ کرنے سے پہلے نیچے دی گئی جانچ دیکھیں۔',
      filing_before: 'آپ کی تاریخِ دائرگی سادہ گنتی کی آخری تاریخ سے پہلے یا اسی دن ہے۔ یہ اس بات کا فیصلہ نہیں کہ دعویٰ میعاد کے اندر ہے۔',
      need_date: 'آغازِ میعاد کی درست تاریخ درج کریں (yyyy-mm-dd)۔',
      method: 'طریقہ: آغاز کا دن شمار نہیں ہوتا (دفعہ 12(1))؛ سال اور مہینے کی مدت میں آخری تاریخ آخری سال یا مہینے کی وہی تاریخ ہوتی ہے، یا اگر وہ تاریخ موجود نہ ہو تو اس مہینے کا آخری دن۔',
      result_advice: 'یہ قانونی مشورہ نہیں۔ یہ صرف سادہ گنتی ہے۔ درست آرٹیکل، آغاز کی تاریخ اور استثنیٰ کا فیصلہ آپ کا ہے۔',
      years: 'سال', months: 'مہینے',
      verified: 'تصدیق شدہ', partly_verified: 'جزوی طور پر تصدیق شدہ', unverified: 'غیر تصدیق شدہ',
      last_verified: 'آخری تصدیق', office_steps: 'دفتری اقدامات (عملی یاددہانی، قانونی قاعدہ نہیں)',
      open_source: 'ماخذ کھولیں',
      fb_intro: 'غلطی کی نشاندہی یا درستی کی تجویز دیں۔ یہ ایپ کچھ نہیں بھیجتی: آپ خود اپنی میل ایپ کھولیں یا ٹیکسٹ فائل محفوظ کریں۔ مؤکل کے نام یا مقدمے کی تفصیل شامل نہ کریں۔',
      fb_topic: 'موضوع', fb_error: 'مواد میں غلطی', fb_source: 'خراب یا بہتر ماخذ', fb_urdu: 'اردو ترجمہ', fb_other: 'دیگر',
      fb_text: 'آپ کا پیغام', fb_mail: 'میل ایپ میں کھولیں', fb_save: 'ٹیکسٹ فائل محفوظ کریں',
      fb_empty: 'پہلے پیغام لکھیں۔', fb_saved: 'ٹیکسٹ فائل بن گئی۔ کچھ نہیں بھیجا گیا۔', fb_opened: 'آپ کی میل ایپ کھلنی چاہیے۔ وصول کنندہ خود شامل کریں؛ بھیجنے کا بٹن دبانے تک کچھ نہیں جاتا۔',
      glossary_note: 'ابتدائی مسودہ۔ اردو اصطلاحات کی نظرِ ثانی باقی ہے۔',
      to_review: 'نظرِ ثانی باقی',
      about_1: 'ورژن 1.0، مواد کی جانچ 12–13 دسمبر 2026۔',
      offline: 'پہلی بار کے بعد بغیر انٹرنیٹ کام کرتا ہے۔ کچھ محفوظ یا ارسال نہیں کرتا۔',
      about_3: 'ہر اندراج کی حیثیت (تصدیق شدہ، جزوی، غیر تصدیق شدہ)، ماخذ اور جانچ کی تاریخ درج ہے۔',
      about_4: 'قانونی متن کا خلاصہ مختصر اقتباسات کے ساتھ دیا گیا ہے۔ ہمیشہ سرکاری متن پڑھیں۔',
      footer: 'یہ قانونی مشورہ نہیں۔ سرکاری متن جانچے بغیر اس پر انحصار کی ذمہ داری منتظم پر نہیں۔',
      lang_btn: 'English', lang_label: 'انگریزی میں دیکھیں',
      load_error: 'ڈیٹا فائلیں لوڈ نہیں ہو سکیں۔ انٹرنیٹ کے ساتھ صفحہ دوبارہ لوڈ کریں۔'
    }
  };

  var lang = 'en';
  var DATA = {};
  function t(k) { return (STR[lang] && STR[lang][k]) || STR.en[k] || k; }
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'cls') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function badge(status) { return el('span', { cls: 'status ' + status, text: t(status) }); }
  function safeUrl(u) { return /^https:\/\//.test(u || '') ? u : null; }
  function meta(item) {
    var kids = [];
    var u = safeUrl(item.source_url);
    if (u) kids.push(el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', text: t('open_source') }), ' · ');
    kids.push(t('checked') + ': ' + item.checked_on);
    return el('div', { cls: 'meta' }, kids);
  }

  // ---------- Language ----------
  function applyLang() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    var b = $('lang');
    b.textContent = t('lang_btn'); b.setAttribute('aria-label', t('lang_label'));
    b.setAttribute('lang', lang === 'ur' ? 'en' : 'ur');
    $('ur-banner').classList.toggle('hide', lang !== 'ur');
    document.querySelectorAll('.en-only').forEach(function (n) { n.classList.toggle('hide', lang !== 'ur'); });
    if (DATA.statutes) renderAll();
  }
  $('lang').addEventListener('click', function () { lang = lang === 'en' ? 'ur' : 'en'; applyLang(); });

  // ---------- Tabs (WAI-ARIA tabs pattern) ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      $(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var rtl = document.documentElement.dir === 'rtl';
      var next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (next) { e.preventDefault(); select(tabs[(i + next + tabs.length) % tabs.length], true); }
      else if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });

  // ---------- Date maths in UTC ----------
  function parseYMD(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((s || '').trim());
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return dt;
  }
  function daysInMonth(y, m0) { return new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(); }
  // Exported for tests: last day of a period, with the start date excluded (s.12(1)).
  function addPeriod(start, n, unit) {
    var y = start.getUTCFullYear(), m = start.getUTCMonth(), d = start.getUTCDate();
    if (unit === 'days') return new Date(Date.UTC(y, m, d + n));
    var total = m + (unit === 'years' ? n * 12 : n);
    var ny = y + Math.floor(total / 12), nm = ((total % 12) + 12) % 12;
    return new Date(Date.UTC(ny, nm, Math.min(d, daysInMonth(ny, nm))));
  }
  window.PLD_addPeriod = addPeriod; window.PLD_parseYMD = parseYMD;
  function fmt(d) {
    var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var W = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return W[d.getUTCDay()] + ', ' + String(d.getUTCDate()).padStart(2, '0') + ' ' + M[d.getUTCMonth()] + ' ' + d.getUTCFullYear() +
      ' (' + d.toISOString().slice(0, 10) + ')';
  }

  // ---------- Limitation ----------
  function currentArticle() {
    var id = $('claim').value;
    return DATA.statutes.limitation_articles.filter(function (a) { return a.id === id; })[0];
  }
  function renderLimitInfo() {
    var a = currentArticle(); if (!a) return;
    var info = $('claim-info'); info.textContent = '';
    info.appendChild(el('span', { text: t('period') + ': ' + a.period + ' ' + t(a.unit) + '. ' + t('starts') + ': ' + a.trigger + '. ' }));
    info.appendChild(badge(a.status));
    info.appendChild(el('br'));
    info.appendChild(el('span', { text: a.text }));
    info.appendChild(meta(a));
    $('trigger-label').textContent = a.trigger_label;
  }
  function renderClaimSelect() {
    var sel = $('claim'), keep = sel.value;
    sel.textContent = '';
    DATA.statutes.limitation_articles.forEach(function (a) { sel.appendChild(el('option', { value: a.id, text: a.title })); });
    if (keep) sel.value = keep;
    renderLimitInfo();
  }
  $('claim').addEventListener('change', function () { renderLimitInfo(); $('limit-out').textContent = ''; });
  $('limit-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var out = $('limit-out'); out.textContent = '';
    var a = currentArticle();
    var start = parseYMD($('trigger').value);
    if (!start) { out.appendChild(el('div', { cls: 'result', role: 'alert', text: t('need_date') })); return; }
    var last = addPeriod(start, a.period, a.unit);
    var box = el('div', { cls: 'result' });
    box.appendChild(el('p', { text: a.title }));
    box.appendChild(el('p', {}, [t('last_date') + ': ', el('span', { cls: 'big', text: fmt(last) })]));
    var wd = last.getUTCDay();
    if (wd === 0 || wd === 6) box.appendChild(el('p', { cls: 'warnline', text: t('weekend_flag') }));
    var filing = parseYMD($('filing').value);
    if (filing) box.appendChild(el('p', { cls: filing > last ? 'warnline' : '', text: filing > last ? t('filing_after') : t('filing_before') }));
    box.appendChild(el('p', { cls: 'small', text: t('method') }));
    box.appendChild(el('h3', { text: t('manual_checks') }));
    var ul = el('ul');
    DATA.statutes.limitation_rules.forEach(function (r) {
      ul.appendChild(el('li', {}, [r.title + ': ' + r.text + ' ', badge(r.status), meta(r)]));
    });
    ul.appendChild(el('li', { text: 'Continuing cause of action, special laws with their own period, and acknowledgment or part-payment: check separately.' }));
    box.appendChild(ul);
    box.appendChild(el('p', { cls: 'notice', text: t('result_advice') }));
    out.appendChild(box);
  });

  // ---------- Lists ----------
  function heading(panel, key) { panel.textContent = ''; panel.appendChild(el('h2', { text: t(key) })); panel.appendChild(el('p', { cls: 'notice', text: t('not_advice') })); }
  function renderChecklists() {
    var p = $('checks'); heading(p, 'tab_checklists');
    DATA.checklists.lists.forEach(function (l) {
      p.appendChild(el('h3', { text: l.title }));
      p.appendChild(el('p', { cls: 'meta', text: t('last_verified') + ': ' + l.last_verified }));
      var ol = el('ol');
      l.steps.forEach(function (s) { ol.appendChild(el('li', {}, [el('strong', { text: s.title + ': ' }), s.text + ' ', badge(s.status), meta(s)])); });
      p.appendChild(ol);
      if (l.office_steps && l.office_steps.length) {
        p.appendChild(el('p', { cls: 'small', text: t('office_steps') }));
        var ul = el('ul'); l.office_steps.forEach(function (o) { ul.appendChild(el('li', { text: o })); }); p.appendChild(ul);
      }
    });
  }
  function renderItems(panelId, key, items) {
    var p = $(panelId); heading(p, key);
    items.forEach(function (s) {
      var div = el('div', { cls: 'item' });
      var u = safeUrl(s.source_url);
      div.appendChild(el('p', {}, [el('strong', { text: s.title }), ' ', badge(s.status)]));
      div.appendChild(el('p', { cls: 'small', text: s.text + (s.note ? ' ' + s.note : '') }));
      if (u) div.appendChild(el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', text: u }));
      div.appendChild(el('div', { cls: 'meta', text: t('checked') + ': ' + s.checked_on }));
      p.appendChild(div);
    });
  }
  function renderGlossary() {
    var p = $('gloss'); heading(p, 'tab_glossary');
    p.appendChild(el('p', { cls: 'small', text: t('glossary_note') }));
    var dl = el('dl');
    DATA.glossary.terms.forEach(function (g) {
      dl.appendChild(el('dt', {}, [g.title + ' — ', el('span', { lang: 'ur', dir: 'rtl', text: g.urdu }), ' ', el('span', { cls: 'status partly_verified', text: t('to_review') })]));
      dl.appendChild(el('dd', { text: g.text }));
    });
    p.appendChild(dl);
  }
  function renderAll() {
    renderClaimSelect(); renderChecklists();
    renderItems('sources', 'tab_sources', DATA.sources.official);
    renderItems('cites', 'tab_citations', DATA.sources.citations);
    renderGlossary();
  }

  // ---------- Feedback: no network, no storage ----------
  function fbBody() {
    var txt = $('fb-text').value.trim();
    if (!txt) { $('fb-msg').textContent = t('fb_empty'); return null; }
    var topic = $('fb-topic').options[$('fb-topic').selectedIndex].text;
    return { subject: 'Pakistan Law Desk feedback: ' + topic, body: txt + '\n\n(Version 1.0)' };
  }
  $('fb-mail').addEventListener('click', function () {
    var f = fbBody(); if (!f) return;
    // No recipient is filled in: the user adds it in their own mail app.
    window.location.href = 'mailto:?subject=' + encodeURIComponent(f.subject) + '&body=' + encodeURIComponent(f.body);
    $('fb-msg').textContent = t('fb_opened');
  });
  $('fb-save').addEventListener('click', function () {
    var f = fbBody(); if (!f) return;
    var blob = new Blob([f.subject + '\n\n' + f.body], { type: 'text/plain;charset=utf-8' });
    var a = el('a', { href: URL.createObjectURL(blob), download: 'pakistan-law-desk-feedback.txt' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    $('fb-msg').textContent = t('fb_saved');
  });

  // ---------- Load data ----------
  function load(name) { return fetch('data/' + name + '.json').then(function (r) { if (!r.ok) throw new Error(name); return r.json(); }); }
  Promise.all(['statutes', 'checklists', 'sources', 'glossary'].map(load)).then(function (r) {
    DATA = { statutes: r[0], checklists: r[1], sources: r[2], glossary: r[3] };
    applyLang();
  }).catch(function () {
    $('limit-out').appendChild(el('div', { cls: 'result', role: 'alert', text: t('load_error') }));
  });

  // ---------- Offline ----------
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('service-worker.js').then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        w && w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) $('update').classList.remove('hide');
        });
      });
    }).catch(function () {});
    $('reload').addEventListener('click', function () { location.reload(); });
  }
})();
