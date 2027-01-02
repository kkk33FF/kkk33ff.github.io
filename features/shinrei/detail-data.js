(() => {
 const {work, characters} = featureData;
 const site = 'https://www.otomate.jp/shinrei/';

 /* Ensure remote official images load with no-referrer */
 const heroArt = document.querySelector('.hero > a');
 heroArt.innerHTML = `<img referrerpolicy="no-referrer" src="${work.hero}" fetchpriority="high" alt="${work.name}主视觉">`;

 const heroTitle = document.querySelector('.hero .title');
 const logoImg = heroTitle.querySelector('.game-logo img');
 if (logoImg) logoImg.referrerPolicy = 'no-referrer';

 const officialLinks = [...heroTitle.querySelectorAll(':scope > a.official')];
 if (officialLinks.length) {
  const linkGroup = document.createElement('div');
  linkGroup.className = 'hero-links';
  officialLinks.forEach(a => linkGroup.append(a));
  [...heroTitle.childNodes].forEach(node => {
   if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) node.remove();
  });
  heroTitle.append(linkGroup);
 }

 /* Lean chapter navigation */
 const chapterNav = document.createElement('nav');
 chapterNav.className = 'shinrei-nav';
 chapterNav.setAttribute('aria-label', '专题章节');
 chapterNav.innerHTML = `
  <a href="#news" class="is-accent">宣传时间线</a>
  <a href="#story">物語</a>
  <button type="button" data-scroll="characters">登場人物</button>
 `;
 document.querySelector('.feature-header').append(chapterNav);
 chapterNav.addEventListener('click', event => {
  const btn = event.target.closest('[data-scroll]');
  if (btn) {
   document.getElementById(btn.dataset.scroll)?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
   });
  }
 });

 /* Story + Cast (aligned to Olympia's clean blog scope) */
 const container = document.getElementById('feature-story-and-cast');
 container.innerHTML = `
  <section id="story" class="shinrei-story" aria-labelledby="shinrei-story-title">
   <div class="shinrei-wrap shinrei-reveal">
    <h2 id="shinrei-story-title">物語</h2>
    <div class="shinrei-story-copy">
     <p>侍奉神佛的「神隷」们，为了守护人类而战的<strong>「疑似世界」</strong>。</p>
     <p>误入其中的你，被视为唯一能够治愈他们因战斗所负「秽」的存在——<strong>「巫女」</strong>。</p>
     <p>在袭击人类的怪物「虚玉」盘踞的悲痛世界里，<br>即便迷惘仍彼此思念，最终抵达的究竟是天、还是地。</p>
     <p class="story-lead">这是直面残酷命运、跨越两个世界的恋爱谭。</p>
     <div class="story-links">
      <a href="${site}story/" target="_blank" rel="noopener noreferrer">日文原文 ↗</a>
      <a href="${site}story/?page=world" target="_blank" rel="noopener noreferrer">世界观设定 ↗</a>
     </div>
    </div>
   </div>
  </section>

  <section id="characters" class="shinrei-cast" aria-labelledby="shinrei-cast-title">
   <div class="shinrei-wrap">
    <header class="shinrei-cast-head">
     <h2 id="shinrei-cast-title">登場人物</h2>
     <span class="shinrei-counter" aria-live="polite">01 / 07</span>
    </header>

    <div class="shinrei-cast-stage">
     <button type="button" class="shinrei-arrow" id="shinrei-prev" aria-label="上一位人物">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></svg>
     </button>

     <div id="shinrei-cast-panel" role="tabpanel" tabindex="0">
      <div class="shinrei-visual">
       <div class="shinrei-bg-stage" aria-hidden="true">
        <img class="shinrei-bg-strip" referrerpolicy="no-referrer" alt="" decoding="async">
       </div>
       <button type="button" class="shinrei-portrait" data-art-preview>
        <img referrerpolicy="no-referrer" alt="" decoding="async">
       </button>
      </div>

      <div class="shinrei-copy">
       <div class="shinrei-name-wrap">
        <img class="shinrei-name-art" referrerpolicy="no-referrer" alt="" hidden>
        <h3 class="shinrei-name-text"></h3>
       </div>

       <div class="shinrei-rule" aria-hidden="true"></div>

       <dl class="shinrei-meta-list">
        <div class="meta-role"><dt>所属</dt><dd class="shinrei-role"></dd></div>
        <div class="meta-cn"><dt>译名</dt><dd class="shinrei-cn-name"></dd></div>
        <div class="meta-voice" hidden><dt>CV</dt><dd class="shinrei-voice"></dd></div>
       </dl>

       <p class="shinrei-ability" hidden></p>
       <p class="shinrei-bio"></p>

       <a class="shinrei-ext" href="${work.castSource[1]}" target="_blank" rel="noopener noreferrer">${work.castSource[0]} ↗</a>
      </div>
     </div>

     <button type="button" class="shinrei-arrow" id="shinrei-next" aria-label="下一位人物">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></svg>
     </button>
    </div>

    <div class="shinrei-roster" role="tablist" aria-label="选择人物"></div>
   </div>
  </section>
 `;

 /* Character selector + choreographed curtain-slide animation */
 const castSec = container.querySelector('.shinrei-cast');
 const panel = castSec.querySelector('#shinrei-cast-panel');
 const counterEl = castSec.querySelector('.shinrei-counter');
 const roster = castSec.querySelector('.shinrei-roster');
 const bgStage = panel.querySelector('.shinrei-bg-stage');
 const bgStrip = panel.querySelector('.shinrei-bg-strip');
 const portraitBtn = panel.querySelector('.shinrei-portrait');
 const portraitImg = portraitBtn.querySelector('img');
 const copyEl = panel.querySelector('.shinrei-copy');
 const nameArt = panel.querySelector('.shinrei-name-art');
 const nameText = panel.querySelector('.shinrei-name-text');
 const roleEl = panel.querySelector('.shinrei-role');
 const cnWrap = panel.querySelector('.meta-cn');
 const cnEl = panel.querySelector('.shinrei-cn-name');
 const voiceWrap = panel.querySelector('.meta-voice');
 const voiceEl = panel.querySelector('.shinrei-voice');
 const abilityEl = panel.querySelector('.shinrei-ability');
 const bioEl = panel.querySelector('.shinrei-bio');
 const prevBtn = castSec.querySelector('#shinrei-prev');
 const nextBtn = castSec.querySelector('#shinrei-next');
 const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

 let activeIndex = -1;
 let displayedIndex = -1;
 let runningAnims = [];
 let outgoingImg;
 let outgoingBg;

 function clearTransition() {
  runningAnims.forEach(a => a.cancel());
  runningAnims = [];
  outgoingImg?.remove();
  outgoingBg?.remove();
  outgoingImg = undefined;
  outgoingBg = undefined;
 }
 reduceMotion.addEventListener('change', clearTransition);

 portraitImg.addEventListener('error', () => {
  const c = characters[displayedIndex];
  if (c && portraitImg.src !== c.navi) portraitImg.src = c.navi;
 });
 bgStrip.addEventListener('error', () => { bgStrip.hidden = true; });
 bgStrip.addEventListener('load', () => { bgStrip.hidden = false; });

 /* When official nameArt loads, it already includes JP name + CV + catchphrase — hide duplicate CV/name */
 nameArt.addEventListener('load', () => {
  nameArt.hidden = false;
  copyEl.classList.add('has-name-art');
  voiceWrap.hidden = true;
 });
 nameArt.addEventListener('error', () => {
  nameArt.hidden = true;
  copyEl.classList.remove('has-name-art');
  const ch = characters[displayedIndex];
  voiceWrap.hidden = !ch?.voice;
 });

 const tabs = characters.map((ch, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = `shinrei-tab-${idx}`;
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-controls', panel.id);
  btn.style.setProperty('--tab-accent', ch.tint);
  btn.innerHTML = `<span class="roster-thumb"><img referrerpolicy="no-referrer" loading="lazy" src="${ch.navi}" alt=""></span><span class="roster-label">${ch.name}</span>`;
  btn.addEventListener('click', () => select(idx));
  roster.append(btn);
  return btn;
 });

 prevBtn.addEventListener('click', () => select((activeIndex - 1 + characters.length) % characters.length, -1));
 nextBtn.addEventListener('click', () => select((activeIndex + 1) % characters.length, 1));

 function preloadImage(url) {
  return new Promise(resolve => {
   if (!url) { resolve(); return; }
   const img = new Image();
   img.referrerPolicy = 'no-referrer';
   img.onload = () => {
    if (img.decode) img.decode().then(resolve, resolve);
    else resolve();
   };
   img.onerror = resolve;
   img.src = url;
   setTimeout(resolve, 900);
  });
 }

 function renderCharacter(idx) {
  const ch = characters[idx];
  tabs.forEach((tab, i) => {
   tab.tabIndex = i === idx ? 0 : -1;
   tab.setAttribute('aria-selected', String(i === idx));
  });
  panel.setAttribute('aria-labelledby', tabs[idx].id);
  castSec.style.setProperty('--char-accent', ch.tint);
  counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(characters.length).padStart(2, '0')}`;

  nameText.textContent = ch.name;
  copyEl.classList.remove('has-name-art');
  nameArt.hidden = true;
  nameArt.src = ch.nameArt;

  roleEl.textContent = ch.role;
  cnWrap.hidden = !ch.cn;
  cnEl.textContent = ch.cn || '';
  voiceEl.textContent = ch.voice || '';
  voiceWrap.hidden = !ch.voice;

  if (ch.ability) {
   abilityEl.hidden = false;
   const cleaned = ch.ability.replace(/^能力[：:]\s*/, '');
   abilityEl.innerHTML = `<span class="ability-tag">能力</span>${cleaned}`;
  } else {
   abilityEl.hidden = true;
   abilityEl.textContent = '';
  }

  bioEl.textContent = ch.description;

  bgStrip.hidden = false;
  bgStrip.src = ch.crest;

  portraitBtn.setAttribute('aria-label', `放大${ch.name}立绘`);
  portraitImg.alt = ch.name;
  portraitImg.src = ch.art;
  displayedIndex = idx;
 }

 function playCurtainReveal(isInitial = false) {
  if (reduceMotion.matches || !bgStrip.animate) return;
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const anims = [];

  if (!bgStrip.hidden) {
   anims.push(bgStrip.animate([
    {opacity: 0, transform: 'translateY(-36px)', clipPath: 'inset(0 0 100% 0)'},
    {opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0% 0)'}
   ], {duration: isInitial ? 760 : 620, delay: isInitial ? 80 : 60, easing: ease, fill: 'both'}));
  }

  if (isInitial) {
   anims.push(portraitImg.animate([
    {opacity: 0, transform: 'translateY(14px)'},
    {opacity: 1, transform: 'none'}
   ], {duration: 640, easing: ease, fill: 'both'}));
  }

  runningAnims.push(...anims);
 }

 async function select(idx, explicitDir) {
  if (activeIndex === idx) return;
  activeIndex = idx;
  const isInitial = displayedIndex === -1;

  if (isInitial || reduceMotion.matches || !portraitImg.animate) {
   clearTransition();
   renderCharacter(idx);
   playCurtainReveal(true);
   return;
  }

  await Promise.all([
   preloadImage(characters[idx].art),
   preloadImage(characters[idx].crest),
   preloadImage(characters[idx].nameArt)
  ]);
  if (idx !== activeIndex || idx === displayedIndex) return;

  clearTransition();
  const dir = explicitDir || Math.sign(idx - displayedIndex) || 1;
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';

  const ghost = portraitImg.cloneNode();
  ghost.classList.add('shinrei-portrait-outgoing');
  ghost.setAttribute('aria-hidden', 'true');
  portraitBtn.append(ghost);
  outgoingImg = ghost;

  let ghostBg;
  if (!bgStrip.hidden && bgStrip.naturalWidth) {
   ghostBg = bgStrip.cloneNode();
   ghostBg.classList.add('shinrei-bg-outgoing');
   ghostBg.setAttribute('aria-hidden', 'true');
   bgStage.append(ghostBg);
   outgoingBg = ghostBg;
  }

  renderCharacter(idx);

  const anims = [
   ghost.animate([
    {opacity: 1, transform: 'translateX(0)'},
    {opacity: 0, transform: `translateX(${-20 * dir}px)`}
   ], {duration: 240, easing: 'ease-out', fill: 'forwards'}),
   portraitImg.animate([
    {opacity: 0, transform: `translateX(${22 * dir}px)`},
    {opacity: 1, transform: 'translateX(0)'}
   ], {duration: 500, easing: ease}),
   copyEl.animate([
    {opacity: 0, transform: 'translateY(10px)'},
    {opacity: 1, transform: 'translateY(0)'}
   ], {duration: 460, delay: 70, easing: ease, fill: 'backwards'})
  ];

  if (ghostBg) {
   anims.push(ghostBg.animate([
    {opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0% 0)'},
    {opacity: 0, transform: 'translateY(20px)', clipPath: 'inset(100% 0 0 0)'}
   ], {duration: 280, easing: 'ease-in', fill: 'forwards'}));
  }

  runningAnims = anims;
  playCurtainReveal(false);

  anims[0].onfinish = () => {
   ghost.remove();
   if (outgoingImg === ghost) outgoingImg = undefined;
  };
  if (ghostBg) {
   const bgOut = anims[3];
   bgOut.onfinish = () => {
    ghostBg.remove();
    if (outgoingBg === ghostBg) outgoingBg = undefined;
   };
  }
 }

 roster.addEventListener('keydown', event => {
  const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  if (!step && event.key !== 'Home' && event.key !== 'End') return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (activeIndex + step + characters.length) % characters.length;
  select(next, step || 0);
  tabs[next].focus();
 });

 const reveals = container.querySelectorAll('.shinrei-reveal');
 if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const io = new IntersectionObserver(entries => {
   entries.forEach(entry => {
    if (entry.isIntersecting) {
     entry.target.classList.add('is-visible');
     io.unobserve(entry.target);
    }
   });
  }, {threshold: 0.08});
  reveals.forEach(el => io.observe(el));
 } else {
  reveals.forEach(el => el.classList.add('is-visible'));
 }

 select(0);
})();
