(() => {
 const {characters} = featureData;
 const site = 'https://www.otomate.jp/genroh/switch/';

 // Hero responsive artwork (switches cleanly to vertical hero-mobile.jpg on phones)
 const hero = document.querySelector('.hero > a');
 if (hero) {
  hero.innerHTML = `<picture><source media="(max-width:760px)" srcset="art/hero-mobile.jpg"><img src="art/hero.jpg" alt="源狼官方主視覺" fetchpriority="high"></picture>`;
 }

 // Hero title strip
 const titleCn = document.querySelector('.hero .game-title-cn');
 if (titleCn) titleCn.remove();
 const title = document.querySelector('.hero .title');
 if (title) {
  const meta = document.createElement('div');
  meta.className = 'genroh-meta';
  const smallEl = title.querySelector('small');
  const dateEl = title.querySelector('.date');
  if (smallEl) meta.append(smallEl);
  if (dateEl) meta.append(dateEl);
  const links = document.createElement('div');
  links.className = 'genroh-official-links';
  links.append(...title.querySelectorAll('.official'));
  meta.append(links);
  const h1 = title.querySelector('h1');
  title.replaceChildren(...(h1 ? [h1, meta] : [meta]));
  title.insertAdjacentHTML('beforeend', '<a class="genroh-news" href="#news">宣傳時間線 <span>→</span></a>');
 }

 // Story & Full-Scale Character Showcase (zero gimmicky animations)
 const storyAndCast = document.getElementById('feature-story-and-cast');
 if (storyAndCast) {
  storyAndCast.innerHTML = `
  <section class="genroh-story" id="story" aria-labelledby="genroh-story-title">
   <div class="genroh-story-frame">
    <div class="genroh-era">
     <span class="genroh-era-sub">治承三年</span>
     <strong>1179</strong>
     <span class="genroh-era-loc">奧州 · 平泉</span>
    </div>
    <div class="genroh-story-copy">
     <h2 id="genroh-story-title">物語 <small>story</small></h2>
     <p>1179 年，日本。京都之中，平清盛率領的平家一門正處於繁盛時期。</p>
     <p>都城附近的驛站發生了行商「吉次一族」年輕當主遭殺害的事件。一族的秘寶「龍煌石」不翼而飛，真相從此埋藏於黑暗之中。</p>
     <p>遠離京都的奧州陸奧國沿海，年僅十二歲的少女沙耶失去了母親。她在村長家工作維生，自幼便有識破謊言、辨明事物本質的非凡能力。</p>
     <blockquote>「お迎えに参りました。お嬢様」</blockquote>
     <p>某日，一支隊伍前來迎接她，將她帶往奧州繁華之都平泉。在前所未見的世界中，她與源義經及其郎黨相遇。此時的沙耶還不知道，一場席捲全日本的源平合戰即將到來。</p>
     <a class="genroh-link-seal" href="${site}story/" target="_blank" rel="noopener noreferrer">日文原文 ↗</a>
    </div>
   </div>
  </section>
  <section class="genroh-cast" id="characters" aria-labelledby="genroh-cast-title">
   <h2 id="genroh-cast-title">登場人物 <small>character</small></h2>
   <div class="genroh-cast-nav" role="tablist" aria-label="登場人物"></div>
   <div class="genroh-cast-stage" id="genroh-character" role="tabpanel">
    <button class="genroh-standing" type="button" data-art-preview aria-label="放大人物立繪">
     <img alt="" decoding="async">
    </button>
    <div class="genroh-bio">
     <div class="genroh-nameplate">
      <img class="genroh-nameplate-img" alt="" decoding="async">
      <h3 class="sr-only"></h3>
     </div>
     <p class="genroh-description"></p>
     <a class="genroh-profile" target="_blank" rel="noopener noreferrer">官方人物介紹 ↗</a>
    </div>
   </div>
  </section>`;

  const nav = document.querySelector('.genroh-cast-nav');
  const stage = document.querySelector('.genroh-cast-stage');
  const standingBtn = stage.querySelector('.genroh-standing');
  const standingImg = standingBtn.querySelector('img');
  const nameplateImg = stage.querySelector('.genroh-nameplate-img');
  const srTitle = stage.querySelector('.genroh-nameplate h3');
  const descEl = stage.querySelector('.genroh-description');
  const profileLink = stage.querySelector('.genroh-profile');

  const buttons = characters.map((person, index) => {
   const btn = document.createElement('button');
   btn.type = 'button';
   btn.id = `genroh-person-${index}`;
   btn.className = 'genroh-nav-card';
   btn.style.setProperty('--tab-tint', person.tint);
   btn.setAttribute('role', 'tab');
   btn.setAttribute('aria-controls', stage.id);
   btn.setAttribute('aria-label', `${person.name}${person.voice ? '（CV：' + person.voice + '）' : ''}`);
   btn.innerHTML = `<img src="${person.portrait}" alt="${person.name}" loading="lazy" decoding="async">`;
   btn.addEventListener('click', () => select(index, true));
   nav.append(btn);
   return btn;
  });

  let activeIndex = -1;
  let revision = 0;

  function select(index, userTriggered) {
   if (index === activeIndex) return;
   activeIndex = index;
   const req = ++revision;
   const person = characters[index];
   const nameplateSrc = person.nameplate || `art/name-${index}.png`;

   buttons.forEach((btn, i) => {
    const active = i === index;
    btn.setAttribute('aria-selected', String(active));
    btn.tabIndex = active ? 0 : -1;
    if (active && userTriggered && matchMedia('(max-width: 860px)').matches) {
     btn.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    }
   });

   stage.setAttribute('aria-labelledby', buttons[index].id);
   stage.style.setProperty('--person-tint', person.tint);
   nameplateImg.src = nameplateSrc;
   nameplateImg.alt = `${person.role} ${person.name}${person.voice ? ' CV：' + person.voice : ''}`;
   srTitle.textContent = `${person.name}${person.voice ? ' · CV. ' + person.voice : ''}`;
   descEl.textContent = person.description;
   profileLink.href = site + 'chara/?page=' + index;
   standingBtn.setAttribute('aria-label', `放大 ${person.name} 立繪`);

   const incoming = new Image();
   incoming.src = person.art;
   incoming.decode().catch(() => {}).then(() => {
    if (req !== revision) return;
    standingImg.src = person.art;
    standingImg.alt = person.name + '立繪';
    if (userTriggered && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
     stage.getAnimations().forEach(a => a.cancel());
     stage.animate([{opacity: 0.45}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
    }
   });
  }

  nav.addEventListener('keydown', event => {
   if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
   event.preventDefault();
   const next = event.key === 'Home'
    ? 0
    : event.key === 'End'
     ? buttons.length - 1
     : (activeIndex + (event.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
   select(next, true);
   buttons[next].focus();
  });

  // Default to Minamoto no Yoshitsune (index 1)
  select(1, false);
 }

 // Append special edition cover alongside normal cover
 document.addEventListener('DOMContentLoaded', () => {
  const cover = document.querySelector('#release-overview .edition-cover');
  if (!cover) return;
  const special = document.createElement('a');
  special.href = 'art/special.png';
  special.className = 'benefit-image';
  special.dataset.artPreview = '';
  special.innerHTML = '<img src="art/special.png" alt="特裝版包裝" loading="lazy">';
  cover.append(special);
 });
})();
