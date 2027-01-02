(() => {
const {work, characters:cast=[], gallery=[], editions:editionGroups=[], shops:jpShops=[]} = featureData;
const $=id=>document.getElementById(id);
const escapeHTML=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const photo=(url,alt='',local)=>`<img loading="lazy" referrerpolicy="no-referrer" src="${escapeHTML(url)}"${local?` data-local="${escapeHTML(local)}"`:''} alt="${escapeHTML(alt)}">`;
function restoreLocalImage(img){
  if(img instanceof HTMLImageElement && img.dataset.local && !img.dataset.fallback){
    img.dataset.fallback='1';
    img.src=img.dataset.local;
  }
}
document.addEventListener('error',event=>restoreLocalImage(event.target),true);
for(const image of document.querySelectorAll('img[data-local]')){
  if(image.complete && !image.naturalWidth)restoreLocalImage(image);
}
const castOrder=featureData.castOrder ?? cast.map((_,index)=>index);
const portrait=index=>{
 const profile=cast[index];
 return `<a class="character-card" href="#cast-${index}" aria-label="${escapeHTML(profile.name)}">
 <span class="portrait"><img class="portrait-art" loading="lazy" referrerpolicy="no-referrer" src="${escapeHTML(profile.portrait || profile.art)}" alt=""${profile.local?` data-local="${escapeHTML(profile.local)}"`:''}>
 ${profile.portraitSignature?`<img class="portrait-signature" loading="lazy" referrerpolicy="no-referrer" src="${escapeHTML(profile.portraitSignature)}" alt="" aria-hidden="true">`:''}</span>
 </a>`;
};
const still=(i,copy=false)=>{
 const item=gallery[i-1];
 return `<a class="cg-thumb" href="#cg-${i}"${copy?' tabindex="-1" aria-hidden="true"':''}${item.title?'':` aria-label="公開 CG ${i}"`}>
 ${photo(item.thumb || item.image,'',item.local)}
 <span class="cg-thumb-caption"><span class="cg-thumb-number">${String(i).padStart(2,'0')}</span>${item.title?`<span>${escapeHTML(item.title)}</span>`:''}</span>
 </a>`;
};
const external=(url,label)=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const rackOrder=[...castOrder,...castOrder,...castOrder];
const rail=$('faces');
if(rail)rail.innerHTML=rackOrder.map(portrait).join('');
const cards=rail?[...rail.children]:[];
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const particleLayer=document.querySelector('.glass-particles');
if(particleLayer&&work.motion!=='still'){
 let previousScroll=window.scrollY;
 let impulse=0,offset=0,frame=0,lastFrame=0;
 function driftWithScroll(now){
   const elapsed=Math.min(now-lastFrame,40);
   lastFrame=now;
   offset+=(impulse-offset)*(1-Math.exp(-elapsed/85));
   impulse*=Math.exp(-elapsed/270);
   if(Math.abs(impulse)<.15&&Math.abs(offset)<.15){
     frame=0;
     particleLayer.style.removeProperty('--scroll-drift');
     return;
   }
   particleLayer.style.setProperty('--scroll-drift',offset.toFixed(2)+'px');
   frame=requestAnimationFrame(driftWithScroll);
 }
 window.addEventListener('scroll',()=>{
   const delta=window.scrollY-previousScroll;
   previousScroll=window.scrollY;
   if(reduceMotion.matches||!delta)return;
   impulse=Math.max(-44,Math.min(44,impulse-delta*.36));
   if(!frame){
     lastFrame=performance.now();
     frame=requestAnimationFrame(driftWithScroll);
   }
 },{passive:true});
 reduceMotion.addEventListener('change',()=>{
   if(!reduceMotion.matches)return;
   cancelAnimationFrame(frame);
   frame=impulse=offset=0;
   particleLayer.style.removeProperty('--scroll-drift');
 });
}
const stills=$('stills');
const cgArchive=$('cg-archive');
const cgAll=$('cg-all');
const cgCount=gallery.length;
const cgNumbers=Array.from({length:cgCount},(_,i)=>i+1);
const cgThumbnails=cgNumbers.map(number=>still(number)).join('');
const cgEdge=Math.min(4,cgCount);
const cgCopies=numbers=>numbers.map(number=>still(number,true)).join('');
stills.innerHTML=cgCopies(cgNumbers.slice(-cgEdge))+cgThumbnails+cgCopies(cgNumbers.slice(0,cgEdge));
const cgCards=[...stills.children];
const cgOffset=card=>card.offsetLeft-cgCards[0].offsetLeft;
const cgStart=()=>cgOffset(cgCards[cgEdge]);
if(cgCount)stills.scrollTo({left:cgStart(),behavior:'instant'});
function setCgArchive(open){
 if(open&&!$('cg-archive-grid').childElementCount){
   $('cg-archive-grid').innerHTML=cgThumbnails;
 }
 cgArchive.inert=!open;
 cgArchive.classList.toggle('is-open',open);
 cgAll.setAttribute('aria-expanded',String(open));
}
$('cg-count').textContent=cgCount;
cgAll.onclick=()=>{
 const open=cgArchive.inert;
 setCgArchive(open);
 if(!open&&location.hash==='#gallery')history.replaceState(null,'',location.pathname+location.search);
};
setCgArchive(false);

let cgDrag;
let cgDragged=false;
let cgGlide=0;
let cgLastInteraction=-Infinity;
function recenterGallery(){
 if(cgCount<2||cgDrag||cgGlide)return;
 const start=cgStart();
 const end=cgOffset(cgCards[cgEdge+cgCount]);
 const cycle=end-start;
 if(!cycle)return;
 const left=stills.scrollLeft;
 if(left<start||left>=end){
   stills.scrollTo({left:left+(left<start?cycle:-cycle),behavior:'instant'});
 }
}
if('onscrollend' in stills){
 stills.addEventListener('scrollend',recenterGallery);
}else{
 let cgRest;
 stills.addEventListener('scroll',()=>{
   clearTimeout(cgRest);
   cgRest=setTimeout(recenterGallery,160);
 },{passive:true});
}
stills.addEventListener('dragstart',event=>event.preventDefault());
stills.addEventListener('pointerdown',event=>{
 cgDragged=false;
 if(event.pointerType!=='mouse'||event.button!==0)return;
 if(event.clientY>stills.getBoundingClientRect().top+stills.clientHeight)return;
 stills.scrollTo({left:stills.scrollLeft,behavior:'instant'});
 cgDrag={id:event.pointerId,x:event.clientX,left:stills.scrollLeft,lastX:event.clientX,lastTime:event.timeStamp,velocity:0};
});
window.addEventListener('pointermove',event=>{
 if(cgDrag?.id!==event.pointerId)return;
 const distance=event.clientX-cgDrag.x;
 if(!cgDragged&&Math.abs(distance)<7)return;
 if(!cgDragged){
   cgDragged=true;
   stills.classList.add('is-dragging');
   stills.setPointerCapture(event.pointerId);
 }
 const elapsed=event.timeStamp-cgDrag.lastTime;
 if(elapsed>0){
   const speed=(cgDrag.lastX-event.clientX)/elapsed;
   cgDrag.velocity=elapsed>100?0:cgDrag.velocity*.35+speed*.65;
   cgDrag.lastX=event.clientX;
   cgDrag.lastTime=event.timeStamp;
 }
 stills.scrollLeft=cgDrag.left-distance;
});
function stopCgDrag(event){
 if(cgDrag?.id!==event.pointerId)return;
 const {velocity,lastTime}=cgDrag;
 cgDrag=null;
 stills.classList.remove('is-dragging');
 if(!cgDragged||event.type!=='pointerup')return;
 const useMotion=!reduceMotion.matches;
 const coast=useMotion&&event.timeStamp-lastTime<110?Math.max(-260,Math.min(260,velocity*170)):0;
 const max=stills.scrollWidth-stills.clientWidth;
 const projected=stills.scrollLeft+coast;
 const stops=cgCards.map(card=>Math.min(max,cgOffset(card)));
 const target=stops.reduce((best,stop)=>Math.abs(stop-projected)<Math.abs(best-projected)?stop:best);
 stills.scrollTo({left:target,behavior:useMotion?'smooth':'instant'});
}
window.addEventListener('pointerup',stopCgDrag);
window.addEventListener('pointercancel',stopCgDrag);
stills.addEventListener('click',event=>{
 if(!cgDragged||event.detail===0)return;
 event.preventDefault();
 cgDragged=false;
});
function pauseGallery(){
 if(!cgGlide)return;
 cancelAnimationFrame(cgGlide);
 cgGlide=0;
}
for(const event of ['pointerenter','focusin']){
 stills.addEventListener(event,pauseGallery,{passive:true});
}
for(const event of ['pointerdown','wheel']){
 stills.addEventListener(event,()=>{
   cgLastInteraction=performance.now();
   pauseGallery();
 },{passive:true});
}
stills.addEventListener('scroll',()=>{
 if(!cgGlide)cgLastInteraction=performance.now();
},{passive:true});
document.addEventListener('visibilitychange',pauseGallery);
window.addEventListener('resize',pauseGallery);
reduceMotion.addEventListener('change',pauseGallery);
const cgHover=matchMedia('(hover: hover)');
function syncGalleryMotion(){
 if(cgCount<2||work.gallerySpeed===0)return;
 const bounds=stills.getBoundingClientRect();
 if(bounds.bottom<=0||bounds.top>=window.innerHeight||document.hidden||reduceMotion.matches
   ||stills.closest('main').inert||$('art-preview').open
   ||cgDrag||stills.matches(':focus-within')||(cgHover.matches&&stills.matches(':hover'))
   ||performance.now()-cgLastInteraction<1000){
   pauseGallery();
   return;
 }
 if(cgGlide)return;
 const start=cgStart();
 const end=cgOffset(cgCards[cgEdge+cgCount]);
 const cycle=end-start;
 if(!cycle)return;
 let position=stills.scrollLeft;
 let last=performance.now();
 function glide(now){
   position+=Math.min(48,now-last)*(work.gallerySpeed??27)/1000;
   if(position>=end)position-=cycle;
   if(position<start)position+=cycle;
   last=now;
   stills.scrollLeft=position;
   cgGlide=requestAnimationFrame(glide);
 }
 cgGlide=requestAnimationFrame(glide);
}
setInterval(syncGalleryMotion,150);
const rackLength=castOrder.length;
let drag=null, moved=false, centered=rackLength, railFrame=0, restTimer, navTarget=null;
let initialRackPosition=false;
function cardCenter(card){return card.offsetLeft+card.offsetWidth/2}
function syncRail(){
 const scale=cardCenter(cards[1])-cardCenter(cards[0])||1;
 const center=rail.scrollLeft+rail.clientWidth/2;
 centered=cards.reduce((best,card,i)=>Math.abs(cardCenter(card)-center)<Math.abs(cardCenter(cards[best])-center)?i:best,0);
 for(const card of cards){
   const offset=Math.max(-3,Math.min(3,(cardCenter(card)-center)/scale));
   card.style.setProperty('--rack-offset',offset);
   card.style.setProperty('--rack-distance',Math.abs(offset));
   card.style.zIndex=10-Math.round(Math.abs(offset));
 }
 cards.forEach((card,i)=>{
   card.classList.toggle('is-centered',i===centered);
   card.tabIndex=i===centered?0:-1;
 });
 $('cast-indicator').textContent=cast[rackOrder[centered]][0];
}
function scheduleRail(){
 if(railFrame)return;
 railFrame=requestAnimationFrame(()=>{railFrame=0;syncRail()});
}
function positionRack(){
 if(!rackLength||initialRackPosition||!rail.clientWidth)return;
 initialRackPosition=true;
 rail.scrollTo?.({left:cardCenter(cards[rackLength])-rail.clientWidth/2,behavior:'instant'});
 syncRail();
}
function recenterRack(){
 if(drag||!initialRackPosition)return;
 syncRail();
 const middle=rackLength+centered%rackLength;
 if(middle!==centered){
   const shift=cardCenter(cards[middle])-cardCenter(cards[centered]);
   rail.scrollTo?.({left:rail.scrollLeft+shift,behavior:'instant'});
   syncRail();
 }
 navTarget=null;
}
function goToCard(index){
 const card=cards[Math.max(0,Math.min(cards.length-1,index))];
 rail.scrollTo?.({left:cardCenter(card)-rail.clientWidth/2,behavior:reduceMotion.matches?'instant':'smooth'});
}
function stepRack(delta){
 positionRack();
 if(navTarget===null)recenterRack();
 const index=(navTarget??centered)+delta;
 if(index<0||index>=cards.length){
   recenterRack();
   navTarget=centered+delta;
 }else navTarget=index;
 goToCard(navTarget);
 clearTimeout(restTimer);
 restTimer=setTimeout(recenterRack,220);
}
if(rail&&rackLength){
$('cast-prev').onclick=()=>stepRack(-1);
$('cast-next').onclick=()=>stepRack(1);
$('cast-open').onclick=()=>renderCast(rackOrder[centered],$('cast-open'),cards[centered].querySelector('.portrait-art'));
rail.tabIndex=0;
rail.setAttribute('aria-label','人物轉盤，使用左右方向鍵選擇');
rail.addEventListener('scroll',()=>{
 scheduleRail();
 clearTimeout(restTimer);
 restTimer=setTimeout(recenterRack,155);
},{passive:true});
window.addEventListener('resize',()=>{positionRack();scheduleRail()});
rail.addEventListener('keydown',event=>{
 if(['ArrowLeft','ArrowRight'].includes(event.key)){
   event.preventDefault();
   rail.focus({preventScroll:true});
   stepRack(event.key==='ArrowLeft'?-1:1);
 }else if(event.key==='Enter'&&event.target===rail){
   event.preventDefault();
   $('cast-open').click();
 }
});
rail.addEventListener('pointerdown',event=>{
 if(event.pointerType!=='mouse'||event.button!==0)return;
 positionRack();
 recenterRack();
 drag={id:event.pointerId,start:event.clientX,scroll:rail.scrollLeft};
 moved=false;
});
rail.addEventListener('pointermove',event=>{
 if(!drag||drag.id!==event.pointerId)return;
 const dx=event.clientX-drag.start;
 if(Math.abs(dx)>5&&!moved){moved=true;rail.setPointerCapture(event.pointerId);rail.classList.add('dragging')}
 if(moved){
   const span=cardCenter(cards[rackLength])-cardCenter(cards[0]);
   let target=drag.scroll-dx;
   if(span>0){
     const base=cardCenter(cards[rackLength])-rail.clientWidth/2;
     const wrapped=base+((target-base)%span+span)%span;
     drag.scroll+=wrapped-target;
     target=wrapped;
   }
   rail.scrollLeft=target;
 }

});
for(const type of ['pointerup','pointercancel'])rail.addEventListener(type,()=>{
 if(drag&&moved){rail.classList.remove('dragging');syncRail();goToCard(centered);}
 drag=null;
});
rail.addEventListener('click',event=>{if(moved){event.stopImmediatePropagation();event.preventDefault();moved=false}},true);
rail.addEventListener('dragstart',event=>event.preventDefault());
positionRack();
requestAnimationFrame(positionRack);
}
const benefitImage=(url,alt)=>`<a class="benefit-image" data-art-preview href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="放大${escapeHTML(alt)}"><img loading="lazy" referrerpolicy="no-referrer" src="${escapeHTML(url)}" alt="${escapeHTML(alt)}"></a>`;
function editionOverview(group){
 return `<div class="edition-overview" lang="zh-Hant">
   <div class="edition-cover">${group.cover?benefitImage(group.cover,group.region+'官方包裝'):''}</div>
   <div class="edition-prices"><h3>${escapeHTML(group.region)}</h3><small>${escapeHTML(group.date)}</small>
     <dl>${group.prices.map(([name,price])=>`<div><dt>${escapeHTML(name)}</dt><dd>${escapeHTML(price)}</dd></div>`).join('')}</dl>
   </div>
 </div>`;
}
$('release-overview').innerHTML=editionGroups.map(editionOverview).join('');
if('IntersectionObserver' in window){
 const releaseObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(!entry.isIntersecting)continue;
     releaseObserver.unobserve(entry.target);
     if(reduceMotion.matches)continue;
     const frames=[{opacity:.12,transform:'translateY(16px)'},{opacity:1,transform:'none'}];
     entry.target.querySelector('.edition-cover').animate?.(frames,{duration:650,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
     entry.target.querySelector('.edition-prices').animate?.(frames,{duration:650,delay:85,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
   }
 },{threshold:.12});
 for(const edition of $('release-overview').children)releaseObserver.observe(edition);
}
function editions(){
 return editionGroups.map(group=>`<section class="edition-section">
 ${editionOverview(group)}
 ${group.items?.length?`<details class="shop-detail edition-benefits"><summary>展開${group.region}版本特典</summary><div class="shop-content">
 <div class="benefit-grid">${group.items.map(([name,desc,img])=>`<article>${img?benefitImage(img,name):''}<h4>${name}</h4><p>${desc}</p></article>`).join('')}</div>
 <p class="edition-note">${group.note}</p>${external(group.source,'官方公告')}

 </div></details>`:''}</section>`).join('')+
 (jpShops.length?`<nav class="release-links"><a href="#edition-shops">查看各店特典 →</a></nav>`:'');
}
function shopEditions(){
 const renderImage=(set,img,index)=>{
   const label=set.labels?.[index];
   const preview=benefitImage(new URL(img,featureData.shopBase).href,label||set.name);
   return label?`<figure class="shop-benefit-item">${preview}<figcaption>${escapeHTML(label)}</figcaption></figure>`:preview;
 };
 return `<div class="edition-heading"><h3>日版 · 店鋪特典</h3>${external(featureData.shopSource,'原始清單')}</div><p class="edition-note">共 ${jpShops.length} 家店鋪，官網未公佈個別套裝售價，請點擊店鋪連結確認。</p>${jpShops.map(shop=>`<details class="shop-detail"><summary><span>${escapeHTML(shop.name)}</span><small>${shop.sets.length} 組特典</small></summary><div class="shop-content">${shop.cover?`<div class="shop-overview-art">${benefitImage(new URL(shop.cover,featureData.shopBase).href,shop.name)}</div>`:''}${shop.sets.map(set=>`<section><h4>${escapeHTML(set.name)}</h4><div class="benefit-grid">${set.images.map((img,index)=>renderImage(set,img,index)).join('')}</div>${set.note?`<p class="edition-note">${escapeHTML(set.note)}</p>`:''}${set.detail?external(new URL(set.detail,featureData.shopBase).href,'內容與廣播劇詳情'):''}</section>`).join('')}<div class="shop-links">${shop.links.filter(l=>/^https:\/\//.test(l.url)).map(l=>external(l.url,l.label)).join('　')}</div></div></details>`).join('')}`;
}
let news=[];
const latest=$('latest');
const row=n=>`<a class="row" href="#news-${n.id}"><time>${n.date.replaceAll('-','.')}</time><em>${escapeHTML(n.source)}</em><span>${escapeHTML(n.title)}</span>›</a>`;
const readingLayer=$('reading-layer');
const readingView=$('reading-view');
const readingBackground=[document.querySelector('body>header'),$('showcase')];
const readingTitle=$('reading-title');
const readingArticle=$('reading-article');
let activeDetail;
let storyExit;
function hideDetail(){
 storyExit?.cancel();
 storyExit=null;
 if(!activeDetail)return;
 readingLayer.hidden=true;
 readingBackground.forEach(element=>{element.inert=false});
 readingArticle.replaceChildren();
 activeDetail=null;
}
function show(title,html){
 pauseGallery();
 storyExit?.cancel();
 storyExit=null;
 castRequest++;
 $('cast-open')?.removeAttribute('aria-busy');
 const alreadyOpen=Boolean(activeDetail);
 readingTitle.textContent=title;
 readingView.dataset.section=location.hash.slice(1).split('-')[0];
 readingLayer.dataset.section=readingView.dataset.section;
 readingArticle.innerHTML=`<div class="detail-content">${html}</div>`;
 readingLayer.hidden=false;
 readingBackground.forEach(element=>{element.inert=true});
 activeDetail=readingArticle;
 readingArticle.scrollTop=0;
 readingTitle.focus({preventScroll:true});
 if(alreadyOpen&&!reduceMotion.matches)readingArticle.animate?.(
   [{opacity:.65},{opacity:1}],{duration:190,easing:'ease-out'});
}
const characterAssets=new Map();
let selectedCast=-1;
let castRequest=0;
function prepareImage(url){
 if(!url)return Promise.resolve(null);
 const image=new Image();
 image.referrerPolicy='no-referrer';
 const loaded=new Promise(resolve=>{
   image.onload=()=>resolve(image.decode?.().then(()=>image,()=>image)??image);
   image.onerror=()=>resolve(null);
 });
 image.src=url;
 return loaded;
}
function loadCharacter(index){
 if(!characterAssets.has(index)){
   const profile=cast[index];
   const art=prepareImage(profile.art).then(image=>image||prepareImage(profile.local));
   const name=prepareImage(profile.signature);
   characterAssets.set(index,Promise.all([art,name]));
 }
 return characterAssets.get(index);
}
function warmCharacter(event){
 const link=event.target.closest('.character-card');
 if(link)loadCharacter(Number(link.hash.slice(6)));
}
rail?.addEventListener('pointerover',warmCharacter);
rail?.addEventListener('focusin',warmCharacter);
const warmRail=()=>castOrder.forEach(index=>loadCharacter(index));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();warmRail();}
 },{rootMargin:'240px'});
 if(rail&&cast.length)observer.observe(rail);
}
async function renderCast(index,trigger,originImage){
 const character=cast[index];
 if(!character)return;
 const panel=$('cast-profile');
 const request=++castRequest;
 if(artPreview.open)return;
 if(selectedCast===index&&panel.childElementCount){
   openCastPreview(trigger,originImage);
   return;
 }
 $('cast-open')?.setAttribute('aria-busy','true');
 const assets=loadCharacter(index);
 let timeout;
 const [art,nameImage]=await Promise.race([
   assets,new Promise(resolve=>{timeout=setTimeout(()=>resolve([]),2000)})
 ]);
 clearTimeout(timeout);
 if(request!==castRequest)return;
 $('cast-open')?.removeAttribute('aria-busy');
 if(artPreview.open)return;
 selectedCast=index;
 const {name,voice,role,description,tint,original,local}=character;
 panel.style.setProperty('--character-tint',tint);
 panel.dataset.character=String(index);
 panel.classList.remove('cast-arrival');
 panel.innerHTML=`<div class="cast-illustration">
   ${!art&&local?photo(local,name):''}
 </div>
 <div class="cast-description" lang="zh-Hant">
   <p class="cast-role">${escapeHTML(role)}</p>
   <div class="cast-heading${nameImage?' has-name-art':''}"><h3 class="cast-name-fallback">${escapeHTML(name)}</h3></div>
   <div class="cast-name-meta"><span lang="ja">${escapeHTML(original || name)}</span>${voice?`<span>CV ${escapeHTML(voice)}</span>`:''}</div>
   <p class="cast-bio">${escapeHTML(description)}</p>
 </div>`;
 if(art){
   const portrait=art.cloneNode();
   portrait.alt=name;
   panel.querySelector('.cast-illustration').append(portrait);
 }
 if(nameImage){
   const signature=nameImage.cloneNode();
   signature.className='cast-name-image';
   signature.alt='';
   panel.querySelector('.cast-heading').append(signature);
 }
 openCastPreview(trigger,originImage);
}
function sceneText(n){
 const item=gallery[n-1];
 if(!item.dialogue)return item.source?`<p class="cg-source">${external(item.source,'查看官网原图')}</p>`:'';
 const dialogue=Array.isArray(item.dialogue)?item.dialogue:item.dialogue.split(/\r?\n/).filter(Boolean).map(line=>{
   const divider=line.indexOf('|');
   if(divider<0)return ['narration',line];
   const speaker=line.slice(0,divider);
   const thought=speaker.endsWith('*');
   return [thought?'thought':'speech',line.slice(divider+1),thought?speaker.slice(0,-1):speaker];
 });
 const lines=dialogue.map(([type,text,speaker=featureData.defaultSpeaker||''])=>{
   if(type==='narration')return `<p class="scene-narration">${escapeHTML(text)}</p>`;
   const marks=type==='thought'?['（','）']:['「','」'];
   return `<div class="scene-line scene-${type}"><span>${escapeHTML(speaker)}</span><p>${marks[0]}${escapeHTML(text)}${marks[1]}</p></div>`;
 });
 return `${item.translated?`<p class="cg-translation-credit">日版公開場景 · 繁中翻譯</p>`:''}<div lang="zh-Hant" class="scene-script">${lines.join('')}</div>${item.translated&&item.source?`<p class="cg-source">${external(item.source,'日文原文')}</p>`:''}`;
}
function route(){
 const [section,...parts]=location.hash.slice(1).split('-');
 const id=parts.join('-');
 if(section==='poster')return show('主视觉',photo(work.hero,'主视觉'));
 if(section==='story'&&work.inlineStory){
   hideDetail();
   $('story')?.scrollIntoView();
   return;
 }
 if(section==='story'&&work.story){
   const {title,paragraphs,last,source}=work.story;
   const heading = title && title !== '物語';
   return show('物語',`<section class="story-overture" lang="zh-Hant" aria-labelledby="${heading?'overture-title':'reading-title'}">
 <div class="story-paper">${heading?`<h3 id="overture-title">${escapeHTML(title)}</h3>`:''}
 <div class="story-passage">${(paragraphs||[]).map(paragraph=>`<p>${escapeHTML(paragraph).replaceAll('\n','<br>')}</p>`).join('')}
 ${last?`<p class="story-last-line">${escapeHTML(last)}</p>`:''}</div>
 ${source?`<div class="story-source">${external(...source)}</div>`:''}
 </div></section>`);
 }
 if(section==='cast'&&cast.length){
   hideDetail();
   renderCast(Number(id||0));
   return;
 }
 if(section==='gallery'&&cgCount){
   hideDetail();
   setCgArchive(true);
   cgAll.focus({preventScroll:true});
   cgAll.scrollIntoView?.({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
   return;
 }
 if(section==='cg'&&/^[1-9]\d*$/.test(id)&&Number(id)<=cgCount){
   const n=Number(id);
   const item=gallery[n-1];
   return show('公開 CG　'+n+' / '+cgCount,`<article class="cg-scene" lang="zh-Hant">
    <button class="scene-art" type="button" data-art-preview aria-label="放大 CG ${n}">${photo(item.image,'公開 CG '+n,item.local)}<span>放大 ↗</span></button>
    ${item.title?`<header class="scene-heading"><h3>${escapeHTML(item.title)}</h3></header>`:''}
    ${sceneText(n)}
   </article><nav class="turn" aria-label="CG 導覽"><a href="#cg-${(n+cgCount-2)%cgCount+1}">← 上一張</a><a href="#gallery">全部 CG</a><a href="#cg-${n%cgCount+1}">下一張 →</a></nav>`);
 }
 if(section==='edition'&&id==='shops'&&jpShops.length)return show('店鋪特典',shopEditions());
 if(section==='edition'&&!id&&editionGroups.length)return show('版本與特典',editions());
 if(section==='news'&&work.news){
   const item=news.find(n=>n.id===id);
   if(!item)return show('宣传时间线',news.map(row).join('')||'暂无记录');
   const articleURL=/^\/posts\//.test(item.article||'')?new URL(item.article,document.querySelector('.feature-header .site-brand').href).href:'';
   return show('宣传记录',`<time>${item.date}　${escapeHTML(item.source)}</time><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p>${articleURL?`<p>${external(articleURL,item.source==='杂志'?'查看杂志文章':'查看完整宣传文章')}</p>`:''}${/^https:\/\//.test(item.url)?external(item.url,item.source==='杂志'?'杂志购买':'原始出处'):''}<p><a href="#news">全部记录 →</a></p>`);
 }
 hideDetail();
}
let previous;
const artPreview=$('art-preview');
const artFrame=artPreview.querySelector('.art-frame');
let previewTrigger;
let previewAnimation;
let previewClosing=false;
function closeArt(){
 if(!artPreview.open||previewClosing)return;
 previewClosing=true;
 const finish=()=>{
   artPreview.close();
   artFrame.replaceChildren();
   $('cast-profile').hidden=true;
   artPreview.classList.remove('art-leaving','cast-preview');
   previewClosing=false;
   previewTrigger?.focus({preventScroll:true});
   previewTrigger=null;
 };
 if(reduceMotion.matches||!artPreview.animate){finish();return;}
 previewAnimation?.cancel();
 artPreview.classList.add('art-leaving');
 const closing=artPreview.animate([
   {opacity:1,transform:'none'},
   {opacity:0,transform:artPreview.classList.contains('cast-preview')?'none':'translateY(9px) scale(.98)'}
 ],{duration:290,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'});
 closing.onfinish=()=>{finish();closing.cancel();};
}
function openCastPreview(trigger,source){
 artPreview.setAttribute('aria-label','人物介绍');
 artPreview.classList.add('cast-preview');
 $('cast-profile').hidden=false;
 animatePreview(trigger,source);
}
function openArt(trigger){
 if(artPreview.open)return;
 castRequest++;
 $('cast-open')?.removeAttribute('aria-busy');
 const source=trigger.querySelector('img');
 if(!source)return;
 artPreview.setAttribute('aria-label','大图预览');
 const image=source.cloneNode();
 if(source.closest('picture')&&source.currentSrc)image.src=source.currentSrc;
 image.loading='eager';
 artFrame.replaceChildren(image);
 animatePreview(trigger,source);
}
function animatePreview(trigger,source){
 previewTrigger=trigger;
 const from=(source||trigger)?.getBoundingClientRect();
 artPreview.showModal();
 const to=artPreview.getBoundingClientRect();
 if(reduceMotion.matches||!artPreview.animate)return;
 const isCast=artPreview.classList.contains('cast-preview');
 const travel=isCast ? 0 : .28;
 const dx=from?(from.left+from.width/2-to.left-to.width/2)*travel:0;
 const dy=from?(from.top+from.height/2-to.top-to.height/2)*travel:0;
 previewAnimation=artPreview.animate([
   {opacity:0,transform:isCast?'none':`translate(${dx}px,${dy+10}px) scale(.93)`},
   {opacity:1,transform:'none'}
 ],{duration:isCast ? 420 : 570,easing:'cubic-bezier(.22,.67,.23,1)'});
}
artPreview.querySelector('.art-close').addEventListener('click',closeArt);
artPreview.addEventListener('cancel',event=>{event.preventDefault();closeArt()});
artPreview.addEventListener('click',event=>{
 if(event.target===artPreview){
   closeArt();
   return;
 }
 if(!artPreview.classList.contains('cast-preview'))return;
 if(event.target.closest('.cast-description, .art-close'))return;
 closeArt();
});
document.addEventListener('click',event=>{
 const artwork=event.target.closest('[data-art-preview]');
 if(artwork&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
   event.preventDefault();
   openArt(artwork);
   return;
 }
 const link=event.target.closest('a[href^="#"]');
 if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(!readingView.contains(link)&&!link.hash.startsWith('#cast-'))previous=link;
 if(link.classList.contains('character-card')){
   const index=cards.indexOf(link);
   goToCard(index);
   renderCast(rackOrder[index],link,link.querySelector('.portrait-art'));
   return;
 }
 history.pushState(null,'',link.hash);
 route();
});
function closeReading(){
 if(storyExit)return;
 history.replaceState(null,'',location.pathname+location.search);
 const finish=()=>{
   hideDetail();
   previous?.focus({preventScroll:true});
   previous=null;
 };
 if(readingLayer.dataset.section==='story'&&!reduceMotion.matches&&readingLayer.animate){
   storyExit=readingLayer.animate([{opacity:1},{opacity:0}],{duration:320,easing:'ease-in',fill:'forwards'});
   storyExit.onfinish=finish;
 }else finish();
}
readingArticle.addEventListener('click',event=>{
 if(readingLayer.dataset.section==='story'&&event.target.closest('.story-overture')&&!event.target.closest('.story-paper'))closeReading();
});
readingLayer.querySelectorAll('[data-close-reading]').forEach(button=>button.addEventListener('click',closeReading));
readingLayer.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||artPreview.open)return;
 const stops=[...readingView.querySelectorAll('a[href],button:not([disabled]),summary')].filter(el=>el.getClientRects().length);
 if(!stops.length)return;
 const first=stops[0],last=stops.at(-1);
 if(event.shiftKey&&(document.activeElement===first||document.activeElement===readingTitle)){
   event.preventDefault();last.focus();
 }else if(!event.shiftKey&&document.activeElement===last){
   event.preventDefault();first.focus();
 }
});
window.onpopstate=route;
document.addEventListener('keydown',event=>{
 if(!artPreview.open&&activeDetail&&event.key==='Escape'){event.preventDefault();closeReading();return;}
 if(artPreview.open||event.target.matches('button,input,textarea,select')||!location.hash.startsWith('#cg-')||!['ArrowLeft','ArrowRight'].includes(event.key))return;
 event.preventDefault();
 activeDetail?.querySelector(event.key==='ArrowLeft'?'.turn a:first-child':'.turn a:last-child')?.click();
});
async function refresh(){
 const result=await fetch('news.json',{cache:'no-store'});
 if(!result.ok)throw new Error('Could not load news');
 news=await result.json();
 latest.hidden=!news.length;
 if(news.length){
   const n=news[0];
   latest.innerHTML=`<b>最新</b><span class="latest-title">${escapeHTML(n.title)}</span><time datetime="${n.date}">${n.date.replaceAll('-','.')}</time><span class="latest-action">全部更新 <span aria-hidden="true">→</span></span>`;
 }
}
route();
if(work.news){
  const refreshNews=()=>refresh().then(()=>{if(location.hash.startsWith('#news'))route()}).catch(()=>{});
  refreshNews();
  window.addEventListener('focus',refreshNews);
}
})();
