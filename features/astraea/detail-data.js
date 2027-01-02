(() => {
 const {work, characters} = featureData;

 /* Bespoke crime-noir golden dust motes (NOT Olympia glass shards) */
 if (!document.querySelector('.astraea-dust')) {
  const dust = document.createElement('div');
  dust.className = 'astraea-dust';
  dust.setAttribute('aria-hidden', 'true');
  const specks = [
   [8,18,3,19,-3],[19,74,2,23,-9],[34,30,4,25,-14],[52,14,2.5,21,-5],
   [68,62,3.5,24,-11],[82,26,2.5,20,-7],[91,78,3,22,-15],[26,88,2,26,-6],
   [74,86,3,23,-12],[44,54,2,28,-16],[14,48,2.5,22,-4],[86,46,2,25,-10]
  ];
  dust.innerHTML = specks.map(([x,y,s,d,dl]) =>
   `<i style="--x:${x}%;--y:${y}%;--s:${s}px;--d:${d}s;--dl:${dl}s"></i>`
  ).join('');
  document.body.prepend(dust);
 }

 /* Remote official images with no-referrer */
 const heroArt = document.querySelector('.hero > a');
 if (heroArt) {
  heroArt.innerHTML = `<img referrerpolicy="no-referrer" src="${work.hero}" fetchpriority="high" alt="${work.name}主视觉">`;
 }

 const heroTitle = document.querySelector('.hero .title');
 if (heroTitle) {
  const logoImg = heroTitle.querySelector('.game-logo img');
  if (logoImg) logoImg.referrerPolicy = 'no-referrer';

  const officialLinks = [...heroTitle.querySelectorAll(':scope > a.official')];
  const tcnNote = document.createElement('p');
  tcnNote.className = 'astraea-tcn-note';
  tcnNote.innerHTML = '<span>繁體中文版確定</span><strong>傑仕登發行 · 2027年預定</strong>';

  if (officialLinks.length) {
   const linkGroup = document.createElement('div');
   linkGroup.className = 'hero-links';
   officialLinks.forEach(a => linkGroup.append(a));
   [...heroTitle.childNodes].forEach(node => {
    if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) node.remove();
   });
   heroTitle.append(tcnNote, linkGroup);
  } else {
   heroTitle.append(tcnNote);
  }
 }

 /* Fix footer copyright from shared default to Edia / MintLip+ */
 const footer = document.querySelector('#showcase > footer');
 if (footer) {
  footer.innerHTML = footer.innerHTML.replace('© IDEA FACTORY', '©Edia Co., Ltd. / MintLip+');
 }

 /* Chapter navigation covering Story, Cast, CG, Releases */
 const chapterNav = document.createElement('nav');
 chapterNav.className = 'astraea-nav';
 chapterNav.setAttribute('aria-label', '专题章节');
 chapterNav.innerHTML = `
  <a href="#news" class="is-accent">宣传时间线</a>
  <button type="button" data-scroll="story">物語</button>
  <button type="button" data-scroll="characters">登場人物</button>
  <button type="button" data-scroll="cg-gallery-title">公开 CG</button>
  <button type="button" data-scroll="release-overview">版本与特典</button>
 `;
 document.querySelector('.feature-header')?.append(chapterNav);
 chapterNav.addEventListener('click', event => {
  const btn = event.target.closest('[data-scroll]');
  if (!btn) return;
  const target = document.getElementById(btn.dataset.scroll);
  (target?.closest('section') || target)?.scrollIntoView({
   behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
 });

 /* Story + Cast */
 const container = document.getElementById('feature-story-and-cast');
 if (!container) return;

 const totalLabel = String(characters.length).padStart(2, '0');
 container.innerHTML = `
  <section id="story" class="astraea-story">
   <p class="astraea-eyebrow">INTRODUCTION · CASE FILE</p>
   <div class="astraea-section-head">
    <h2>物語</h2>
    <span class="astraea-counter">NON-STOP CRIME SUSPENSE</span>
   </div>
   <div class="astraea-story-grid">
    <div>
     <p class="astraea-story-catch">看穿真相，<br><span>自由掌控未来。</span></p>
     <p class="astraea-story-sub">真実を見極めろ、未来を自在に握れ。<br>Nintendo Switch / MintLip+<br>繁體中文版：傑仕登發行（2027年預定）</p>
    </div>
    <div class="astraea-story-body">
     <p class="is-lead">──搭档失踪，搜查不自然地中止。<br>最终抵达的地方，是被称为「最终处置场」的角落。</p>
     <p>「我绝不会再因为荒谬的理由放弃。」因昔日搭档的失踪案被强行终止搜查，主人公加入加尔特纳斯联邦警察局（GFPA），却被一纸调令发配到人称「最终处置场」的杂务部门——第 11 情报调查室（通称：イレブン）。</p>
     <p>然而它真正的面目，是专门处理「无法公开搜查的国家重大案件」的秘密部门。与一群性格各异、各有秘密的同伴并肩，她投身于犯罪横行的最前线。究竟该相信什么、贯彻什么——选择的天平，交到了你的手中。</p>
    </div>
   </div>
  </section>

  <section id="characters" class="astraea-cast">
   <p class="astraea-eyebrow">CHARACTER · ELEVEN &amp; SUSPECTS</p>
   <div class="astraea-section-head">
    <h2>登場人物</h2>
    <span class="astraea-counter"><strong id="astraea-index">01</strong> / ${totalLabel}</span>
   </div>

   <div class="astraea-stage" id="astraea-stage">
    <button type="button" class="astraea-arrow is-prev" id="astraea-prev" aria-label="上一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>

    <div class="astraea-visual">
     <div class="astraea-bg-stage" id="astraea-bg-stage" aria-hidden="true"></div>
     <div class="astraea-portrait-stage" id="astraea-portrait-stage"></div>
    </div>

    <div class="astraea-copy" id="astraea-copy"></div>

    <button type="button" class="astraea-arrow is-next" id="astraea-next" aria-label="下一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
   </div>

   <div class="astraea-roster" id="astraea-roster" role="tablist" aria-label="角色列表"></div>
  </section>
 `;

 const stage = document.getElementById('astraea-stage');
 const bgStage = document.getElementById('astraea-bg-stage');
 const portraitStage = document.getElementById('astraea-portrait-stage');
 const copyEl = document.getElementById('astraea-copy');
 const rosterEl = document.getElementById('astraea-roster');
 const indexEl = document.getElementById('astraea-index');
 const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

 rosterEl.innerHTML = characters.map((c, i) => `
  <button type="button" class="astraea-thumb${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-idx="${i}" style="--thumb-accent:${c.tint}">
   <span class="astraea-thumb-frame">
    <img referrerpolicy="no-referrer" loading="lazy" src="${c.navi}" alt="${c.name}">
   </span>
   <span class="astraea-thumb-label">${c.en.split(' ')[0]}</span>
  </button>
 `).join('');

 const preloadImage = (url, timeoutMs = 900) => new Promise(resolve => {
  if (!url) return resolve(false);
  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  let done = false;
  const finish = ok => {
   if (done) return;
   done = true;
   resolve(ok);
  };
  const timer = setTimeout(() => finish(false), timeoutMs);
  img.onload = () => {
   clearTimeout(timer);
   if (img.decode) img.decode().then(() => finish(true)).catch(() => finish(true));
   else finish(true);
  };
  img.onerror = () => {
   clearTimeout(timer);
   finish(false);
  };
  img.src = url;
 });

 const escapeHtml = str => String(str || '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
 }[ch]));

 let current = 0;
 let switchToken = 0;

 const renderCopy = c => {
  const rows = [
   ['译名', c.cn],
   c.voice ? ['CV', c.voice] : null,
   c.stats ? ['资料', c.stats] : null
  ].filter(Boolean);

  copyEl.innerHTML = `
   <p class="astraea-role-line">${escapeHtml(c.role)}</p>
   <p class="astraea-name-en">${escapeHtml(c.en)}</p>
   <h3 class="astraea-name-jp">${escapeHtml(c.name)}</h3>
   ${c.tagline ? `<p class="astraea-tagline">${escapeHtml(c.tagline)}</p>` : ''}
   <dl class="astraea-meta-list">
    ${rows.map(([k, v]) => `<div class="astraea-meta-row"><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
   </dl>
   <p class="astraea-bio">${escapeHtml(c.description)}</p>
   <a class="astraea-official-link" href="${c.page}" target="_blank" rel="noopener noreferrer">官网角色档案 ↗</a>
  `;
 };

 const playCurtainReveal = (c, direction, instant) => {
  stage.style.setProperty('--char-accent', c.tint);
  indexEl.textContent = String(current + 1).padStart(2, '0');

  const oldBg = bgStage.querySelector('.astraea-bg-strip');
  const nextBg = document.createElement('img');
  nextBg.className = 'astraea-bg-strip';
  nextBg.referrerPolicy = 'no-referrer';
  nextBg.src = c.bgArt;
  nextBg.alt = '';
  bgStage.append(nextBg);

  const oldPortrait = portraitStage.querySelector('.astraea-portrait');
  const nextPortrait = document.createElement('img');
  nextPortrait.className = 'astraea-portrait';
  nextPortrait.referrerPolicy = 'no-referrer';
  nextPortrait.src = c.art;
  nextPortrait.alt = `${c.name} 立绘`;
  portraitStage.append(nextPortrait);

  renderCopy(c);

  if (instant || reducedMotion() || !nextBg.animate) {
   oldBg?.remove();
   oldPortrait?.remove();
   return;
  }

  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  if (oldBg) {
   const exitBg = oldBg.animate([
    {transform: 'translateY(0)', opacity: 0.9},
    {transform: 'translateY(42px)', opacity: 0}
   ], {duration: 360, easing: 'ease-in', fill: 'forwards'});
   exitBg.onfinish = () => oldBg.remove();
  }

  nextBg.animate([
   {clipPath: 'inset(0 0 100% 0)', transform: 'translateY(-34px)', opacity: 0.25},
   {clipPath: 'inset(0 0 0% 0)', transform: 'translateY(0)', opacity: 0.9}
  ], {duration: 720, easing: ease, fill: 'both'});

  const shift = direction * 26;
  if (oldPortrait) {
   oldPortrait.classList.add('is-exiting');
   const exitP = oldPortrait.animate([
    {opacity: 1, transform: 'translateX(0)'},
    {opacity: 0, transform: `translateX(${-shift}px)`}
   ], {duration: 280, easing: 'ease-in', fill: 'forwards'});
   exitP.onfinish = () => oldPortrait.remove();
  }

  nextPortrait.animate([
   {opacity: 0, transform: `translateX(${shift}px)`},
   {opacity: 1, transform: 'translateX(0)'}
  ], {duration: 580, easing: ease, fill: 'both'});

  copyEl.animate([
   {opacity: 0, transform: 'translateY(14px)'},
   {opacity: 1, transform: 'translateY(0)'}
  ], {duration: 520, easing: ease, fill: 'both'});
 };

 const select = async (nextIdx, instant = false) => {
  const count = characters.length;
  const target = (nextIdx + count) % count;
  if (!instant && target === current) return;

  const direction = target >= current ? 1 : -1;
  current = target;
  const token = ++switchToken;

  [...rosterEl.querySelectorAll('.astraea-thumb')].forEach((btn, i) => {
   const active = i === target;
   btn.classList.toggle('is-active', active);
   btn.setAttribute('aria-selected', String(active));
  });

  const c = characters[target];
  if (!instant) {
   await Promise.all([preloadImage(c.art), preloadImage(c.bgArt)]);
   if (token !== switchToken) return;
  }

  playCurtainReveal(c, direction, instant);
 };

 rosterEl.addEventListener('click', event => {
  const btn = event.target.closest('.astraea-thumb');
  if (btn) select(Number(btn.dataset.idx));
 });

 document.getElementById('astraea-prev')?.addEventListener('click', () => select(current - 1));
 document.getElementById('astraea-next')?.addEventListener('click', () => select(current + 1));

 stage.setAttribute('tabindex', '0');
 stage.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') select(current - 1);
  if (event.key === 'ArrowRight') select(current + 1);
 });

 select(0, true);
})();
