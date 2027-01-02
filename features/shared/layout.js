(() => {
 const {work, characters = [], gallery = [], editions = [], shops = []} = featureData;
 const safe = value => String(value).replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
 const link = (url,label,style='') => `<a class="${style}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(label)} ↗</a>`;
 const blog = location.port==='8080'?'/':'https://square33.top/';
 const particles = (work.particles || []).map(([x,y,size,duration,delay,tint,shape,angle,glint='#8adcf7'],index)=>{
   const driftX = (8+(index*7)%17)*(x<32?1:x>68?-1:index%2?1:-1);
   const driftY = (14+(index*11)%20)*(y<38?1:y>62?-1:index%2?1:-1);
   const turn = (30+(index*23)%71)*(index%2?-1:1);
   const edge = 5 + Math.round(Math.min(x,100-x)*.25);
   const desktopX = x<50?edge:100-edge;
   const desktopDrift = (index===2||index===4?26:4+(index*3)%8)*(x<50?1:-1);
   return `<span data-shape="${shape}" style="--x:${x}%;--y:${y}%;--size:${size}px;--duration:${duration}s;--delay:${delay}s;--tint:${tint};--glint:${glint};--angle:${angle}deg;--drift-x:${driftX}vw;--drift-y:${driftY}vh;--turn:${turn}deg;--desktop-x:${desktopX}%;--desktop-drift:${desktopDrift}vw"></span>`;
 }).join('');
 document.body.innerHTML = `${particles ? `<div class="glass-particles" aria-hidden="true">${particles}</div>` : ''}
<header class="feature-header"><div class="feature-blog-links"><a class="site-brand" href="${blog}"><span aria-hidden="true">←</span>返回博客</a><a class="site-brand" href="${blog}timeline/#promotion">博客宣传时间线 <span aria-hidden="true">→</span></a></div></header>
<main id="showcase">
<section class="hero"><a href="#poster" data-art-preview aria-label="放大主视觉"><img src="${safe(work.hero)}" fetchpriority="high" alt="${safe(work.name)}主视觉"></a>
<div class="title"><small>${safe(work.platform || 'NINTENDO SWITCH　 /　 OTOMATE')}</small>
<h1>${work.logo ? `<span class="game-logo"><img src="${safe(work.logo)}" alt="${safe(work.original)} 官方 Logo"></span>` : ''}<span class="game-title-cn">${safe(work.name)}</span></h1>
${work.date ? `<div class="date">${safe(work.date)} ${work.dateNote ? `<small>${safe(work.dateNote)}</small>` : ''}</div>` : ''}
${(work.links || []).map(([label,url])=>link(url,label,'official')).join('　')}</div></section>
<a hidden id="latest" href="#news" aria-label="打开完整宣传时间线"><span>宣传记录</span><span class="latest-action">全部更新 <span aria-hidden="true">→</span></span></a>
${work.inlineStory ? '<div id="feature-story-and-cast"></div>' : `<div class="world-and-cast" ${work.story || characters.length ? '' : 'hidden'}>
<section class="cast-section" ${characters.length ? '' : 'hidden'}><h2>登场人物</h2><div class="cast-carousel" aria-label="登場人物"><button class="cast-arrow" id="cast-prev" type="button" aria-label="上一位">‹</button><div id="faces"></div><button class="cast-arrow" id="cast-next" type="button" aria-label="下一位">›</button></div><div class="cast-controls"><span id="cast-indicator"></span><button type="button" id="cast-open">查看人物介绍</button></div>${work.castSource ? `<p class="cast-source">${link(work.castSource[1],work.castSource[0])}</p>` : ''}</section>
<section class="world-entry" ${work.story ? '' : 'hidden'} aria-labelledby="world-entry-title">
 <a href="#story" class="world">
  ${work.story?.image ? `<img referrerpolicy="no-referrer" src="${safe(work.story.image)}"${work.story.local ? ` data-local="${safe(work.story.local)}"` : ''} alt="">` : ''}
  <span class="world-entry-copy" lang="zh-Hant"><span id="world-entry-title">物語</span><span class="world-entry-cta">閱讀序章 <span aria-hidden="true">→</span></span></span>
 </a>
</section>
</div>`}
<section class="cg-gallery" ${gallery.length ? '' : 'hidden'} aria-labelledby="cg-gallery-title">
 <h2 id="cg-gallery-title">公开 CG <button type="button" id="cg-all" aria-expanded="false" aria-controls="cg-archive">全部 <span id="cg-count"></span> 张</button></h2>
 <div id="stills" class="cg-strip" tabindex="0" role="region" aria-label="横向浏览公开 CG"></div>
 <div id="cg-archive" class="cg-archive" inert><div class="cg-archive-inner"><div class="cg-strip" id="cg-archive-grid"></div></div></div>
</section>

<section class="releases" ${editions.length || shops.length || work.shopSource ? '' : 'hidden'}><h2>版本与特典</h2>
 <div id="release-overview"></div>
 <div class="release-links">${editions.length ? '<a href="#edition">版本特典 →</a>' : ''}${shops.length ? '<a href="#edition-shops">店铺特典 →</a>' : ''}${work.shopSource && !shops.length ? link(work.shopSource,'官方店铺特典') : ''}</div>
</section>
<footer>© IDEA FACTORY${(work.footer || []).map(([label,url])=>'　·　'+link(url,label)).join('')}</footer>
</main>
<div id="reading-layer" class="reading-layer" hidden><div class="reading-veil" aria-hidden="true" data-close-reading></div><aside id="reading-view" class="reading-view" role="dialog" aria-modal="true" aria-labelledby="reading-title"><div class="reading-nav"><h2 id="reading-title" tabindex="-1"></h2><button type="button" data-close-reading aria-label="关闭阅读">×</button></div><article id="reading-article"></article></aside></div>
<dialog id="art-preview" aria-label="大图预览"><button type="button" class="art-close" aria-label="关闭大图" autofocus>×</button><div class="art-frame"></div><div id="cast-profile" class="cast-profile" hidden></div></dialog>
`;
 document.body.dataset.motion = work.motion || 'float';
 document.body.dataset.characterShape = work.characterShape || 'soft';
})();
