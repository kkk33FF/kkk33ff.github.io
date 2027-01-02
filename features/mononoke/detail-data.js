(() => {
 const {work, characters} = featureData;
 const site = 'https://www.otomate.jp/mononoke/';

 /* Restore drifting luminous bellflower particles matching official site ambiance */
 const petals = [
  [4, 18, 28, 27, 4, 42], [87, 38, 22, 33, 13, -24],
  [15, 67, 18, 26, 17, 34], [65, 24, 24, 34, 8, -20],
  [30, 80, 20, 30, 23, 29], [94, 73, 30, 29, 20, -32],
  [43, 49, 16, 25, 11, 18], [76, 91, 22, 31, 27, 24],
  [9, 46, 25, 35, 17, -22], [53, 62, 18, 28, 17, 32],
  [91, 9, 16, 32, 4, -28], [22, 94, 24, 36, 32, 24]
 ];
 const layer = document.createElement('div');
 layer.className = 'cherry-petals';
 layer.setAttribute('aria-hidden', 'true');
 layer.innerHTML = petals.map(([x, y, size, duration, delay, sway]) =>
  `<span style="--x:${x}%;--y:${y}%;--size:${size}px;--duration:${duration}s;--delay:-${delay}s;--sway:${sway}px"></span>`
 ).join('');
 document.body.prepend(layer);

 const heroArt = document.querySelector('.hero > a');
 heroArt.innerHTML = `<picture>
  <source media="(max-width:620px)" srcset="art/hero-mobile.webp">
  <img src="${work.hero}" width="1920" height="1369" fetchpriority="high" alt="${work.name}主视觉">
 </picture>`;

 const heroTitle = document.querySelector('.hero .title');
 const titleHeading = heroTitle.querySelector('h1');
 titleHeading.setAttribute('aria-label', work.original);
 titleHeading.querySelector('.game-title-cn')?.remove();
 titleHeading.insertAdjacentHTML('afterend', `<nav class="hero-chapters" aria-label="专题导航">
  <a class="hero-news" href="#news">宣传时间线 <span aria-hidden="true">↓</span></a>
  <a class="hero-story" href="#story" lang="zh-Hant">物語 <span aria-hidden="true">↓</span></a>
 </nav>`);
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

 const chapterNav = document.createElement('nav');
 chapterNav.className = 'mononoke-chapter-nav';
 chapterNav.setAttribute('aria-label', '专题章节');
 chapterNav.innerHTML = `
  <a href="#news">宣传时间线</a>
  <a href="#story">物語</a>
  <button type="button" data-section-scroll="characters">登場人物</button>
  <button type="button" data-section-scroll="cg-gallery-title">公開 CG</button>
  <button type="button" data-section-scroll="releases">版本與特典</button>
 `;
 document.querySelector('.feature-header').append(chapterNav);
 document.querySelector('.releases').id = 'releases';
 chapterNav.addEventListener('click', event => {
  const button = event.target.closest('[data-section-scroll]');
  if (button) {
   document.getElementById(button.dataset.sectionScroll)?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
   });
  }
 });

 document.addEventListener('DOMContentLoaded', () => {
  const release = document.querySelector('.releases');
  const [traditional, japanese] = release.querySelectorAll('#release-overview .edition-prices');
  const links = release.querySelector('.release-links');
  const shopLink = links.querySelector('a[href="#edition-shops"]');
  traditional?.append(links);
  if (japanese && shopLink) {
   const japaneseLinks = document.createElement('div');
   japaneseLinks.className = 'release-links';
   const editionLink = links.querySelector('a[href="#edition"]').cloneNode(true);
   japaneseLinks.append(editionLink);
   japaneseLinks.append(shopLink);
   japanese.append(japaneseLinks);
  }

  /* Subtle scroll-reveal matching official inview fade-up */
  const targets = document.querySelectorAll('.mononoke-story-copy, .cg-gallery, .releases');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
   const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
     if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
     }
    });
   }, {threshold: 0.08});
   targets.forEach(el => {
    el.classList.add('mononoke-reveal');
    io.observe(el);
   });
  }
 }, {once: true});

 const narrative = document.getElementById('feature-story-and-cast');
 narrative.innerHTML = `
  <section id="story" class="mononoke-story" lang="zh-Hant" aria-labelledby="mononoke-story-title">
   <div class="mononoke-story-copy">
    <h2 id="mononoke-story-title">物語</h2>
    <p>很久以前，人與妖怪屢屢交戰。<br>直到陰陽師安倍晴明出手，紛爭才告終。</p>
    <p>千年過後，妖怪再度現身。<br>當年敗於晴明之手的大妖怪，<strong>化貓復活了。</strong></p>
    <p>為了對抗祖先的宿敵，身為晴明後裔的她，<br>選擇與擁有強大力量的妖怪締結<strong>主從契約</strong>。</p>
    <p>這場跨越千年的對決，取決於她尚未察覺的力量。</p>
    <a href="${site}story/" target="_blank" rel="noopener noreferrer">日文原文 <span aria-hidden="true">↗</span></a>
   </div>
  </section>
  <section class="mononoke-cast" id="characters" lang="zh-Hant" aria-labelledby="mononoke-cast-title">
   <div class="mononoke-cast-inner">
    <div class="mononoke-cast-head">
     <h2 id="mononoke-cast-title">登場人物</h2>
     <div class="mononoke-cast-tabs" role="tablist" aria-label="選擇人物"></div>
    </div>
    <div class="mononoke-cast-stage">
     <button type="button" class="mononoke-cast-arrow" id="mononoke-prev" aria-label="上一位人物">‹</button>
     <div id="mononoke-cast-panel" role="tabpanel" tabindex="0">
      <div class="mononoke-character-copy">
       <p class="mononoke-role"></p>
       <h3></h3>
       <p class="mononoke-voice"></p>
       <dl class="mononoke-facts">
        <div><dt>年齡</dt><dd data-fact="age"></dd></div>
        <div><dt>身高</dt><dd data-fact="height"></dd></div>
        <div class="fact-wide"><dt>喜歡的食物</dt><dd data-fact="food"></dd></div>
       </dl>
       <p class="mononoke-bio"></p>
       <a class="mononoke-cast-source" href="${work.castSource[1]}" target="_blank" rel="noopener noreferrer">${work.castSource[0]} <span aria-hidden="true">↗</span></a>
      </div>
      <button type="button" class="mononoke-portrait" data-art-preview>
       <img width="655" height="873" alt="" decoding="async" loading="lazy">
      </button>
     </div>
     <button type="button" class="mononoke-cast-arrow" id="mononoke-next" aria-label="下一位人物">›</button>
    </div>
   </div>
  </section>
 `;

 const cast = narrative.querySelector('.mononoke-cast');
 const tabList = cast.querySelector('[role="tablist"]');
 const panel = cast.querySelector('[role="tabpanel"]');
 const portrait = panel.querySelector('.mononoke-portrait');
 const image = portrait.querySelector('img');
 const title = panel.querySelector('h3');
 const role = panel.querySelector('.mononoke-role');
 const voice = panel.querySelector('.mononoke-voice');
 const factAge = panel.querySelector('[data-fact="age"]');
 const factHeight = panel.querySelector('[data-fact="height"]');
 const factFood = panel.querySelector('[data-fact="food"]');
 const bio = panel.querySelector('.mononoke-bio');
 const copy = panel.querySelector('.mononoke-character-copy');
 const prevBtn = cast.querySelector('#mononoke-prev');
 const nextBtn = cast.querySelector('#mononoke-next');
 const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let activeIndex = -1;
 let displayedIndex = -1;
 let transition = [];
 let afterimage;

 function clearTransition() {
  transition.forEach(animation => animation.cancel());
  transition = [];
  afterimage?.remove();
  afterimage = undefined;
 }
 reduceMotion.addEventListener('change', clearTransition);

 const tabs = characters.map(({name, tint}, index) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = `mononoke-person-${index}`;
  tab.style.setProperty('--tab-tint', tint);
  tab.textContent = name;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  tab.addEventListener('click', () => select(index));
  tabList.append(tab);
  return tab;
 });

 prevBtn.addEventListener('click', () => {
  select((activeIndex - 1 + characters.length) % characters.length, -1);
 });
 nextBtn.addEventListener('click', () => {
  select((activeIndex + 1) % characters.length, 1);
 });

 function showCharacter(index) {
  const character = characters[index];
  tabs.forEach((tab, position) => {
   tab.tabIndex = position === index ? 0 : -1;
   tab.setAttribute('aria-selected', String(position === index));
  });
  panel.setAttribute('aria-labelledby', tabs[index].id);
  cast.style.setProperty('--character-light', character.tint);
  cast.style.setProperty('--character-crest', `url("art/crest-${index}.png")`);
  title.textContent = character.name;
  role.textContent = character.role;
  voice.hidden = !character.voice;
  voice.textContent = character.voice ? `CV　${character.voice}` : '';
  factAge.textContent = character.age;
  factHeight.textContent = character.height;
  factFood.textContent = character.food;
  bio.textContent = character.description;
  portrait.setAttribute('aria-label', `放大${character.name}立繪`);
  image.src = character.art;
  displayedIndex = index;
 }

 async function select(index, explicitDir) {
  if (activeIndex === index) return;
  activeIndex = index;
  if (displayedIndex === -1 || reduceMotion.matches || !image.animate) {
   clearTransition();
   showCharacter(index);
   return;
  }
  const nextImage = new Image();
  nextImage.src = characters[index].art;
  try { await nextImage.decode(); } catch {}
  if (index !== activeIndex || index === displayedIndex) return;
  clearTransition();
  const direction = explicitDir || Math.sign(index - displayedIndex) || 1;
  if (reduceMotion.matches || !image.naturalWidth || !nextImage.naturalWidth) {
   showCharacter(index);
   return;
  }
  const outgoing = image.cloneNode();
  outgoing.classList.add('mononoke-portrait-outgoing');
  outgoing.setAttribute('aria-hidden', 'true');
  portrait.append(outgoing);
  afterimage = outgoing;
  showCharacter(index);
  const entrance = {duration: 420, easing: 'cubic-bezier(.2,.7,.22,1)'};
  transition = [
   outgoing.animate([
    {opacity: 1, transform: 'none'},
    {opacity: 0, transform: `translateX(${-22 * direction}px) scale(.985)`}
   ], {duration: 240, easing: 'ease-in', fill: 'forwards'}),
   image.animate([
    {opacity: 0, transform: `translateX(${24 * direction}px) scale(.985)`},
    {opacity: 1, transform: 'none'}
   ], entrance),
   copy.animate([
    {opacity: 0.3, transform: 'translateY(6px)'},
    {opacity: 1, transform: 'none'}
   ], entrance)
  ];
  transition[0].onfinish = () => {
   outgoing.remove();
   if (afterimage === outgoing) afterimage = undefined;
  };
 }

 tabList.addEventListener('keydown', event => {
  const offsets = {ArrowLeft: -1, ArrowRight: 1};
  let index = activeIndex;
  let dir = 0;
  if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = tabs.length - 1;
  else if (Object.hasOwn(offsets, event.key)) {
   dir = offsets[event.key];
   index = (index + dir + tabs.length) % tabs.length;
  } else return;
  event.preventDefault();
  select(index, dir);
  tabs[index].focus();
 });

 select(0);
})();
