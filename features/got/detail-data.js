(() => {
 const {work, characters} = featureData;
 const site = 'https://mu-game.net/got/';

 /* Bespoke sacred teardrop & candlelight dust motes */
 if (!document.querySelector('.got-tears')) {
  const tears = document.createElement('div');
  tears.className = 'got-tears';
  tears.setAttribute('aria-hidden', 'true');
  const drops = [
   [9,14,18,-2],[22,68,24,-9],[36,24,21,-5],[54,12,26,-13],
   [69,58,22,-7],[83,22,19,-11],[92,72,25,-15],[28,84,23,-6],
   [76,82,20,-10],[45,46,27,-16],[15,44,22,-4],[88,42,24,-8]
  ];
  tears.innerHTML = drops.map(([x,y,d,dl], idx) =>
   `<i class="${idx % 3 === 0 ? 'is-gold' : 'is-tear'}" style="--x:${x}%;--y:${y}%;--d:${d}s;--dl:${dl}s"></i>`
  ).join('');
  document.body.prepend(tears);
 }

 /* Remote official images with no-referrer */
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
  badge.className = 'got-badge';
  badge.innerHTML = '<span>官方同捆中／英翻譯版</span><strong>女神 22 周年完全重製 · R18</strong>';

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

 /* Fix footer copyright to MU */
 const footer = document.querySelector('#showcase > footer');
 if (footer) {
  footer.innerHTML = footer.innerHTML.replace('© IDEA FACTORY', '©MU / mu-game.net');
 }

 /* Chapter Navigation */
 const chapterNav = document.createElement('nav');
 chapterNav.className = 'got-nav';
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
  <section id="story" class="got-story">
   <p class="got-eyebrow">STORY</p>
   <div class="got-section-head">
    <h2>物語</h2>
    <span class="got-counter">GRANDEUR CHRONICLE</span>
   </div>
   <div class="got-story-grid">
    <div>
     <p class="got-story-catch">世間為血風所籠罩，<br><span>終幕之鐘此刻鳴響——</span></p>
     <p class="got-story-sub">活在戰國時代的聖女育成戀愛模擬遊戲。</p>
    </div>
    <div class="got-story-body">
     <p class="is-lead">流傳著眾多建國神話的土地——格蘭多爾（グランドール）。</p>
     <p>主人公作為這片土地上必定誕生的女神卡莉亞（カリーア）之轉世——『聖女』而降生於世。</p>
     <p>然而近年來王室的信仰心日漸淡薄，聖女開始被視作替王族留存強大力量的『容器』、以及戰爭的工具。</p>
     <p>正因如此，她被雙親隱瞞了存在，在對自身價值一無所知的情況下長大成人……然而歷史的驚濤駭浪終究吞沒了主人公，改變了她的命運。</p>
    </div>
   </div>
  </section>

  <section id="characters" class="got-cast">
   <p class="got-eyebrow">CHARACTER</p>
   <div class="got-section-head">
    <h2>登場人物</h2>
    <span class="got-counter"><strong id="got-index">01</strong> / ${totalLabel}</span>
   </div>

   <div class="got-stage" id="got-stage">
    <button type="button" class="got-arrow is-prev" id="got-prev" aria-label="上一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>

    <div class="got-visual">
     <div class="got-portrait-stage" id="got-portrait-stage"></div>
    </div>

    <div class="got-copy" id="got-copy"></div>

    <button type="button" class="got-arrow is-next" id="got-next" aria-label="下一位角色">
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
   </div>

   <div class="got-roster" id="got-roster" role="tablist" aria-label="角色列表"></div>
  </section>
 `;

 const castSection = document.getElementById('characters');
 const stage = document.getElementById('got-stage');
 const portraitStage = document.getElementById('got-portrait-stage');
 const copyEl = document.getElementById('got-copy');
 const rosterEl = document.getElementById('got-roster');
 const indexEl = document.getElementById('got-index');
 const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

 rosterEl.innerHTML = characters.map((c, i) => `
  <button type="button" class="got-thumb${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-idx="${i}" style="--thumb-accent:${c.tint}">
   <span class="got-thumb-frame">
    <img referrerpolicy="no-referrer" loading="lazy" src="${c.navi}" alt="${c.name}">
   </span>
   <span class="got-thumb-label">${c.name}</span>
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
   ['譯名', c.cn],
   c.voice ? ['CV', c.voice] : null,
   c.age ? ['年齡', c.age] : null
  ].filter(Boolean);

  copyEl.innerHTML = `
   <p class="got-role-line">${escapeHtml(c.role)}</p>
   <h3 class="got-name-jp">${escapeHtml(c.name)}</h3>
   ${c.tagline ? `<p class="got-tagline">${escapeHtml(c.tagline)}</p>` : ''}
   <dl class="got-meta-list">
    ${rows.map(([k, v]) => `<div class="got-meta-row"><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
   </dl>
   <p class="got-bio">${escapeHtml(c.description)}</p>
   <a class="got-official-link" href="${site}character/" target="_blank" rel="noopener noreferrer">官網角色介紹 ↗</a>
  `;
 };

 const playReveal = (c, direction, instant) => {
  castSection?.style.setProperty('--char-accent', c.tint);
  stage.style.setProperty('--char-accent', c.tint);
  indexEl.textContent = String(current + 1).padStart(2, '0');

  const oldPortrait = portraitStage.querySelector('.got-portrait');
  const nextPortrait = document.createElement('img');
  nextPortrait.className = 'got-portrait';
  nextPortrait.referrerPolicy = 'no-referrer';
  nextPortrait.src = c.art;
  nextPortrait.alt = `${c.name} 立繪`;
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

  [...rosterEl.querySelectorAll('.got-thumb')].forEach((btn, i) => {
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
  const btn = event.target.closest('.got-thumb');
  if (btn) select(Number(btn.dataset.idx));
 });

 document.getElementById('got-prev')?.addEventListener('click', () => select(current - 1));
 document.getElementById('got-next')?.addEventListener('click', () => select(current + 1));

 stage.setAttribute('tabindex', '0');
 stage.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') select(current - 1);
  if (event.key === 'ArrowRight') select(current + 1);
 });

 select(0, true);
})();
