(() => {
 const {work, characters} = featureData;
 const site = 'https://www.otomate.jp/aya-ari/';

 /* Bespoke Eternal-Spring Sakura Petals & Kaleidoscope Prism Motes */
 if (!document.querySelector('.aya-petals')) {
  const layer = document.createElement('div');
  layer.className = 'aya-petals';
  layer.setAttribute('aria-hidden', 'true');
  const specks = [
   [8,14,19,-2],[19,72,24,-9],[33,22,22,-5],[48,12,26,-13],
   [64,62,21,-7],[79,18,20,-11],[91,68,25,-15],[26,84,23,-6],
   [74,82,18,-10],[42,46,27,-16],[14,48,22,-4],[86,40,24,-8]
  ];
  layer.innerHTML = specks.map(([x,y,d,dl], idx) =>
   `<i class="${idx % 3 === 0 ? 'is-prism' : 'is-petal'}" style="--x:${x}%;--y:${y}%;--d:${d}s;--dl:${dl}s"></i>`
  ).join('');
  document.body.prepend(layer);
 }

 /* Ensure remote official images load with no-referrer */
 const heroArt = document.querySelector('.hero > a');
 if (heroArt) {
  heroArt.innerHTML = `<img referrerpolicy="no-referrer" src="${work.hero}" fetchpriority="high" alt="${work.name}主視覺">`;
 }

 const heroTitle = document.querySelector('.hero .title');
 if (heroTitle) {
  const logoImg = heroTitle.querySelector('.game-logo img');
  if (logoImg) logoImg.referrerPolicy = 'no-referrer';

  const officialLinks = [...heroTitle.querySelectorAll(':scope > a.official')];
  const badge = document.createElement('p');
  badge.className = 'aya-badge';
  badge.innerHTML = '<span>片桐由摩 × 清白かりん</span><strong>和風愛麗絲 × 感應敘情奇幻</strong>';

  if (officialLinks.length) {
   const linkGroup = document.createElement('div');
   linkGroup.className = 'hero-links';
   officialLinks.forEach(a => linkGroup.append(a));
   [...heroTitle.childNodes].forEach(node => {
    if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) node.remove();
   });
   heroTitle.append(badge, linkGroup);
  } else {
   heroTitle.append(badge);
  }
 }

 /* Chapter Navigation */
 const chapterNav = document.createElement('nav');
 chapterNav.className = 'aya-nav';
 chapterNav.setAttribute('aria-label', '專題章節');
 chapterNav.innerHTML = `
  <a href="#news" class="is-accent">最新動態</a>
  <button type="button" data-scroll="story">物語</button>
  <button type="button" data-scroll="characters">登場人物</button>
  <button type="button" data-scroll="cg-gallery-title">公開 CG</button>
  <button type="button" data-scroll="release-overview">版本與特典</button>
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
  <section id="story" class="aya-story">
   <p class="aya-eyebrow">STORY · ETERNAL SPRING MIRROR</p>
   <div class="aya-section-head">
    <h2>物語</h2>
    <span class="aya-counter">TENKEI NO SATO</span>
   </div>
   <div class="aya-story-grid">
    <div>
     <p class="aya-story-catch">受困於荊棘中的秘密，與<span>美麗的虛偽之姬</span></p>
     <p class="aya-story-genre">在虛幻的常春世界裡連結心靈的戀愛 ADV<br>——和風愛麗絲 × 感應敘情奇幻</p>
     <dl class="aya-staff-strip">
      <div><dt>劇本</dt><dd>片桐 由摩</dd></div>
      <div><dt>角色設計</dt><dd>清白 かりん</dd></div>
      <div><dt>總監</dt><dd>悠瀬 あきら</dd></div>
      <div><dt>製作人</dt><dd>寺嶋 桃子</dd></div>
      <div><dt>主題曲</dt><dd>「相響む-aitoyomu-」／ココシマナオト</dd></div>
     </dl>
    </div>
    <div class="aya-story-body">
     <p class="is-lead">某個下雪的夜晚。</p>
     <p>村莊遭到名為「虛異（うつろい）」的怪物襲擊，拯救了陷入絕境的妳與弟弟的，是一名白皙的青年。</p>
     <p>在他的引導下，為了治療弟弟而前去棲身的，是由渴求人類【秘密】的神明「御鏡大人（ミカガミサマ）」所守護的美麗常春之地——≪天鏡（てんけい）之里≫。</p>
     <p>巧合的是，這座里村正迎來數十年一度的大祭≪鏡華祭（けいかさい）≫。而在這場鏡華祭之中，侍奉御鏡大人、祈願里村繁榮與安寧的≪采女（うねめ）≫是不可或缺的存在。</p>
     <p class="is-quote">「直到鏡華祭為止，請務必替病倒的采女大人擔任替身。」</p>
     <p>受到如此懇求的妳，為了報恩而下定決心扮演采女，然而……</p>
     <p>在渴求秘密、美麗卻又虛幻的里村之中編織而成的——和風愛麗絲 × 感應敘情奇幻物語。</p>
    </div>
   </div>
  </section>

  <section id="characters" class="aya-cast">
   <p class="aya-eyebrow">CHARACTER · IBARAMORI &amp; ALICE</p>
   <div class="aya-section-head">
    <h2>登場人物</h2>
    <span class="aya-counter"><strong id="aya-index">01</strong> / ${totalLabel}</span>
   </div>

   <div class="aya-stage" id="aya-stage">
    <button type="button" class="aya-arrow is-prev" id="aya-prev" aria-label="上一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>

    <div class="aya-visual">
     <span class="aya-motif-mark" id="aya-motif-mark" aria-hidden="true"></span>
     <div class="aya-portrait-stage" id="aya-portrait-stage"></div>
    </div>

    <div class="aya-copy" id="aya-copy"></div>

    <button type="button" class="aya-arrow is-next" id="aya-next" aria-label="下一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
   </div>

   <div class="aya-roster" id="aya-roster" role="tablist" aria-label="角色列表"></div>
  </section>
 `;

 const stage = document.getElementById('aya-stage');
 const motifMarkEl = document.getElementById('aya-motif-mark');
 const portraitStage = document.getElementById('aya-portrait-stage');
 const copyEl = document.getElementById('aya-copy');
 const rosterEl = document.getElementById('aya-roster');
 const indexEl = document.getElementById('aya-index');
 const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

 const escapeHtml = str => String(str || '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
 }[ch]));

 /* Roster uses the exact same standing PNG cropped to the face -> 0% chance of mismatched avatars */
 rosterEl.innerHTML = characters.map((c, i) => `
  <button type="button" class="aya-thumb${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-idx="${i}" style="--thumb-accent:${c.tint}">
   <span class="aya-thumb-frame">
    <img referrerpolicy="no-referrer" loading="lazy" src="${c.art}" data-fallback="${escapeHtml(c.fallback)}" alt="${escapeHtml(c.name)}">
   </span>
   <span class="aya-thumb-label">${escapeHtml(c.name)}<span class="aya-thumb-sub">${escapeHtml(c.motif)}</span></span>
  </button>
 `).join('');

 rosterEl.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
   if (img.dataset.fallback && img.src !== img.dataset.fallback) {
    img.src = img.dataset.fallback;
   }
  }, {once: true});
 });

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

 let current = 0;
 let switchToken = 0;

 const renderCopy = c => {
  const rows = [
   ['CV', c.voice],
   ['年齡', c.age],
   ['所屬', c.role],
   ['主題意象', `${c.motif}（${c.motifCn}）`]
  ];

  copyEl.innerHTML = `
   <p class="aya-motif-pill">${escapeHtml(c.motif)} · ${escapeHtml(c.catchphrase)}</p>
   <div class="aya-name-row">
    <h3 class="aya-name-jp">${escapeHtml(c.name)}</h3>
    <span class="aya-name-ruby">${escapeHtml(c.ruby)}</span>
   </div>
   <p class="aya-catch-line">${escapeHtml(c.catchCn)}</p>
   ${c.tagline ? `<p class="aya-tagline">${escapeHtml(c.tagline)}</p>` : ''}
   <dl class="aya-meta-list">
    ${rows.map(([k, v]) => `<div class="aya-meta-row"><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
   </dl>
   <p class="aya-bio">${escapeHtml(c.description)}</p>
   <a class="aya-official-link" href="${site}chara/" target="_blank" rel="noopener noreferrer">官網登場人物 ↗</a>
  `;
 };

 const playReveal = (c, direction, instant) => {
  stage.style.setProperty('--char-accent', c.tint);
  indexEl.textContent = String(current + 1).padStart(2, '0');
  motifMarkEl.textContent = c.motif;

  const oldPortrait = portraitStage.querySelector('.aya-portrait');
  const nextPortrait = document.createElement('img');
  nextPortrait.className = 'aya-portrait';
  nextPortrait.referrerPolicy = 'no-referrer';
  nextPortrait.src = c.art;
  nextPortrait.alt = `${c.name} 立繪`;
  if (c.fallback) {
   nextPortrait.addEventListener('error', () => {
    if (nextPortrait.src !== c.fallback) nextPortrait.src = c.fallback;
   }, {once: true});
  }
  portraitStage.append(nextPortrait);

  renderCopy(c);

  if (instant || reducedMotion() || !nextPortrait.animate) {
   oldPortrait?.remove();
   return;
  }

  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const shift = direction * 24;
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
  ], {duration: 560, easing: ease, fill: 'both'});

  copyEl.animate([
   {opacity: 0, transform: 'translateY(14px)'},
   {opacity: 1, transform: 'translateY(0)'}
  ], {duration: 500, easing: ease, fill: 'both'});
 };

 const select = async (nextIdx, instant = false) => {
  const count = characters.length;
  const target = (nextIdx + count) % count;
  if (!instant && target === current) return;

  const direction = target >= current ? 1 : -1;
  current = target;
  const token = ++switchToken;

  [...rosterEl.querySelectorAll('.aya-thumb')].forEach((btn, i) => {
   const active = i === target;
   btn.classList.toggle('is-active', active);
   btn.setAttribute('aria-selected', String(active));
  });

  const c = characters[target];
  if (!instant) {
   await preloadImage(c.art);
   if (token !== switchToken) return;
  }

  playReveal(c, direction, instant);
 };

 rosterEl.addEventListener('click', event => {
  const btn = event.target.closest('.aya-thumb');
  if (btn) select(Number(btn.dataset.idx));
 });

 document.getElementById('aya-prev')?.addEventListener('click', () => select(current - 1));
 document.getElementById('aya-next')?.addEventListener('click', () => select(current + 1));

 stage.setAttribute('tabindex', '0');
 stage.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') select(current - 1);
  if (event.key === 'ArrowRight') select(current + 1);
 });

 select(0, true);
})();
