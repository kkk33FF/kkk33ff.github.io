(() => {
 const D = window.AYA_DATA;
 if (!D) return;

 const esc = s => String(s || '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
 }[c]));

 const blog = location.port === '8080' ? '/' : 'https://square33.top/';
 const latest = D.fallbackNews[0];

 document.body.innerHTML = `
  <canvas id="aya-canvas" aria-hidden="true"></canvas>

  <header class="aya-topbar">
   <div class="aya-brand-links">
    <a href="${blog}">← 返回博客</a>
    <a href="${blog}timeline/#promotion">宣傳時間線 →</a>
   </div>
   <nav class="aya-nav" aria-label="專題導覽">
    <a href="#story">故事</a>
    <a href="#characters">登場人物</a>
    <a href="#gallery">公開 CG</a>
    <a href="#product">版本與特典</a>
    <button type="button" class="is-news-btn" id="aya-open-news">最新動態</button>
   </nav>
  </header>

  <section class="aya-hero" aria-label="主視覺">
   <div class="aya-hero-media">
    <img id="aya-hero-img" referrerpolicy="no-referrer" src="${D.work.hero}" fetchpriority="high" alt="${esc(D.work.name)} 主視覺">
   </div>

   <div class="aya-hero-ribbons" aria-hidden="true">
    <div class="aya-ribbon">茨に囚われた秘密と、</div>
    <div class="aya-ribbon is-second"><ruby>愛<rt>うるわ</rt></ruby>しき偽りの姫</div>
   </div>

   <img class="aya-hero-logo" referrerpolicy="no-referrer" src="${D.work.logo}" alt="${esc(D.work.name)} 官方 Logo">

   <div class="aya-hero-dock">
    <div class="aya-hero-meta">
     <div class="aya-release-pill">
      <strong>${esc(D.work.date)}</strong>
      <span>${esc(D.work.dateNote)}</span>
     </div>
     <button type="button" class="aya-ticker-btn" id="aya-ticker">
      <span class="aya-ticker-tag">最新</span>
      <span class="aya-ticker-date" id="aya-ticker-date">${esc(latest.date)}</span>
      <span id="aya-ticker-title">${esc(latest.title)}</span>
     </button>
    </div>
    <div class="aya-hero-actions">
     ${D.work.links.map(([label, url], i) =>
      `<a class="aya-btn${i === 0 ? ' is-primary' : ''}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
     ).join('')}
    </div>
   </div>
  </section>

  <main class="aya-main">
   <!-- STORY -->
   <section id="story" class="aya-section">
    <div class="aya-sec-head">
     <div>
      <p class="aya-sec-eyebrow">STORY · ETERNAL SPRING</p>
      <h2 class="aya-sec-title">故事</h2>
     </div>
    </div>

    <div class="aya-story-layout">
     <div class="aya-story-vertical" aria-hidden="true">天鏡之里</div>
     <aside class="aya-staff-card">
      <h3>製作陣容</h3>
      <dl class="aya-staff-dl">
       ${D.staff.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
     </aside>
     <div class="aya-story-prose">
      ${D.story.map(p => `
       <p class="aya-story-para${p.quote ? ' is-quote' : ''}">
        ${esc(p.zh)}
       </p>
      `).join('')}
     </div>
    </div>
   </section>

   <!-- CHARACTERS -->
   <section id="characters" class="aya-section">
    <div class="aya-sec-head">
     <div>
      <p class="aya-sec-eyebrow">CHARACTER · KALEIDOSCOPE MIRROR</p>
      <h2 class="aya-sec-title">登場人物</h2>
     </div>
     <span style="font-family:ui-monospace,Menlo,monospace;font-size:13px;letter-spacing:.18em;color:var(--tiffany-deep)">
      <strong id="aya-ch-num">01</strong> / 0${D.characters.length}
     </span>
    </div>

    <div class="aya-cast-layout" id="aya-cast-stage">
     <div class="aya-rail" id="aya-rail" role="tablist" aria-label="角色切換"></div>

     <div class="aya-mirror-stage">
      <div class="aya-mirror-glow"></div>
      <svg class="aya-kaleidoscope-svg" viewBox="0 0 400 400" fill="none" aria-hidden="true">
       <defs>
        <linearGradient id="ayaPrismGrad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#38c6bf" stop-opacity=".75"/>
         <stop offset="50%" stop-color="#e97ba6" stop-opacity=".55"/>
         <stop offset="100%" stop-color="#6c469a" stop-opacity=".65"/>
        </linearGradient>
       </defs>
       <polygon points="200,18 329,71 382,200 329,329 200,382 71,329 18,200 71,71" stroke="url(#ayaPrismGrad)" stroke-width="1.4"/>
       <polygon points="200,40 313,87 360,200 313,313 200,360 87,313 40,200 87,87" stroke="url(#ayaPrismGrad)" stroke-width=".9" stroke-dasharray="4 6"/>
       <circle cx="200" cy="200" r="142" stroke="#38c6bf" stroke-opacity=".35" stroke-width="1"/>
       <circle cx="200" cy="200" r="108" stroke="#e97ba6" stroke-opacity=".28" stroke-width=".9" stroke-dasharray="2 8"/>
       <path d="M200 18 L200 62 M200 338 L200 382 M18 200 L62 200 M338 200 L382 200" stroke="#38c6bf" stroke-opacity=".55" stroke-width="1.2"/>
      </svg>
      <span class="aya-motif-watermark" id="aya-motif-wm" aria-hidden="true"></span>
      <div class="aya-portrait-wrap" id="aya-portrait-wrap"></div>
     </div>

     <div class="aya-dossier" id="aya-dossier"></div>
    </div>
   </section>

   <!-- GALLERY -->
   <section id="gallery" class="aya-section">
    <div class="aya-sec-head">
     <div>
      <p class="aya-sec-eyebrow">GALLERY · MIRROR SCENES</p>
      <h2 class="aya-sec-title">公開 CG</h2>
     </div>
    </div>

    <div class="aya-cg-theater">
     <div class="aya-cg-stage" id="aya-cg-stage">
      <img id="aya-cg-active-img" referrerpolicy="no-referrer" src="" alt="公開 CG">
      <span class="aya-cg-zoom-badge">點擊放大 ↗</span>
     </div>
     <div class="aya-cg-strip" id="aya-cg-strip" role="tablist" aria-label="公開 CG 列表"></div>
     <div class="aya-cg-script" id="aya-cg-script"></div>
    </div>
   </section>

   <!-- PRODUCT & SHOPS -->
   <section id="product" class="aya-section">
    <div class="aya-sec-head">
     <div>
      <p class="aya-sec-eyebrow">PRODUCT &amp; STORE BONUS</p>
      <h2 class="aya-sec-title">版本與特典</h2>
     </div>
    </div>

    <h3 class="aya-product-heading">版本與預約特典</h3>
    <div class="aya-editions-grid">
     ${D.editions.map(ed => `
      <article class="aya-ed-card">
       <div class="aya-ed-art" data-zoom="${esc(ed.image)}">
        <img referrerpolicy="no-referrer" loading="lazy" src="${esc(ed.image)}" alt="${esc(ed.title)}">
       </div>
       <div class="aya-ed-body">
        <span class="aya-ed-price">${esc(ed.price)}</span>
        <h3>${esc(ed.title)}</h3>
        <p>${esc(ed.desc)}</p>
       </div>
      </article>
     `).join('')}
    </div>

    <details class="aya-shop-details">
     <summary>店鋪特典（${D.shops.length} 家）</summary>
    <div class="aya-shops-grid">
     ${D.shops.map(s => `
      <article class="aya-shop-card${s.image ? '' : ' no-img'}">
       <div>
        <h4>${esc(s.name)}</h4>
        <div class="aya-shop-set">${esc(s.set)}</div>
        <p>${esc(s.note)}</p>
        <a class="aya-btn" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">查看詳情 ↗</a>
       </div>
       ${s.image ? `<img class="aya-shop-img" referrerpolicy="no-referrer" loading="lazy" src="${esc(s.image)}" data-zoom="${esc(s.image)}" alt="${esc(s.name)} 特典">` : ''}
      </article>
     `).join('')}
    </div>
    </details>
   </section>
  </main>

  <footer class="aya-footer">
   <span>©IDEA FACTORY</span>
   <a href="${D.site}" target="_blank" rel="noopener noreferrer">日版官網 ↗</a>
   <a href="https://x.com/aya_ari_otomate" target="_blank" rel="noopener noreferrer">官方 X ↗</a>
   <a href="${D.site}product/" target="_blank" rel="noopener noreferrer">製品情報 ↗</a>
  </footer>

  <!-- NEWS MODAL -->
  <div class="aya-modal-backdrop" id="aya-news-modal" hidden>
   <div class="aya-news-sheet" role="dialog" aria-modal="true" aria-labelledby="aya-news-heading">
    <div class="aya-sheet-head">
     <h3 id="aya-news-heading">宣傳時間線 · 最新動態</h3>
     <button type="button" class="aya-close-btn" data-close-modal aria-label="關閉">×</button>
    </div>
    <div class="aya-news-list" id="aya-news-list"></div>
   </div>
  </div>

  <!-- LIGHTBOX MODAL -->
  <div class="aya-modal-backdrop" id="aya-lightbox" hidden>
   <img class="aya-lightbox-img" id="aya-lightbox-img" referrerpolicy="no-referrer" src="" alt="大圖預覽">
  </div>
 `;

 /* =========================================================
    1. LARGE-SCALE INTERACTIVE SAKURA & TIFFANY PRISM CANVAS
    ========================================================= */
 const initCanvas = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('aya-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = 0.5, my = 0.5;

  const resize = () => {
   W = window.innerWidth;
   H = window.innerHeight;
   canvas.width = W * dpr;
   canvas.height = H * dpr;
   ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
   mx = e.clientX / (W || 1);
   my = e.clientY / (H || 1);
  }, {passive: true});

  const particles = [];
  const total = 34;
  for (let i = 0; i < total; i++) {
   const isPrism = i % 3 === 0;
   const layer = i % 5 === 0 ? 2 : (i % 2 === 0 ? 1 : 0); // 2 = giant foreground!
   const size = isPrism
    ? (layer === 2 ? 36 + Math.random() * 24 : 16 + Math.random() * 18)
    : (layer === 2 ? 42 + Math.random() * 28 : layer === 1 ? 22 + Math.random() * 16 : 14 + Math.random() * 10);

   particles.push({
    type: isPrism ? 'prism' : 'petal',
    layer,
    x: Math.random() * W,
    y: Math.random() * H,
    size,
    vx: (isPrism ? 0.25 : 0.45) + Math.random() * 0.55 + layer * 0.25,
    vy: (isPrism ? 0.22 : 0.55) + Math.random() * 0.65 + layer * 0.3,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.018,
    flip: Math.random() * Math.PI * 2,
    vflip: 0.016 + Math.random() * 0.022,
    sway: Math.random() * Math.PI * 2,
    alpha: layer === 2 ? 0.34 : (isPrism ? 0.42 : 0.62)
   });
  }

  const drawPetal = p => {
   ctx.save();
   ctx.translate(p.x, p.y);
   ctx.rotate(p.rot);
   ctx.scale(1, 0.42 + 0.58 * Math.abs(Math.cos(p.flip)));
   ctx.globalAlpha = p.alpha;
   const s = p.size;
   const grad = ctx.createLinearGradient(-s * 0.5, -s * 0.5, s * 0.5, s * 0.5);
   grad.addColorStop(0, '#fff5f9');
   grad.addColorStop(0.55, '#f8b9d0');
   grad.addColorStop(1, '#e87ca6');
   ctx.fillStyle = grad;
   ctx.beginPath();
   ctx.moveTo(0, -s * 0.55);
   ctx.bezierCurveTo(s * 0.55, -s * 0.45, s * 0.55, s * 0.35, 0, s * 0.55);
   ctx.bezierCurveTo(-s * 0.55, s * 0.35, -s * 0.55, -s * 0.45, 0, -s * 0.55);
   ctx.closePath();
   ctx.fill();
   ctx.restore();
  };

  const drawPrism = p => {
   ctx.save();
   ctx.translate(p.x, p.y);
   ctx.rotate(p.rot);
   ctx.globalAlpha = p.alpha * (0.72 + 0.28 * Math.sin(p.flip));
   const s = p.size;
   const grad = ctx.createLinearGradient(-s * 0.5, -s * 0.5, s * 0.5, s * 0.5);
   grad.addColorStop(0, 'rgba(125, 229, 223, 0.92)');
   grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.96)');
   grad.addColorStop(1, 'rgba(56, 198, 191, 0.72)');
   ctx.fillStyle = grad;
   ctx.beginPath();
   ctx.moveTo(0, -s * 0.62);
   ctx.lineTo(s * 0.42, 0);
   ctx.lineTo(0, s * 0.62);
   ctx.lineTo(-s * 0.42, 0);
   ctx.closePath();
   ctx.fill();
   ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
   ctx.lineWidth = 1;
   ctx.stroke();
   ctx.restore();
  };

  const tick = () => {
   ctx.clearRect(0, 0, W, H);
   const windX = (mx - 0.5) * 0.7;
   for (const p of particles) {
    p.sway += 0.015;
    p.x += p.vx + Math.sin(p.sway) * 0.55 + windX * (p.layer + 1) * 0.45;
    p.y += p.vy;
    p.rot += p.vrot;
    p.flip += p.vflip;
    if (p.y > H + p.size * 1.4) {
     p.y = -p.size * 1.4;
     p.x = Math.random() * W;
    }
    if (p.x > W + p.size * 1.4) p.x = -p.size * 1.4;
    if (p.x < -p.size * 1.4) p.x = W + p.size * 1.4;
    if (p.type === 'petal') drawPetal(p);
    else drawPrism(p);
   }
   requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
 };
 initCanvas();


 /* =========================================================
    3. LIGHTBOX ZOOM
    ========================================================= */
 const lightbox = document.getElementById('aya-lightbox');
 const lightboxImg = document.getElementById('aya-lightbox-img');
 const openZoom = url => {
  if (!url) return;
  lightboxImg.src = url;
  lightbox.hidden = false;
 };
 lightbox.addEventListener('click', () => { lightbox.hidden = true; });
 document.getElementById('aya-hero-img')?.addEventListener('click', () => openZoom(D.work.hero));
 document.querySelectorAll('[data-zoom]').forEach(el => {
  el.addEventListener('click', () => openZoom(el.dataset.zoom));
 });

 /* =========================================================
    4. KALEIDOSCOPE CHARACTER STAGE
    ========================================================= */
 const railEl = document.getElementById('aya-rail');
 const portraitWrap = document.getElementById('aya-portrait-wrap');
 const dossierEl = document.getElementById('aya-dossier');
 const motifWm = document.getElementById('aya-motif-wm');
 const chNumEl = document.getElementById('aya-ch-num');
 const castStage = document.getElementById('aya-cast-stage');
 const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

 railEl.innerHTML = D.characters.map((c, i) => `
  <button type="button" class="aya-rail-btn${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-ch="${i}" style="--c-accent:${c.tint}">
   <span class="aya-rail-avatar">
    <img referrerpolicy="no-referrer" loading="lazy" src="${c.art}" data-fb="${esc(c.fallback)}" alt="${esc(c.name)}">
   </span>
   <span class="aya-rail-text">
    <strong>${esc(c.name)}</strong>
    <span>${esc(c.motifCn)}</span>
   </span>
  </button>
 `).join('');

 railEl.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
   if (img.dataset.fb && img.src !== img.dataset.fb) img.src = img.dataset.fb;
  }, {once: true});
 });

 let curCh = 0;
 const selectChar = (idx, instant = false) => {
  const n = D.characters.length;
  const next = (idx + n) % n;
  if (!instant && next === curCh) return;
  const dir = next >= curCh ? 1 : -1;
  curCh = next;
  const c = D.characters[next];

  castStage.style.setProperty('--char-accent', c.tint);
  chNumEl.textContent = String(next + 1).padStart(2, '0');
  motifWm.textContent = c.motifCn;

  railEl.querySelectorAll('.aya-rail-btn').forEach((btn, i) => {
   const act = i === next;
   btn.classList.toggle('is-active', act);
   btn.setAttribute('aria-selected', String(act));
  });

  const oldImg = portraitWrap.querySelector('.aya-portrait-img');
  const img = document.createElement('img');
  img.className = 'aya-portrait-img';
  img.referrerPolicy = 'no-referrer';
  img.src = c.art;
  img.alt = `${c.name} 立繪`;
  img.addEventListener('click', () => openZoom(img.src));
  if (c.fallback) {
   img.addEventListener('error', () => {
    if (img.src !== c.fallback) img.src = c.fallback;
   }, {once: true});
  }
  portraitWrap.append(img);

  dossierEl.innerHTML = `
   <span class="aya-dossier-badge">${esc(c.motifCn)}</span>
   <div class="aya-dossier-name">
    <h3>${esc(c.name)}</h3>
   </div>
   <p class="aya-dossier-catch">${esc(c.catchZh)}</p>
   ${c.quoteZh ? `<div class="aya-voice-box">${esc(c.quoteZh)}</div>` : ''}
   <dl class="aya-dossier-dl">
    <div><dt>CV</dt><dd>${esc(c.voice)}</dd></div>
    <div><dt>年齡</dt><dd>${esc(c.age)}</dd></div>
    <div><dt>所屬</dt><dd>${esc(c.role)}</dd></div>
   </dl>
   <p class="aya-dossier-bio">${esc(c.bio)}</p>
   <div class="aya-dossier-foot">
    <a class="aya-btn" href="${D.site}chara/" target="_blank" rel="noopener noreferrer">官網角色頁 ↗</a>
    <div class="aya-step-btns">
     <button type="button" id="aya-ch-prev" aria-label="上一位">‹</button>
     <button type="button" id="aya-ch-next" aria-label="下一位">›</button>
    </div>
   </div>
  `;

  document.getElementById('aya-ch-prev')?.addEventListener('click', () => selectChar(curCh - 1));
  document.getElementById('aya-ch-next')?.addEventListener('click', () => selectChar(curCh + 1));

  if (instant || reduced() || !img.animate) {
   oldImg?.remove();
   return;
  }

  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  if (oldImg) {
   oldImg.classList.add('is-exiting');
   const out = oldImg.animate([
    {opacity: 1, transform: 'translateX(0) scale(1)'},
    {opacity: 0, transform: `translateX(${-dir * 26}px) scale(.97)`}
   ], {duration: 280, easing: 'ease-in', fill: 'forwards'});
   out.onfinish = () => oldImg.remove();
  }
  img.animate([
   {opacity: 0, transform: `translateX(${dir * 26}px) scale(.97)`},
   {opacity: 1, transform: 'translateX(0) scale(1)'}
  ], {duration: 540, easing: ease, fill: 'both'});
  dossierEl.animate([
   {opacity: 0, transform: 'translateY(12px)'},
   {opacity: 1, transform: 'translateY(0)'}
  ], {duration: 460, easing: ease, fill: 'both'});
 };

 railEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-ch]');
  if (btn) selectChar(Number(btn.dataset.ch));
 });
 selectChar(0, true);

 /* =========================================================
    5. CG GALLERY
    ========================================================= */
 const cgImgEl = document.getElementById('aya-cg-active-img');
 const cgScriptEl = document.getElementById('aya-cg-script');
 const cgStripEl = document.getElementById('aya-cg-strip');
 document.getElementById('aya-cg-stage')?.addEventListener('click', () => openZoom(cgImgEl.src));

 cgStripEl.innerHTML = D.gallery.map((g, i) => `
  <button type="button" class="aya-cg-thumb${i === 0 ? ' is-active' : ''}" data-cg="${i}">
   <img referrerpolicy="no-referrer" loading="lazy" src="${esc(g.thumbnail)}" alt="${esc(g.title)}">
   <span>0${i + 1} · ${esc(g.title)}</span>
  </button>
 `).join('');

 let curCg = 0;
 const selectCg = idx => {
  const n = D.gallery.length;
  curCg = (idx + n) % n;
  const g = D.gallery[curCg];
  cgImgEl.src = g.image;
  cgImgEl.alt = g.title;

  cgStripEl.querySelectorAll('.aya-cg-thumb').forEach((b, i) => b.classList.toggle('is-active', i === curCg));

  cgScriptEl.innerHTML = `
   <div>
    <div class="aya-cg-num">SCENE 0${curCg + 1} / 0${n}</div>
    <h3 class="aya-cg-title">${esc(g.title)}</h3>
    <div class="aya-cg-lines">
     ${g.lines.map(l => `
      <div class="aya-cg-line">
       ${l.speaker ? `<div class="aya-cg-speaker">${esc(l.speaker)}</div>` : ''}
       <p>${esc(l.zh)}</p>
      </div>
     `).join('')}
    </div>
   </div>
   <div class="aya-dossier-foot" style="margin-top:16px">
    <a class="aya-btn" href="${esc(g.source)}" target="_blank" rel="noopener noreferrer">官網畫廊 ↗</a>
    <div class="aya-step-btns">
     <button type="button" id="aya-cg-prev" aria-label="上一張 CG">‹</button>
     <button type="button" id="aya-cg-next" aria-label="下一張 CG">›</button>
    </div>
   </div>
  `;
  document.getElementById('aya-cg-prev')?.addEventListener('click', () => selectCg(curCg - 1));
  document.getElementById('aya-cg-next')?.addEventListener('click', () => selectCg(curCg + 1));
 };

 cgStripEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-cg]');
  if (btn) selectCg(Number(btn.dataset.cg));
 });
 selectCg(0);


 /* =========================================================
    7. NEWS DRAWER (Loads news.json with graceful fallback)
    ========================================================= */
 const newsModal = document.getElementById('aya-news-modal');
 const newsListEl = document.getElementById('aya-news-list');

 const renderNews = items => {
  if (!items || !items.length) return;
  document.getElementById('aya-ticker-date').textContent = items[0].date;
  document.getElementById('aya-ticker-title').textContent = items[0].title;
  newsListEl.innerHTML = items.map(it => `
   <a class="aya-news-row" href="${esc(/^\/posts\//.test(it.article || '') ? new URL(it.article, location.origin).href : it.url)}" target="_blank" rel="noopener noreferrer">
    <div class="aya-news-row-top">
     <time>${esc(it.date)}</time>
     <em>${esc(it.source)}</em>
    </div>
    <strong>${esc(it.title)}</strong>
    <p>${esc(it.text)}</p>
   </a>
  `).join('');
 };

 renderNews(D.fallbackNews);
 fetch('news.json').then(r => r.ok ? r.json() : null).then(data => {
  if (Array.isArray(data) && data.length) renderNews(data);
 }).catch(() => {});

 const openNews = () => { newsModal.hidden = false; };
 document.getElementById('aya-open-news')?.addEventListener('click', openNews);
 document.getElementById('aya-ticker')?.addEventListener('click', openNews);
 newsModal.addEventListener('click', e => {
  if (e.target === newsModal || e.target.closest('[data-close-modal]')) newsModal.hidden = true;
 });
 window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
   newsModal.hidden = true;
   lightbox.hidden = true;
  }
 });
})();
