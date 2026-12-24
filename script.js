/* ==========================================================================
   Happy New Year 2027 — SaklinCodes Gifts
   Production Link-Generator Edition (Low-End Device & WebView Optimized)
   ========================================================================== */

(() => {
  'use strict';

  const D = window.WISH_DATA || {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const compact = () => window.innerWidth < 720;

  // Detect budget / low-end / data-saver devices automatically
  const memGB = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : 4;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 4;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const isLowEnd = memGB <= 3 || cores <= 4 || saveData;
  if (isLowEnd) document.body.classList.add('is-low-end');

  // Strict URL sanitizer for customer-generated photo links (blocks javascript:/data:)
  function safePhotoUrl(raw, fallback) {
    if (!raw || typeof raw !== 'string') return fallback;
    const trimmed = raw.trim();
    if (/^https?:\/\//i.test(trimmed) || /^assets\/[a-z0-9._/-]+$/i.test(trimmed)) {
      return trimmed;
    }
    return fallback;
  }

  function cleanParam(val, maxLen) {
    if (!val) return '';
    return val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
  }

  // Support paid link-generator query params: ?to=&from=&msg=&letter=&photo=
  const qs = new URLSearchParams(window.location.search);
  const toName = cleanParam(qs.get('to'), 50) || D.defaultTo || 'Hayati 🥀🤍';
  const fromName = cleanParam(qs.get('from'), 50) || D.defaultFrom || 'Saklin';
  const customMsg = cleanParam(qs.get('msg'), 240);
  const customLetter = (qs.get('letter') || '').trim().slice(0, 900);
  const customCoverPhoto = safePhotoUrl(qs.get('photo'), (D.cover && D.cover.photo) || 'assets/cover.jpg');

  // Personalize browser tab title for shared links
  document.title = `Happy New Year 2027, ${toName} — ${D.brand || 'SaklinCodes Gifts'}`;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (typeof text === 'string') n.textContent = text;
    return n;
  };
  const setText = (id, val) => {
    const n = document.getElementById(id);
    if (n && val) n.textContent = val;
  };

  // Fill names & copy safely (textContent only — zero XSS risk!)
  setText('to-name', toName);
  setText('from-name', fromName);
  setText('env-to', toName);
  setText('env-from', fromName);
  setText('letter-hi', `My dearest ${toName},`);
  setText('letter-sign', `${fromName} ♥`);
  setText('finale-to', toName);
  setText('brand-name', D.brand || 'SaklinCodes Gifts');

  const coverImg = document.getElementById('cover-photo');
  if (coverImg) {
    coverImg.src = customCoverPhoto;
    coverImg.onerror = () => {
      if (!coverImg.dataset.fallback) {
        coverImg.dataset.fallback = '1';
        coverImg.src = (D.cover && D.cover.photo) || 'assets/cover.jpg';
      }
    };
  }

  if (D.cover) {
    setText('cover-caption', D.cover.caption);
    setText('cover-headline', D.cover.headline);
    setText('cover-subtext', customMsg || D.cover.subtext);
  }

  const ll = document.getElementById('letter-lines');
  if (ll) {
    const paras = customLetter
      ? customLetter.split(/\r?\n+/).map((p) => p.trim()).filter(Boolean)
      : (D.letter && Array.isArray(D.letter.paragraphs) ? D.letter.paragraphs : []);
    paras.forEach((p) => ll.appendChild(el('p', '', p)));
  }
  if (D.letter) setText('letter-closing', D.letter.closing);
  setText('finale-msg', customMsg || (D.finale && D.finale.message) || '');

  // XSS-safe word-by-word animation splitter for Finale headline & message
  function splitWords(node, baseDelaySec = 0.45, stepSec = 0.048) {
    if (!node || reduced) return;
    const raw = node.textContent.trim();
    if (!raw) return;
    const words = raw.split(/\s+/);
    node.textContent = '';
    words.forEach((word, i) => {
      const span = el('span', 'w-anim', word);
      span.style.setProperty('--wd', `${(baseDelaySec + i * stepSec).toFixed(3)}s`);
      node.appendChild(span);
      if (i < words.length - 1) node.appendChild(document.createTextNode(' '));
    });
  }

  const finaleHeading = document.getElementById('finale-heading');
  const finaleToSpan = document.getElementById('finale-to');
  if (finaleHeading && !reduced) {
    const firstLine = ['Happy', 'New', 'Year', '2027,'];
    const toWords = toName.split(/\s+/).filter(Boolean);
    finaleHeading.textContent = '';
    firstLine.forEach((w, i) => {
      const s = el('span', 'w-anim', w);
      s.style.setProperty('--wd', `${(0.42 + i * 0.09).toFixed(3)}s`);
      finaleHeading.appendChild(s);
      if (i < firstLine.length - 1) finaleHeading.appendChild(document.createTextNode(' '));
    });
    finaleHeading.appendChild(document.createElement('br'));
    const gradWrap = el('span', 'pastel-shimmer');
    gradWrap.id = 'finale-to';
    toWords.forEach((w, i) => {
      const s = el('span', 'w-anim', w);
      s.style.setProperty('--wd', `${(0.8 + i * 0.1).toFixed(3)}s`);
      gradWrap.appendChild(s);
      if (i < toWords.length - 1) gradWrap.appendChild(document.createTextNode(' '));
    });
    finaleHeading.appendChild(gradWrap);
  } else if (finaleToSpan) {
    finaleToSpan.textContent = toName;
  }

  splitWords(document.getElementById('finale-msg'), 1.02, isLowEnd ? 0.032 : 0.044);

  // Toast & capped floating pastel hearts (never floods DOM on rapid taps!)
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  let activeHearts = 0;
  const maxHearts = isLowEnd ? 8 : 16;
  function popHearts(x, y, count = 5) {
    if (reduced) return;
    const allowed = Math.min(isLowEnd ? 3 : count, maxHearts - activeHearts);
    if (allowed <= 0) return;
    const glyphs = ['♥', '♡', '✦'];
    const cols = ['#ff6fa6', '#ffa8cd', '#f5b858', '#b894ff'];
    for (let i = 0; i < allowed; i += 1) {
      activeHearts += 1;
      const h = document.createElement('span');
      h.className = 'heart-pop';
      h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      h.style.left = `${x + (Math.random() - 0.5) * 32}px`;
      h.style.top = `${y + (Math.random() - 0.5) * 16}px`;
      h.style.color = cols[Math.floor(Math.random() * cols.length)];
      h.style.fontSize = `${(0.95 + Math.random() * 0.75).toFixed(2)}rem`;
      h.style.setProperty('--dx', `${((Math.random() - 0.5) * 100).toFixed(0)}px`);
      h.style.setProperty('--r', `${((Math.random() - 0.5) * 28).toFixed(0)}deg`);
      document.body.appendChild(h);
      setTimeout(() => {
        h.remove();
        activeHearts = Math.max(0, activeHearts - 1);
      }, 1150);
    }
  }

  /* ========================================================================
     Adaptive Canvas: Low-End 30fps / DPR-1 Cap / Hidden-Tab Auto-Pause
     ======================================================================== */
  class WishCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
      this.w = 0;
      this.h = 0;
      this.finale = false;
      this.petals = [];
      this.stars = [];
      this.rockets = [];
      this.sparks = [];
      this.confetti = [];
      this.nextRocket = 0;
      this.palettes = [
        ['#fff8e6', '#ff9ec8', '#ffd984'],
        ['#ffffff', '#ffd2e6', '#cbb4ff'],
        ['#fff9e8', '#ffe394', '#ff94bc'],
        ['#f4fbff', '#a8e4ff', '#ffc4df']
      ];
      if (this.ctx) this.resize();
    }

    resize() {
      if (!this.ctx) return;
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      const dpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pN = isLowEnd ? 7 : compact() ? 12 : 22;
      const pCols = ['rgba(255,156,198,', 'rgba(255,196,220,', 'rgba(218,194,255,', 'rgba(255,214,178,'];
      this.petals = Array.from({ length: pN }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        rx: Math.random() * 5 + 4.5,
        ry: Math.random() * 3 + 2.2,
        vy: Math.random() * 0.5 + 0.25,
        vx: (Math.random() - 0.5) * 0.3,
        rot: Math.random() * Math.PI * 2,
        rs: (Math.random() - 0.5) * 0.016,
        sw: Math.random() * Math.PI * 2,
        a: Math.random() * 0.34 + 0.28,
        c: pCols[Math.floor(Math.random() * pCols.length)]
      }));

      const sN = isLowEnd ? 44 : compact() ? 75 : 130;
      this.stars = Array.from({ length: sN }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: Math.random() * 1.5 + 0.4,
        sp: Math.random() * 0.0024 + 0.0008,
        ph: Math.random() * Math.PI * 2,
        a: Math.random() * 0.65 + 0.25
      }));
    }

    setFinale(on) {
      this.finale = on;
      if (on) {
        const cN = reduced ? 0 : isLowEnd ? 12 : compact() ? 22 : 36;
        const cols = ['#ffc4dc', '#ffe394', '#cbb4ff', '#ffffff', '#ffd0b0'];
        this.confetti = Array.from({ length: cN }, () => ({
          x: Math.random() * this.w,
          y: Math.random() * -this.h * 0.7,
          w: Math.random() * 4.5 + 4,
          h: Math.random() * 6 + 5,
          vy: Math.random() * 1.0 + 0.55,
          rot: Math.random() * Math.PI * 2,
          rs: (Math.random() - 0.5) * 0.06,
          ph: Math.random() * Math.PI * 2,
          c: cols[Math.floor(Math.random() * cols.length)],
          a: Math.random() * 0.45 + 0.36
        }));
        if (!reduced) this.salvo(isLowEnd ? 2 : compact() ? 3 : 4);
        this.nextRocket = performance.now() + 1100;
      } else {
        this.confetti = [];
        this.rockets = [];
      }
    }

    launch(tx, ty) {
      if (!this.ctx || reduced) return;
      if (this.rockets.length >= (isLowEnd ? 3 : 6)) return;
      const x = typeof tx === 'number' ? tx : this.w * (0.14 + Math.random() * 0.72);
      const gy = typeof ty === 'number' ? Math.max(70, Math.min(ty, this.h * 0.6)) : this.h * (0.14 + Math.random() * 0.34);
      const sx = x + (Math.random() - 0.5) * 40;
      const steps = isLowEnd ? 22 : 34;
      this.rockets.push({
        x: sx, y: this.h + 8,
        vx: (x - sx) / steps,
        vy: (gy - (this.h + 8)) / steps,
        gy,
        pal: this.palettes[Math.floor(Math.random() * this.palettes.length)],
        trail: []
      });
    }

    salvo(n = 3) {
      for (let i = 0; i < n; i += 1) {
        setTimeout(() => this.launch(), i * 280);
      }
    }

    explode(x, y, pal) {
      const n = isLowEnd ? 18 : compact() ? 28 : 44;
      if (this.sparks.length > (isLowEnd ? 90 : 260)) return;
      for (let i = 0; i < n; i += 1) {
        const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.14;
        const sp = (1.5 + Math.random() * 3.1) * (compact() ? 0.8 : 1);
        this.sparks.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: Math.random() * 2 + 0.9,
          life: 1,
          decay: isLowEnd ? 0.022 : 0.012 + Math.random() * 0.009,
          g: isLowEnd ? 0.05 : 0.032,
          c: pal[Math.floor(Math.random() * pal.length)]
        });
      }
    }

    draw(t) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      if (!this.finale) {
        for (const p of this.petals) {
          if (!reduced) {
            p.y += p.vy * (isLowEnd ? 1.5 : 1);
            p.x += p.vx + Math.sin(t * 0.0008 + p.sw) * 0.28;
            p.rot += p.rs;
            if (p.y > this.h + 20) {
              p.y = -18;
              p.x = Math.random() * this.w;
            }
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = `${p.c}${p.a.toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        for (const s of this.stars) {
          const tw = (reduced || isLowEnd) ? 1 : 0.45 + 0.55 * Math.sin(t * s.sp + s.ph);
          ctx.globalAlpha = s.a * tw;
          ctx.fillStyle = '#fff9f2';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (!reduced && t >= this.nextRocket) {
          this.launch();
          this.nextRocket = t + (isLowEnd ? 2100 : compact() ? 1400 : 1050) + Math.random() * 650;
        }
      }

      for (let i = this.rockets.length - 1; i >= 0; i -= 1) {
        const r = this.rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > (isLowEnd ? 4 : 7)) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        if (r.trail.length > 1) {
          const tail = r.trail[0];
          ctx.strokeStyle = r.pal[0];
          ctx.globalAlpha = 0.7;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          ctx.lineTo(r.x, r.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (r.y <= r.gy) {
          this.explode(r.x, r.y, r.pal);
          this.rockets.splice(i, 1);
        }
      }

      for (let i = this.sparks.length - 1; i >= 0; i -= 1) {
        const p = this.sparks[i];
        p.life -= p.decay;
        if (p.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + p.g;
        p.x += p.vx;
        p.y += p.vy;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }

      for (const c of this.confetti) {
        if (!reduced) {
          c.y += c.vy * (isLowEnd ? 1.5 : 1);
          c.x += Math.sin(t * 0.0014 + c.ph) * 0.35;
          c.rot += c.rs;
          if (c.y > this.h + 16) {
            c.y = -16;
            c.x = Math.random() * this.w;
          }
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.a;
        ctx.fillStyle = c.c;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
  }

  const canvasFX = new WishCanvas(document.getElementById('fx-canvas'));
  const frameInterval = isLowEnd ? 33 : 0; // ~30fps cap on budget devices
  let lastFrame = 0;

  function loop(t) {
    if (!document.hidden) {
      if (!frameInterval || t - lastFrame >= frameInterval) {
        canvasFX.draw(t);
        lastFrame = t;
      }
    }
    requestAnimationFrame(loop);
  }
  if (!reduced) requestAnimationFrame(loop);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => canvasFX.resize(), 180);
  });

  /* ========================================================================
     Screen Navigation (4 Clean Screens)
     ======================================================================== */
  const screens = Array.from(document.querySelectorAll('.screen'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  let current = 0;
  let busy = false;

  function goTo(idx) {
    if (idx < 0 || idx >= screens.length || idx === current || busy) return;
    busy = true;
    const prev = screens[current];
    const next = screens[idx];

    document.body.classList.toggle('is-finale', idx === 3);
    document.body.classList.toggle('s-1', idx === 1);
    document.body.classList.toggle('s-2', idx === 2);
    canvasFX.setFinale(idx === 3);
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));

    const finish = () => {
      prev.classList.remove('is-active', 'is-leaving');
      prev.hidden = true;
      next.hidden = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        next.classList.add('is-active');
        current = idx;
        busy = false;
      });
    };

    if (reduced) {
      finish();
      return;
    }
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    setTimeout(finish, 260);
  }

  dots.forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.go))));
  document.getElementById('btn-start').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    popHearts(r.left + r.width / 2, r.top, 6);
    if (music && !musicMutedByUser && music.paused) startMusic();
    goTo(1);
  });
  document.getElementById('btn-back-cover').addEventListener('click', () => goTo(0));
  document.getElementById('btn-to-letter').addEventListener('click', () => goTo(2));
  document.getElementById('btn-back-memories').addEventListener('click', () => goTo(1));
  document.getElementById('btn-to-finale').addEventListener('click', () => goTo(3));

  /* ========================================================================
     Screen 2: Asymmetrical Bento Photos & Funny WhatsApp Chats
     ======================================================================== */
  const mems = Array.isArray(D.memories) ? D.memories : [];
  const chats = Array.isArray(D.chats) ? D.chats : [];
  setText('photo-count', String(mems.length));
  setText('chat-count', String(chats.length));

  const panelPhotos = document.getElementById('panel-photos');
  const panelChats = document.getElementById('panel-chats');
  const tabPhotos = document.getElementById('tab-photos');
  const tabChats = document.getElementById('tab-chats');

  mems.forEach((m, idx) => {
    const card = el('button', `mem-card mem-slot-${idx}`);
    card.type = 'button';
    const media = el('div', 'mem-media');
    const img = document.createElement('img');
    img.src = safePhotoUrl(m.photo, 'assets/cover.jpg');
    img.alt = m.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = () => {
      if (!img.dataset.fb) {
        img.dataset.fb = '1';
        img.src = 'assets/cover.jpg';
      }
    };
    media.appendChild(img);

    if (idx === 2) media.appendChild(el('span', 'mem-sticker sticker-haha', 'Haha!'));
    else if (idx === 4) media.appendChild(el('span', 'mem-sticker sticker-ny', '2027 ✦'));

    const body = el('div', 'mem-info');
    const top = el('div', 'mem-top');
    top.append(el('span', 'mem-date', m.date), el('span', 'mem-tag', m.tag));
    body.append(top, el('span', 'mem-title', m.title));
    if (idx === 0 || idx === 3 || idx === 4) {
      body.appendChild(el('span', 'mem-snippet', m.note));
    }

    card.append(media, body);
    card.addEventListener('click', () => openModal(m));
    panelPhotos.appendChild(card);
  });

  chats.forEach((ch) => {
    const wrap = el('figure', 'wa-card');
    const phone = el('div', 'wa-phone');

    const top = el('div', 'wa-top');
    top.appendChild(el('div', 'wa-avatar', toName.charAt(0).toUpperCase()));
    const info = el('div', '');
    info.append(
      el('div', 'wa-name', toName),
      el('div', `wa-status ${ch.status === 'typing...' ? 'is-typing' : ''}`, ch.status)
    );
    top.appendChild(info);

    const body = el('div', 'wa-body');
    (ch.messages || []).forEach((m, mi) => {
      if (m.type === 'system') {
        const pill = el('div', 'wa-pill', m.text);
        pill.style.setProperty('--mi', String(mi));
        body.appendChild(pill);
      } else if (m.type === 'call') {
        const c = el('div', 'wa-call');
        c.style.setProperty('--mi', String(mi));
        c.appendChild(el('span', 'wa-call-icon', '☎'));
        const ci = el('div', '');
        ci.append(el('strong', '', m.title), el('span', '', m.meta));
        c.appendChild(ci);
        body.appendChild(c);
      } else {
        const b = el('div', `wa-msg ${m.type === 'out' ? 'wa-out' : 'wa-in'} ${m.react ? 'has-react' : ''}`);
        b.style.setProperty('--mi', String(mi));
        b.appendChild(document.createTextNode(m.text));
        const tm = el('span', 'wa-time', m.time || '');
        if (m.type === 'out') tm.appendChild(el('span', 'wa-tick', '✓✓'));
        b.appendChild(tm);
        if (m.react) b.appendChild(el('span', 'wa-react', m.react));
        body.appendChild(b);
      }
    });

    phone.append(top, body);
    wrap.append(phone, el('figcaption', 'wa-cap', ch.label));
    panelChats.appendChild(wrap);
  });

  function switchTab(which) {
    const isPhotos = which === 'photos';
    tabPhotos.classList.toggle('is-active', isPhotos);
    tabChats.classList.toggle('is-active', !isPhotos);
    tabPhotos.setAttribute('aria-selected', String(isPhotos));
    tabChats.setAttribute('aria-selected', String(!isPhotos));
    panelPhotos.hidden = !isPhotos;
    panelChats.hidden = isPhotos;
  }

  tabPhotos.addEventListener('click', () => switchTab('photos'));
  tabChats.addEventListener('click', () => switchTab('chats'));

  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('modal-img');
  function openModal(m) {
    modalImg.src = safePhotoUrl(m.photo, 'assets/cover.jpg');
    modalImg.alt = m.title;
    setText('modal-date', `${m.date} · ${m.tag}`);
    setText('modal-title', m.title);
    setText('modal-note', m.note);
    modal.hidden = false;
  }
  function closeModal() {
    modal.hidden = true;
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ========================================================================
     Screen 3: Soft Blush Wax-Heart Love Letter
     ======================================================================== */
  const envWrap = document.getElementById('envelope-wrap');
  const sealBtn = document.getElementById('btn-seal');
  const envLetter = document.getElementById('env-letter');
  const envCue = document.getElementById('env-cue');

  sealBtn.addEventListener('click', () => {
    const r = sealBtn.getBoundingClientRect();
    envWrap.classList.add('is-open');
    sealBtn.setAttribute('aria-expanded', 'true');
    envLetter.setAttribute('aria-hidden', 'false');
    envCue.hidden = true;
    popHearts(r.left + r.width / 2, r.top + r.height / 2, 8);
    showToast('Letter opened softly');
  });

  /* ========================================================================
     Screen 4: Hugs, Fireworks & Replay (Timezone-free for global customers!)
     ======================================================================== */
  let hugs = 0;
  const hugBtn = document.getElementById('btn-hug');
  const hugMsgs = ['Send a Hug', 'Warm Hug Sent!', 'Aww One More!', 'Infinite Hugs!'];
  hugBtn.addEventListener('click', () => {
    hugs += 1;
    setText('hug-num', String(hugs));
    setText('hug-text', hugs < hugMsgs.length ? hugMsgs[hugs] : `${hugs}x Hugs Sent!`);
    const r = hugBtn.getBoundingClientRect();
    popHearts(r.left + r.width / 2, r.top, 7);
  });

  document.getElementById('btn-fireworks').addEventListener('click', () => canvasFX.salvo(isLowEnd ? 2 : compact() ? 3 : 5));

  document.getElementById('btn-replay').addEventListener('click', () => {
    envWrap.classList.remove('is-open');
    sealBtn.setAttribute('aria-expanded', 'false');
    envLetter.setAttribute('aria-hidden', 'true');
    envCue.hidden = false;
    switchTab('photos');
    goTo(0);
  });

  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, .wa-phone, .modal-card, .env-letter')) return;
    popHearts(e.clientX, e.clientY, 4);
    if (current === 3) canvasFX.launch(e.clientX, e.clientY);
  }, { passive: true });

  /* ========================================================================
     Lazy-Loaded Background Music Controller (Autoplay-safe + Soft Fade-in)
     ======================================================================== */
  const music = document.getElementById('bg-music');
  const musicBtn = document.getElementById('btn-music');
  const musicText = document.getElementById('music-text');
  let musicMutedByUser = false;
  let fadeTimer = null;

  if (music && D.music) {
    music.src = D.music;
  }

  function updateMusicUI(playing) {
    if (!musicBtn) return;
    musicBtn.classList.toggle('is-playing', playing);
    musicBtn.setAttribute('aria-pressed', String(playing));
    musicBtn.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    if (musicText) musicText.textContent = playing ? 'Playing' : 'Play Song';
  }

  function fadeVolumeTo(target, step = 0.04, interval = 80) {
    clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      if (!music) {
        clearInterval(fadeTimer);
        return;
      }
      const next = Math.min(target, music.volume + step);
      music.volume = next;
      if (next >= target - 0.005) {
        music.volume = target;
        clearInterval(fadeTimer);
      }
    }, interval);
  }

  function startMusic() {
    if (!music) return;
    music.volume = 0.05;
    const playPromise = music.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          updateMusicUI(true);
          fadeVolumeTo(0.42);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      updateMusicUI(true);
      fadeVolumeTo(0.42);
    }
  }

  function pauseMusic(explicit = false) {
    if (!music) return;
    clearInterval(fadeTimer);
    music.pause();
    if (explicit) musicMutedByUser = true;
    updateMusicUI(false);
  }

  if (musicBtn && music) {
    musicBtn.addEventListener('click', () => {
      if (music.paused) {
        musicMutedByUser = false;
        startMusic();
        showToast('Playing song');
      } else {
        pauseMusic(true);
        showToast('Music paused');
      }
    });
  }

  // Attempt immediate autoplay as soon as page opens
  // (Where browsers block unmuted autoplay, auto-start on the very first touch/click/key anywhere!)
  function removeUnlockListeners() {
    document.removeEventListener('pointerdown', unlockAutoplay);
    document.removeEventListener('touchstart', unlockAutoplay);
    document.removeEventListener('keydown', unlockAutoplay);
  }

  function unlockAutoplay(e) {
    if (!music || musicMutedByUser) {
      removeUnlockListeners();
      return;
    }
    if (e && e.target && e.target.closest && e.target.closest('#btn-music')) {
      removeUnlockListeners();
      return;
    }
    if (music.paused) {
      startMusic();
    }
    removeUnlockListeners();
  }

  if (music) {
    music.volume = 0.42;
    const autoAttempt = music.play();
    if (autoAttempt && typeof autoAttempt.then === 'function') {
      autoAttempt
        .then(() => {
          updateMusicUI(true);
        })
        .catch(() => {
          updateMusicUI(false);
          document.addEventListener('pointerdown', unlockAutoplay, { passive: true, once: true });
          document.addEventListener('touchstart', unlockAutoplay, { passive: true, once: true });
          document.addEventListener('keydown', unlockAutoplay, { once: true });
        });
    }
  }

  // Pause automatically when visitor switches app/tab (saves battery & polite!)
  document.addEventListener('visibilitychange', () => {
    if (!music) return;
    if (document.hidden && !music.paused) {
      music.pause();
    } else if (!document.hidden && !musicMutedByUser && musicBtn && musicBtn.classList.contains('is-playing')) {
      music.play().catch(() => updateMusicUI(false));
    }
  });
})();
