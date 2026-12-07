(() => {
  const D = window.SHOWCASE;
  const UI = {
    en: {
      skip: 'Skip to the software',
      nav_software: 'Software', nav_get: 'What you get', nav_contact: 'Contact',
      hero_title: 'Software built for the way Bangladeshi businesses work.',
      hero_lede: 'Real, working software for farms and distributors. Every screen runs in Bangla and English, on a phone or a desktop.',
      cta_see: 'See the software', cta_contact: 'Contact me',
      denom: 'working software',
      software_h: 'The software',
      software_p: 'Each one runs today, with a demo you can watch.',
      f_all: 'All', f_farm: 'Farm', f_business: 'Business',
      open: 'Open project', code: 'Code on GitHub',
      spec_h: 'Your software could be the next one.', spec_p: 'Tell me what slows your business down and we will see if software can fix it.', spec_cta: 'Start the conversation',
      get_h: 'What you get',
      get1_h: 'Bangla and English', get1_p: 'Switch language on any screen. Dates, numbers and taka amounts are shown the way people here read them.',
      get2_h: 'Made for phones', get2_p: 'Both apps open on a phone. FarmOps installs on the home screen and keeps working without a connection.',
      get3_h: 'Your data stays yours', get3_p: 'Each business sees only its own records, and roles decide who can see money.',
      get4_h: 'Tested behind the scenes', get4_p: 'Automated tests cover the main flows, so a change does not quietly break what already works.',
      contact_h: 'Tell me what your business needs.', contact_p: 'Send a short note about your business and what slows it down.',
      c_whatsapp: 'Message on WhatsApp', c_email: 'Send an email', c_github: 'Message me on GitHub',
      foot: '\u00a9 2026 Mohammad Khan',
      top: 'Back to top',
      // project page
      back: 'All software', problem_h: 'The problem', does_h: 'What it does', built_h: 'Built with', facts_h: 'At a glance',
      watch_h: 'Watch it work', next: 'Next software', prev: 'Previous software', notfound: 'That software is not here.', home: 'Back to the list',
      view_shot: 'Show screenshot',
      sample: 'Screens show sample data, not real customers.'
    },
    bn: {
      skip: 'সফটওয়্যারের অংশে যান',
      nav_software: 'সফটওয়্যার', nav_get: 'যা পাবেন', nav_contact: 'যোগাযোগ',
      hero_title: 'বাংলাদেশের ব্যবসা যেভাবে চলে, সেভাবেই বানানো সফটওয়্যার।',
      hero_lede: 'খামার ও পরিবেশকদের জন্য সত্যিকারের চালু সফটওয়্যার। প্রতিটি স্ক্রিন বাংলা ও ইংরেজিতে চলে, ফোনে এবং ডেস্কটপে।',
      cta_see: 'সফটওয়্যারগুলো দেখুন', cta_contact: 'যোগাযোগ করুন',
      denom: 'চালু সফটওয়্যার',
      software_h: 'সফটওয়্যারগুলো',
      software_p: 'প্রতিটিই আজ চালু আছে, দেখার মতো ভিডিওসহ।',
      f_all: 'সব', f_farm: 'খামার', f_business: 'ব্যবসা',
      open: 'প্রকল্প দেখুন', code: 'GitHub-এ কোড',
      spec_h: 'পরের সফটওয়্যারটা আপনার হতে পারে।', spec_p: 'আপনার ব্যবসার কোন কাজটা আটকে যায়, আমাকে বলুন। দেখি সফটওয়্যার দিয়ে ঠিক করা যায় কি না।', spec_cta: 'কথা শুরু করুন',
      get_h: 'যা পাবেন',
      get1_h: 'বাংলা ও ইংরেজি', get1_p: 'যেকোনো স্ক্রিনে ভাষা বদলান। তারিখ, সংখ্যা ও টাকার অঙ্ক দেখানো হয় এখানকার মানুষ যেভাবে পড়ে সেভাবে।',
      get2_h: 'ফোনের জন্য তৈরি', get2_p: 'দুটো অ্যাপই ফোনে খোলে। FarmOps হোম স্ক্রিনে ইনস্টল হয় এবং ইন্টারনেট ছাড়াও চলে।',
      get3_h: 'আপনার তথ্য আপনারই', get3_p: 'প্রতিটি ব্যবসা শুধু নিজের তথ্য দেখে, আর কে টাকার হিসাব দেখবে তা ভূমিকা ঠিক করে।',
      get4_h: 'পেছনে পরীক্ষা করা', get4_p: 'স্বয়ংক্রিয় পরীক্ষা মূল কাজগুলো যাচাই করে, তাই নতুন পরিবর্তন আগের চালু কাজ চুপচাপ নষ্ট করে না।',
      contact_h: 'আপনার ব্যবসার কী দরকার, আমাকে বলুন।', contact_p: 'আপনার ব্যবসা আর কোথায় আটকে যায়, তা নিয়ে ছোট একটা বার্তা পাঠান।',
      c_whatsapp: 'WhatsApp-এ বার্তা দিন', c_email: 'ইমেইল পাঠান', c_github: 'GitHub-এ বার্তা দিন',
      foot: '\u00a9 ২০২৬ মোহাম্মদ খান',
      top: 'উপরে ফিরুন',
      back: 'সব সফটওয়্যার', problem_h: 'সমস্যাটা কী', does_h: 'কী করে', built_h: 'যা দিয়ে তৈরি', facts_h: 'এক নজরে',
      watch_h: 'চলতে দেখুন', next: 'পরের সফটওয়্যার', prev: 'আগের সফটওয়্যার', notfound: 'এই সফটওয়্যারটা এখানে নেই।', home: 'তালিকায় ফিরুন',
      view_shot: 'স্ক্রিনশট দেখান',
      sample: 'স্ক্রিনে নমুনা তথ্য দেখানো হয়েছে, সত্যিকারের গ্রাহকের নয়।'
    }
  };

  const stored = (() => { try { return localStorage.getItem('lang'); } catch { return null; } })();
  let lang = stored === 'bn' || stored === 'en' ? stored : (navigator.language || '').toLowerCase().startsWith('bn') ? 'bn' : 'en';

  const t = k => UI[lang][k];
  const L = o => (o && (o[lang] ?? o.en)) ?? '';
  const num = n => lang === 'bn' ? String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(n);
  const serial = i => '\u2116 ' + num(String(i + 1).padStart(3, '0'));
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids) if (k) n.append(k);
    return n;
  };
  const $ = (s, r = document) => r.querySelector(s);
  const ICONS = { left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6', out: 'M7 17L17 7M9 7h8v8' };
  const ico = name => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'ico'); svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', ICONS[name]); svg.append(path);
    return svg;
  };
  const page = document.body.dataset.page;
  const projects = D.projects;
  let filter = 'all';
  let heroIndex = 0;
  let shotIndex = 0;

  /* ---------- the note's fine-line pattern, drawn from maths so it is crisp at any size ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  function hypotrochoid(cx, cy, R, r, d, rot, steps = 900) {
    const turns = r / gcd(R, r);
    let p = '';
    for (let i = 0; i <= steps; i++) {
      const th = (i / steps) * Math.PI * 2 * turns;
      const x = (R - r) * Math.cos(th) + d * Math.cos(((R - r) / r) * th);
      const y = (R - r) * Math.sin(th) - d * Math.sin(((R - r) / r) * th);
      const xr = x * Math.cos(rot) - y * Math.sin(rot);
      const yr = x * Math.sin(rot) + y * Math.cos(rot);
      p += (i ? 'L' : 'M') + (cx + xr).toFixed(1) + ' ' + (cy + yr).toFixed(1);
    }
    return p;
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function drawing(svg) {
    return (d, cls) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); p.setAttribute('class', cls);
      svg.append(p);
    };
  }
  function guilloche(svg) {
    svg.setAttribute('viewBox', '0 0 1600 800');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    const add = drawing(svg);
    // a large rosette behind the headline
    for (let k = 0; k < 22; k++) add(hypotrochoid(430, 400, 300, 77, 70 + k * 4.9, (k * Math.PI) / 44), 'a');
    // a tighter rosette framing the window
    for (let k = 0; k < 14; k++) add(hypotrochoid(1230, 400, 210, 53, 50 + k * 4.1, (k * Math.PI) / 28), 'b');
    // wave bands across the foot of the note
    for (let k = 0; k < 10; k++) {
      let d = '';
      for (let x = 0; x <= 1600; x += 32) d += (x ? 'L' : 'M') + x + ' ' + (700 + Math.sin(x / 90 + k * 0.5) * (22 + k * 2.7) + k * 3.2).toFixed(1);
      add(d, 'c');
    }
  }
  // the same engraving in ink, for the paper sections
  function rosette(svg) {
    svg.setAttribute('viewBox', '0 0 800 800');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    const add = drawing(svg);
    for (let k = 0; k < 20; k++) add(hypotrochoid(400, 400, 330, 77, 80 + k * 5.5, (k * Math.PI) / 40, 800), 'a');
  }

  /* ---------- shared pieces ---------- */
  function setMicro() {
    const micro = (L(D.site.name).toUpperCase() + ' \u00b7 ' + (lang === 'bn' ? 'সফটওয়্যার' : 'SOFTWARE') + ' \u00b7 ').repeat(40);
    document.querySelectorAll('.micro').forEach(n => { n.setAttribute('data-t', micro); });
  }

  function setStatic() {
    document.documentElement.lang = lang;
    document.title = lang === 'bn' ? 'মোহাম্মদ খান: ব্যবসার সফটওয়্যার' : 'Mohammad Khan: software for business';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-name]').forEach(n => { n.textContent = L(D.site.name); });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    setMicro();
  }

  function contactButtons(container) {
    container.replaceChildren();
    const c = D.site.contact;
    if (c.whatsapp) container.append(el('a', { class: 'btn primary', href: 'https://wa.me/' + c.whatsapp.replace(/\D/g, ''), text: t('c_whatsapp') }));
    if (c.email) container.append(el('a', { class: 'btn ' + (c.whatsapp ? 'line' : 'primary'), href: 'mailto:' + c.email, text: t('c_email') }));
    container.append(el('a', { class: 'btn ' + (c.whatsapp || c.email ? 'line' : 'primary'), href: c.github, rel: 'noopener', text: t('c_github') }));
  }

  /* ---------- home ---------- */
  function renderHero() {
    const p = projects[heroIndex];
    const fig = $('#hero-window');
    fig.replaceChildren(
      el('span', { class: 'serial', text: serial(heroIndex) }),
      el('div', { class: 'crop' }, el('img', { src: p.hero, alt: L(p.shots[0].alt), class: p.type === 'business' ? 'pos-fields' : false, width: 1440, height: 900, fetchpriority: 'high' })),
      el('figcaption', { text: p.name + ' \u00b7 ' + L(p.tagline) })
    );
    const sw = $('#hero-switch');
    sw.replaceChildren(...projects.map((q, i) => {
      const b = el('button', { type: 'button', 'aria-pressed': String(i === heroIndex), text: q.name });
      b.addEventListener('click', () => { heroIndex = i; renderHero(); });
      return b;
    }));
    $('#denom').textContent = num(projects.length);
    $('#denom-sr').textContent = num(projects.length) + ' ' + t('denom');
    $('#denom-label').textContent = t('denom');
  }

  function renderNotes() {
    const types = [...new Set(projects.map(p => p.type))];
    const f = $('#filters');
    f.replaceChildren();
    if (types.length > 1) {
      for (const k of ['all', ...types]) {
        const b = el('button', { type: 'button', 'aria-pressed': String(filter === k), text: k === 'all' ? t('f_all') : t('f_' + k) });
        b.addEventListener('click', () => { filter = k; renderNotes(); });
        f.append(b);
      }
    }
    const grid = $('#notes');
    grid.replaceChildren();
    projects.forEach((p, i) => {
      if (filter !== 'all' && p.type !== filter) return;
      const href = 'project.html?p=' + encodeURIComponent(p.slug);
      const art = el('article', { class: 'note', 'aria-labelledby': 'n-' + p.slug });
      art.append(
        el('div', { class: 'window' },
          el('span', { class: 'serial', text: serial(i) }),
          el('a', { class: 'crop', href, tabindex: '-1', 'aria-hidden': 'true' }, el('img', { src: p.hero, alt: '', class: p.type === 'business' ? 'pos-fields' : false, width: 1440, height: 900, loading: i ? 'lazy' : 'eager' }))
        ),
        el('h3', { id: 'n-' + p.slug }, el('a', { href, text: p.name })),
        el('p', { class: 'tag', text: L(p.tagline) }),
        el('ul', { class: 'chips' }, ...p.tech.map(x => el('li', { text: x }))),
        el('div', { class: 'note-actions' },
          el('a', { class: 'btn primary', href, 'aria-label': t('open') + ': ' + p.name, text: t('open') }),
          el('a', { class: 'link', href: p.links.code, rel: 'noopener', 'aria-label': t('code') + ': ' + p.name }, t('code'), ico('out'))
        )
      );
      grid.append(art);
    });
    if (filter === 'all') {
      grid.append(el('article', { class: 'note specimen' },
        el('div', { class: 'serial-big', 'aria-hidden': 'true', text: serial(projects.length) }),
        el('h3', { text: t('spec_h') }),
        el('p', { text: t('spec_p') }),
        el('a', { class: 'btn line', href: '#contact', text: t('spec_cta') })
      ));
    }
  }

  function renderHome() {
    guilloche($('#guilloche'));
    rosette($('#rosette'));
    renderHero(); renderNotes();
    contactButtons($('#contact-actions'));
  }

  /* ---------- project page ---------- */
  function renderProject() {
    const slug = new URLSearchParams(location.search).get('p');
    const i = projects.findIndex(p => p.slug === slug);
    const main = $('#project');
    main.replaceChildren();
    if (i < 0) {
      main.append(el('div', { class: 'wrap not-found' }, el('h1', { text: t('notfound') }), el('p', {}, el('a', { class: 'btn primary', href: 'index.html#software', text: t('home') }))));
      return;
    }
    const p = projects[i];
    document.title = p.name + ' \u00b7 ' + L(D.site.name);
    const face = el('section', { class: 'note-face on-ink' });
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'guilloche'); svg.setAttribute('aria-hidden', 'true');
    face.append(svg, el('div', { class: 'micro micro-top', 'aria-hidden': 'true' }),
      el('div', { class: 'wrap proj-top' },
        el('a', { class: 'back', href: 'index.html#software' }, ico('left'), t('back')),
        el('h1', { text: p.name }),
        el('p', { class: 'lede', text: L(p.tagline) }),
        el('div', { class: 'actions' },
          p.links.demoVideo && el('a', { class: 'btn primary', href: '#watch', text: t('watch_h') }),
          el('a', { class: 'btn line', href: p.links.code, rel: 'noopener', 'aria-label': t('code') + ': ' + p.name }, t('code'), ico('out'))
        )
      ),
      el('div', { class: 'micro micro-bottom', 'aria-hidden': 'true' }));
    main.append(face);
    setMicro();
    guilloche(svg);

    // gallery
    const stage = el('div', { class: 'stage' });
    const thumbs = el('div', { class: 'thumbs' });
    const drawShot = () => {
      const s = p.shots[shotIndex];
      stage.replaceChildren(el('span', { class: 'serial', text: serial(i) }), el('img', { src: s.src, alt: L(s.alt), class: s.phone ? 'phone' : false, width: s.phone ? 500 : 1440, height: s.phone ? 1000 : 900 }));
      [...thumbs.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === shotIndex)));
    };
    p.shots.forEach((s, k) => {
      const b = el('button', { type: 'button', 'aria-pressed': String(k === shotIndex), 'aria-label': t('view_shot') + ' ' + num(k + 1) }, el('img', { src: s.src, alt: '', loading: 'lazy' }));
      b.addEventListener('click', () => { shotIndex = k; drawShot(); });
      thumbs.append(b);
    });
    drawShot();

    const body = el('section', { class: 'section' },
      el('div', { class: 'wrap', style: 'display:grid;gap:clamp(40px,6vw,72px)' },
        el('div', { class: 'gallery' }, stage, thumbs, el('p', { class: 'video-note', style: 'margin:0', text: t('sample') })),
        el('div', { class: 'cols' },
          el('div', { class: 'prose' },
            el('h2', { text: t('problem_h') }), el('p', { text: L(p.problem) }),
            el('h2', { text: t('does_h') }), el('p', { text: L(p.summary) }),
            el('ul', { class: 'ticks' }, ...L(p.features).map(f => el('li', { text: f })))
          ),
          el('div', { class: 'prose' },
            el('h2', { text: t('facts_h') }),
            el('dl', { class: 'facts' }, ...p.facts.map(f => el('div', {}, el('dt', { text: L(f.k) }), el('dd', { text: L(f.v) })))),
            el('h2', { style: 'margin-top:28px', text: t('built_h') }),
            el('ul', { class: 'chips' }, ...p.tech.map(x => el('li', { text: x })))
          )
        ),
        p.links.demoVideo && el('div', { id: 'watch' },
          el('h2', { style: 'font-size:clamp(1.5rem,3vw,2rem);margin-bottom:14px', text: t('watch_h') }),
          el('video', { class: 'video', controls: true, preload: 'none', poster: p.hero, src: p.links.demoVideo, 'aria-label': L(p.videoNote) }),
          el('p', { class: 'video-note', text: L(p.videoNote) })
        ),
        el('nav', { class: 'pager', 'aria-label': 'Software' },
          ...[[i - 1, 'prev'], [i + 1, 'next']].map(([j, k]) => {
            const q = projects[j];
            return q ? el('a', { class: 'btn line', href: 'project.html?p=' + q.slug, 'aria-label': t(k) + ': ' + q.name }, k === 'prev' && ico('left'), q.name, k === 'next' && ico('right')) : el('span');
          })
        )
      )
    );
    main.append(body);
  }

  function renderAll() {
    setStatic();
    if (page === 'home') { renderHero(); renderNotes(); contactButtons($('#contact-actions')); }
    else renderProject();
  }

  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem('lang', lang); } catch { /* private mode */ }
    shotIndex = 0;
    renderAll();
  }));

  setStatic();
  if (page === 'home') renderHome(); else renderProject();
  if (page === 'home') { setStatic(); }
})();
