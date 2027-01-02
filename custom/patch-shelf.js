(async () => {
  const library = document.querySelector('.patch-library');
  if (!library || library.classList.contains('patch-shelves')) return;
async function loadSwitch(library) {
  const read = async name => {
    const res = await fetch('/custom/'+name+'.json'+(name.endsWith('/index')?'?v=2':''));
    if (!res.ok) throw Error(name);
    return res.json();
  };
  const [games, covers, reviews, articles, extra, palette] = await Promise.all([
    read('games'), read('ns-boxes/index'), read('impressions').catch(()=>({})), read('work-articles').catch(()=>({})), read('vn-jackets/index'),read('cabinet-colors').catch(()=>({}))
  ]);
  const status = {Playing:'游玩中',Finished:'已通关',Stalled:'搁置',Dropped:'弃坑',Wishlist:'关注'};
  function connectDuplicateNovels() {
    const names = entry => [...new Set([entry.title, entry.originalTitle, ...(entry.alternativeTitles || [])]
      .map(text => text?.normalize("NFKC").trim().toLocaleLowerCase().replace(/[\p{P}\p{Z}]/gu, "")).filter(Boolean))];
    const byName = new Map();
    const secondary = new Map();
    for (const entry of entries) {
      if (entry.kind !== "游戏" && entry.source !== "vndb") continue;
      const index = entry.source === "vndb" ? byName : secondary;
      for (const name of names(entry)) {
        const key = entry.source === "vndb" ? name : entry.source + ":" + name;
        if (!index.has(key)) index.set(key, []);
        index.get(key).push(entry);
      }
    }
    for (const entry of entries) {
      if (entry.source === "vndb" || entry.kind !== "游戏") continue;
      const matches = new Set(names(entry).filter(name => secondary.get(entry.source + ":" + name)?.length === 1)
        .flatMap(name => byName.get(name) || []));
      if (matches.size !== 1) continue;
      const novel = [...matches][0];
      entry.duplicateNovel = true;
      entry.kind = "视觉小说";
      entry.subgenres = novel.subgenres;
      (novel.aliases ||= []).push(entry);
    }
  }

  const bgm=await read('bangumi').catch(()=>({items:[]}));
  const entries=games.items.map(g=>({...g,source:'vndb'})).concat(
    bgm.items.filter(g=>Number(g.subjectType)===4).map(g=>({...g,source:'bangumi',kind:'游戏'}))
  );
  connectDuplicateNovels();
  const platforms=['NS','PC','PSV','PSP','3DS','手机'];
  const ns = entries.filter(g=>g.source==='vndb').flatMap(g=>{
    const tags=platforms.filter(t=>g.labels.some(l=>l.toUpperCase()===t));
    return (tags.length?tags:['未标记']).map((platform,i)=>({...g,platform,slotId:i?g.id+'-'+platform:g.id}));
  }).sort((a,b)=>(platforms.indexOf(a.platform)+8)%8-(platforms.indexOf(b.platform)+8)%8);
  if (!ns.length) { library.textContent='暂无标记 NS 的作品'; return; }
  function add(parent,tag,cls,text) {
    const el=document.createElement(tag);
    el.className=cls;
    el.textContent=text || '';
    parent.append(el);
    return el;
  }
  library.replaceChildren();
  const heading=add(library,'h2','patch-section-title','NS');
  heading.id='switch';
  for (const g of ns) {
    const project=add(library,'article','patch-project ns-detail');
    project.id=g.slotId;
    project.dataset.platform=g.platform;
    const release=g.imageRating===0 ? (g.platform==='NS'?covers[g.id]:extra[g.platform+':'+g.id]) : null;
    if(release?.side) project.dataset.side=release.side;
    if(release) {
      project.dataset.jacket=release.url;
      if(palette[release.url]) project.dataset.palette=palette[release.url].join('|');
    }
    const tag=g.labels.find(l=>status[l]);
    project.dataset.state=status[tag] || "收藏";
    project.dataset.names=[g.title,g.originalTitle,...(g.alternativeTitles||[])].join(" ");
    const score=g.vote==null?'':g.vote/10+' / 10';
    add(project,'div','patch-kind',[g.platform,status[tag],score].filter(Boolean).join(' · ')||'收藏');
    add(project,'h2','',g.title);
    add(project,'p','patch-alt-title',g.originalTitle===g.title?'':g.originalTitle);
    const review=reviews['vndb:'+g.id] || reviews[g.id];
    const text=review?.summary || g.shortReview || g.aliases?.find(a=>a.shortReview)?.shortReview || g.notes;
    add(project,'p','ns-notes',text || '感想待补');
    const links=articles['vndb:'+g.id] || [];
    for(const a of links) if(a.path) add(project,'a','patch-download',a.title).href=a.path;
    if(review?.url) add(project,'a','patch-download','阅读全文').href=review.url;
    add(project,'a','patch-official','VNDB ↗').href='https://vndb.org/'+g.id;
  }
}

  const isNS=library.classList.contains('ns-library');
  if(isNS) {
    try { await loadSwitch(library); }
    catch { library.textContent='暂时无法读取清单，请刷新重试。'; return; }
  }
  const jackets = {
    pcsg00919:['pcsg00919-box.jpg','100% 100%','center','640 / 809'],
    pcsg00653:['pcsg00653-hd.jpeg','100% 100%','center','0.78'],
    'hakuoki-3d':['hakuoki-3d-hd.jpeg','100% 100%','center','500 / 410'],
    'mashou-megane':['mashou-megane-box.jpeg','auto 100%','center','355 / 500'],
    'benihana-restoration':['benihana-box.jpeg','100% 100%','center','2 / 3'],
    kamiyon:['kamiyon-box.jpeg','100% 100%','center','356 / 500'],
    pcsg00815:['pcsg00815-box.png','198.6% auto','left top'],
    pcsg00654:['pcsg00654-hd.jpeg','100% 100%','center'],
    pcsg01180:['pcsg01180-box.png','196.6% auto','right top'],
    pcsg00487:['pcsg00487-box.jpeg','100% 100%','center'],
    'days-of-memories-2':['dom-box.jpeg','100% 100%','center']
  };
  const projects = new Map();
  const dialog = document.createElement('dialog');
  dialog.className = 'patch-drawer article-entry';
  dialog.setAttribute('aria-label','游戏盒详情');
  const close = document.createElement('button');
  close.textContent = '×';
  close.setAttribute('aria-label','放回架上');
  close.onclick = () => dialog.close();
  dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
  document.body.append(dialog);
  let active;
  dialog.onclose = () => {
    active?.classList.remove('taken');
    if(projects.has(location.hash.slice(1))) history.replaceState(null,'',location.pathname + location.search);
  };
  for (const heading of library.querySelectorAll('.patch-section-title')) {
    const shelf = document.createElement('div');
    shelf.className = 'patch-shelf';
    heading.after(shelf);
    while (shelf.nextElementSibling?.matches('.patch-project')) {
      const project = shelf.nextElementSibling;
      const title = project.querySelector('h2').textContent;
      const cover = project.querySelector('.patch-screenshot');
      const box = document.createElement('button');
      box.className = 'patch-box';
      box.type = 'button';
      box.setAttribute('aria-haspopup','dialog');
      const sleeve = document.createElement('span');
      sleeve.className = 'patch-box-sleeve';
      if (cover) sleeve.style.backgroundImage = 'url("' + cover.dataset.cover + '")';
      if(isNS) {
        sleeve.classList.add('ns-case');
        box.setAttribute('aria-label',title);
        if(project.dataset.jacket) sleeve.dataset.jacket=project.dataset.jacket;
        else sleeve.classList.add('ns-plain');
      }
      const jacket = jackets[project.id];
      if (jacket) {
        sleeve.classList.add('original-jacket');
        sleeve.style.backgroundImage = 'url("/custom/images/translations/' + jacket[0] + '")';
        sleeve.style.backgroundSize = jacket[1];
        sleeve.style.backgroundPosition = jacket[2];
        if (jacket[3]) sleeve.style.aspectRatio = jacket[3];
        if (['days-of-memories-2','hakuoki-3d'].includes(project.id)) sleeve.classList.add('ds-case');
        box.setAttribute('aria-label',title);
        box.title = title;
      }
      sleeve.dataset.platform = project.dataset.platform || heading.textContent;
      const label = document.createElement('span');
      label.textContent = title;
      sleeve.append(label);
      const rim = document.createElement('i');
      rim.className = 'case-rim';
      sleeve.append(rim);
      box.append(sleeve);
      const slot = document.createElement('div');
      slot.className = 'case-slot';
      const caption = document.createElement('div');
      caption.className = 'case-caption';
      const meta = document.createElement('small');
      meta.textContent = heading.textContent + '   /   ' + project.querySelector('.patch-kind').textContent;
      const main = document.createElement('strong');
      main.textContent = title;
      const sub = document.createElement('span');
      sub.textContent = project.querySelector('.patch-alt-title').textContent;
      caption.append(meta,main,sub);
      slot.dataset.index = String(projects.size+1).padStart(2,'0');
      box.append(caption);
      if(isNS) {
        box.dataset.work=project.id.split('-')[0]; box.dataset.state=project.dataset.state;
        box.dataset.platform=project.dataset.platform;
        box.dataset.covered=project.dataset.jacket?'yes':'no';
        box.dataset.scanned=project.dataset.side?'yes':'no';
        box.dataset.names=project.dataset.names;
        box.title=title;
        meta.textContent=project.querySelector('.patch-kind').textContent;
      }
      slot.append(box);
      shelf.append(slot);
      project.remove(); project.querySelectorAll("img[data-cover]").forEach(img => img.src = img.dataset.cover);
      const projectKey = project.id;
      box.onclick = () => {
        active?.classList.remove('taken');
        active = box;
        if(isNS) loadJacket(sleeve);
        const from = sleeve.getBoundingClientRect();
        const front = sleeve.cloneNode(true);
        if (isNS) {
          front.style.transform = "none";
          front.querySelectorAll(".case-rim, .book-edge").forEach(edge => edge.remove());
        }
        const art=front.querySelector('.cab-art');
        if(art) {
          const fit=()=>{front.style.aspectRatio=art.naturalWidth+'/'+art.naturalHeight};
          if(art.naturalWidth) fit(); else art.onload=fit;
        }
        front.setAttribute('aria-hidden','true');
        project.id = 'opened-' + projectKey;
        dialog.replaceChildren(close, front, project);
        project.querySelectorAll('img[data-cover]').forEach(img => {
          img.loading = 'eager';
          img.src = img.dataset.cover;
        });
        dialog.showModal();
        dialog.scrollTop = 0;
        box.classList.add('taken');

        const to = front.getBoundingClientRect();
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const start = 'translate('+(from.left-to.left)+'px,'+(from.top-to.top)+'px) scale('+from.width/to.width+','+from.height/to.height+')';
          front.animate([
            {transform:start},
            {transform:start+' translateY(-14px) scale(1.13) rotateY(-8deg)',offset:.32},
            {transform:'none'}
          ],{duration:540,easing:'cubic-bezier(.24,.62,.24,1)'});
          dialog.animate([{backgroundColor:'transparent',borderColor:'transparent'},{backgroundColor:'#142945',borderColor:'#a3d3ff55'}],{duration:240,delay:230,fill:'backwards'});
          project.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{delay:290,duration:300,fill:'backwards'});
        }
      };
      projects.set(project.id,box);
    }
  }
  library.classList.add('patch-shelves');
  const boxes = [...projects.values()];
  const count = boxes.length;
  if (!count) return;
  function loadJacket(face) {
    if(!face.dataset.jacket) return;
    const image=new Image();
    image.alt='';
    image.className='cab-art';
    image.onload=()=>{
      const ratio=image.naturalWidth/image.naturalHeight;
      face.style.setProperty('--print-ratio',ratio);
      if(ratio>2.5) face.classList.add('banner-print');
      if(ratio>.86 && face.dataset.platform!=='3DS') face.classList.add('wide-print');
    };
    image.src=face.dataset.jacket;
    face.append(image);
    delete face.dataset.jacket;
  }
  if(isNS) {
    const rack=library.querySelector('.patch-shelf');
    const search=document.querySelector('#ns-search');
    const state=document.querySelector('#ns-state');
    const summary=document.querySelector('#ns-count');
    for(const label of new Set(boxes.map(b=>b.dataset.state))) state.add(new Option(label,label));
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries) if(e.isIntersecting){
        loadJacket(e.target);
        observer.unobserve(e.target);
      }
    },{rootMargin:'350px'});
    for(const box of boxes) observer.observe(box.firstElementChild);
    const clean=text=>text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'');
    const platform=document.querySelector('#cab-platform');
    for(const tag of new Set(boxes.map(b=>b.dataset.platform))) platform.add(new Option(tag,tag));
    const panel=document.createElement('div');
    panel.className='rail-panel';
    panel.innerHTML='<button aria-label="上一盒">‹</button><button class="rail-title"></button><button aria-label="下一盒">›</button>';
    const title=panel.children[1];
    library.append(panel);
    let shown=[],index=-1,drag=null,block=false;
    let arc=new URLSearchParams(location.search).get('view')==='arc';
    const tabs=document.querySelectorAll('[data-layout]');
    const arrows=document.createElement('div');
    arrows.className='arc-controls';
    arrows.innerHTML='<button aria-label="上一盒">↑</button><span></span><button aria-label="下一盒">↓</button>';
    library.append(arrows);
    arrows.firstChild.onclick=()=>go(index-1);
    arrows.lastChild.onclick=()=>go(index+1);
    function drawArc(n){
      const size=shown.length;
      if(!size)return;
      const mod=x=>(x%size+size)%size;
      index=mod(n);
      shown.forEach((b,i)=>{
        const d=mod(i-index+Math.floor(size/2))-Math.floor(size/2);
        const row=b.parentElement;
        if(Math.abs(d)>2 && row.hidden)return;
        row.hidden=Math.abs(d)>2;
        row.inert=Math.abs(d)>1;
        row.style.setProperty('--offset',d);
        row.style.setProperty('--bend',d*d);
        row.style.setProperty('--side',Math.sign(d));
        row.style.opacity=!d?1:Math.abs(d)===1?.8:0;
        row.style.zIndex=!d?20:8+d;
        b.classList.toggle('picked',!d);
        b.tabIndex=d===0?0:-1;
        if(!row.hidden)loadJacket(b.firstElementChild);
      });
      arrows.querySelector('span').textContent=(index+1)+' / '+size;
    }
    // Position in cover units, independent of viewport size and refresh rate.
    let pos=0, target=0, velocity=0, frame=0, lastTime=0, settleTimer, wheelTime=-1000;
    const visible=new Set();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const clamp=n=>Math.max(0,Math.min(shown.length-1,n));
    function drawRail(){
      if(arc||!shown.length)return;
      const near=clamp(Math.round(pos));
      highlight(near);
      for(const i of visible)if(Math.abs(i-near)>6){
        shown[i].parentElement.hidden=true;
        visible.delete(i);
      }
      for(let i=Math.max(0,near-6);i<=Math.min(shown.length-1,near+6);i++){
        const box=shown[i], slot=box.parentElement;
        if(!visible.has(i)){
          visible.add(i);
          slot.hidden=false;
          loadJacket(box.firstElementChild);
          if(box.dataset.work==='v7803' && box.dataset.platform==='NS'){
            const img=box.querySelector('img.cab-art');
            if(img && !img.src.endsWith('amnesia-regular.jpg'))img.src='/custom/ns-boxes/amnesia-regular.jpg';
          }
        }
        const d=i-pos, a=Math.abs(d), side=Math.tanh(d*1.85);
        const focus=Math.exp(-2.25*d*d);
        const x=48*d+37*side;

        slot.style.transform=a===0?'none':'translate3d('+x+'%,0,0)';
        slot.style.zIndex=100-Math.round(12*a);
        slot.style.filter=a===0?'none':'brightness('+Math.max(.48,1-.09*(1-focus)-.10*a)+')';
        const depth=-Math.min(180,48*a);
        box.firstElementChild.style.transform='translateZ('+depth+'px) rotateX('+(-10+3*focus)+'deg) rotateY('+(20*focus-54*side)+'deg) scale('+(.91+.09*focus)+')';
      }
    }
    function stopGlide(){
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      frame=0;
    }
    function glide(now){
      const dt=Math.min(.05,Math.max(0,(now-lastTime)/1000));
      lastTime=now;
      // Analytic critically damped spring. Retarget without resetting velocity.
      const k=18, error=pos-target, c=velocity+k*error, decay=Math.exp(-k*dt);
      pos=target+(error+c*dt)*decay;
      velocity=(velocity-k*c*dt)*decay;
      if(Math.abs(pos-target)<.0006 && Math.abs(velocity)<.015){
        pos=target;velocity=0;frame=0;
      } else frame=requestAnimationFrame(glide);
      drawRail();
    }
    function aim(n,instant=false){
      target=clamp(n);
      if(instant||reduced.matches){
        stopGlide();pos=target;velocity=0;drawRail();
      } else if(!frame){
        lastTime=performance.now();
        frame=requestAnimationFrame(glide);
      }
    }
    function highlight(n){
      if(index===n || !shown[n])return;
      shown[index]?.classList.remove('current');
      index=n;
      const b=shown[n];
      b.classList.add('current');
      title.replaceChildren(b.querySelector('.case-caption').cloneNode(true));
      panel.firstChild.disabled=n===0;
      panel.lastChild.disabled=n===shown.length-1;
    }
    function go(n,instant=false){
      clearTimeout(settleTimer);
      if(arc)return drawArc(n);
      if(shown.length)aim(n,instant);
    }
    function arrange(){
      stopGlide();
      visible.clear();drag=null;
      const keep=shown[index];
      library.classList.toggle('rail-mode',!arc);
      for(const t of tabs)t.setAttribute('aria-pressed',String((t.dataset.layout==='arc')===arc));
      for(const b of boxes){
        b.classList.remove('current','picked');
        b.tabIndex=-1;
        const row=b.parentElement;
        row.removeAttribute('style');
        row.hidden=!arc;row.inert=false;
        b.firstElementChild.style.removeProperty("transform"); b.firstElementChild.style.removeProperty("filter");
      }
      index=-1;
      shown=boxes.filter(b=>(!platform.value || platform.value===b.dataset.platform) && (!state.value || b.dataset.state===state.value) && clean(b.dataset.names).includes(clean(search.value)));
      rack.replaceChildren(...shown.map(b=>b.parentElement));
      panel.hidden=arc||!shown.length;
      arrows.hidden=!arc||shown.length<2;
      rack.hidden=!shown.length;
      if(arc)rack.scrollLeft=0;
      summary.textContent=shown.length ? new Set(shown.map(b=>b.dataset.work)).size+' 部' : '没有匹配的作品';
      const start=shown.length>6&&!keep&&!arc?3:Math.max(0,shown.findIndex(b=>b.dataset.covered==='yes'));
      go(shown.includes(keep)?shown.indexOf(keep):start,true);
    }

    tabs.forEach(t=>t.onclick=()=>{
      arc=t.dataset.layout==='arc';
      const url=new URL(location.href);
      url.searchParams.set('view',t.dataset.layout);
      history.replaceState(null,'',url);
      arrange();
    });
    panel.firstChild.onclick=()=>go(index-1);
    panel.lastChild.onclick=()=>go(index+1);
    title.onclick=()=>shown[index]?.click();
    rack.onpointerdown=e=>{
      if(!shown.length||!e.isPrimary)return;
      stopGlide();
      block=false;
      if(arc){
        if(e.pointerType==='mouse'||e.target.closest('.patch-box-sleeve')||e.clientX<rack.getBoundingClientRect().left+rack.clientWidth*.5)drag={y:e.clientY};
        return;
      }
      if(e.isPrimary && e.button===0){
        velocity=0;
        drag={x:e.clientX,pos,time:e.timeStamp,width:shown[index].parentElement.offsetWidth};
      }
    };
    rack.onpointermove=e=>{
      if(!drag||!e.buttons)return;
      if(arc){
        const dy=drag.y-e.clientY;
        if(Math.abs(dy)>40){block=true;rack.setPointerCapture(e.pointerId);go(index+Math.sign(dy));drag.y=e.clientY}
        return;
      }
      const dx=e.clientX-drag.x;
      if(!block&&Math.abs(dx)<4)return;
      block=true;
      rack.setPointerCapture(e.pointerId);
      rack.classList.add('dragging');
      const raw=drag.pos-dx/(drag.width*.8);
      const next=clamp(raw)+.22*Math.tanh(raw-clamp(raw));
      const dt=Math.max(5,e.timeStamp-drag.time);
      velocity=.55*velocity+.45*(next-pos)*1000/dt;
      drag.time=e.timeStamp;
      pos=next;
      drawRail();
    };
    rack.onpointerup=rack.onpointercancel=rack.onlostpointercapture=e=>{
      if(drag&&!arc){
        if(!block||e.timeStamp-drag.time>85)velocity=0;
        velocity=Math.max(-18,Math.min(18,velocity));
        aim(Math.round(pos+velocity*.21));
      }
      drag=null;
      rack.classList.remove('dragging');
    };
    rack.addEventListener('click',e=>{
      if(block&&e.detail){e.stopPropagation();block=false;return}
      const b=e.target.closest('.patch-box');
      if(b && b!==shown[index]){e.stopPropagation();go(shown.indexOf(b))}
    },true);
    rack.addEventListener('wheel',e=>{
      if(e.ctrlKey||shown.length<2)return;
      const now=performance.now();
      if(arc){
        if(!e.deltaY||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||e.clientX>rack.getBoundingClientRect().right-rack.clientWidth*.14)return;
        e.preventDefault();
        if(now-wheelTime>240){go(index+Math.sign(e.deltaY));wheelTime=now}
        return;
      }
      const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
      if(!delta||delta<0&&target<=0||delta>0&&target>=shown.length-1)return;
      e.preventDefault();
      const ticks=e.deltaMode||Math.abs(delta)>=90||reduced.matches;
      aim(target+(ticks?Math.sign(delta):delta/115));
      clearTimeout(settleTimer);
      settleTimer=setTimeout(()=>aim(Math.round(target)),110);
    },{passive:false});
    library.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight',...(arc?['ArrowUp','ArrowDown']:[])].includes(e.key))return;
      e.preventDefault();
      go(index+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1));
    };
    boxes.forEach(b=>{b.tabIndex=-1;b.draggable=false});
    arrange();
    search.oninput=state.onchange=platform.onchange=arrange;

    function openNS(){
      const b=projects.get(location.hash.slice(1));
      if(!b) return;
      if(!b.isConnected){state.value='';platform.value='';search.value='';arrange()}
      go(shown.indexOf(b),true); b.click();
    }
    window.addEventListener('hashchange',openNS);
    openNS();
    return;
  }
  const controls = document.createElement('div');
  controls.className = 'arc-controls';
  controls.innerHTML = '<button type="button" aria-label="上一盒">↑</button><span aria-live="polite"></span><button type="button" aria-label="下一盒">↓</button>';
  library.append(controls);
  const wrap = n => (n % count + count) % count;
  let step = 0;
  const phone = matchMedia('(max-width:700px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let finger=null, raf=0, position=0;
  library.classList.add('patch-orbit');
  function paint(value){
    position=value;
    const nearest=Math.round(value);
    boxes.forEach((box,i)=>{
      const d=wrap(i-nearest+Math.floor(count/2))-Math.floor(count/2)+nearest-value;
      const a=Math.abs(d),row=box.parentElement;
      if(a>2.25){row.style.opacity=0;return}
      const face=box.firstElementChild;
      if(face.dataset.jacket){
        face.style.backgroundImage='url("'+face.dataset.jacket+'")';
        delete face.dataset.jacket;
      }
      const focus=Math.max(0,1-a);
      row.style.setProperty('--offset',d);
      row.style.setProperty('--focus',focus);
      row.style.setProperty('--side',Math.max(-1,Math.min(1,d)));
      row.style.opacity=Math.min(1,Math.max(0,1.8-a),.69+.31*focus);
      row.style.zIndex=Math.round(100-30*a);
    });
  }
  function settle(to,speed){
    const from=position, start=performance.now();
    const tick=now=>{
      const t=Math.min(.5,(now-start)/1000), delta=from-to;
      paint(to+(delta+(speed+18*delta)*t)*Math.exp(-18*t));
      if(t<.5&&!reduced.matches)raf=requestAnimationFrame(tick);
      else {raf=0;turn(to)}
    };
    raf=requestAnimationFrame(tick);
  }
  function turn(n) {
    cancelAnimationFrame(raf);raf=0;
    step = wrap(n);
    boxes.forEach((box,i)=>{
      const d = wrap(i-step+Math.floor(count/2))-Math.floor(count/2);
      const row = box.parentElement;
      row.style.setProperty('--offset',Math.max(-2.5,Math.min(2.5,d)));
      row.style.setProperty('--bend',Math.min(4,d*d));
      row.style.zIndex = d===0 ? 20 : 8+d;
      row.style.opacity = !d ? 1 : Math.abs(d)===1 ? .8 : 0;
      const face=box.firstElementChild;
      if(Math.abs(d)<=2 && face.dataset.jacket) {
        face.style.backgroundImage='url("'+face.dataset.jacket+'")';
        delete face.dataset.jacket;
      }
      row.style.setProperty('--side',Math.sign(d));
      row.inert = Math.abs(d)>1;
      box.tabIndex = d===0 ? 0 : -1;
      box.classList.toggle('picked',!d);
    });
    controls.querySelector('span').textContent = String(step+1).padStart(2,'0')+' / '+count;
    if(phone.matches)paint(step);
  }
  phone.addEventListener('change',()=>{finger=null;turn(step)});
  const select = turn;
  controls.firstElementChild.onclick = () => turn(step-1);
  controls.lastElementChild.onclick = () => turn(step+1);
  library.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    turn(step+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1));
    boxes[step].focus({preventScroll:true});
  });
  let last = 0, total = 0;
  library.addEventListener('wheel',e=>{
    if(e.ctrlKey || !e.deltaY || e.target.closest('.arc-controls')) return;
    const rect=library.getBoundingClientRect();
    if(rect.top>innerHeight*.56 || rect.bottom<innerHeight*.46 || e.clientX>rect.right-rect.width*.12) return;
    e.preventDefault();
    const now=performance.now();
    if(now-last<310) return;
    total+=e.deltaY*(e.deltaMode ? 20 : 1);
    if(Math.abs(total)>=32){turn(step+Math.sign(total));total=0;last=now}
  },{passive:false});
  let y, dragged=false;
  library.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary || e.target.closest('.arc-controls')) return;
    dragged=false;
    if(phone.matches){
      if(e.target.closest('.case-caption'))return;
      cancelAnimationFrame(raf);raf=0;
      finger={id:e.pointerId,start:e.clientY,last:e.clientY,time:e.timeStamp,
        from:position,speed:0,gap:boxes[step].parentElement.offsetHeight};
    }else y=e.clientY;
  });
  library.addEventListener('pointermove',e=>{
    if(finger?.id===e.pointerId){
      const f=finger,dy=f.start-e.clientY;
      if(!dragged&&Math.abs(dy)<6)return;
      if(!dragged){library.setPointerCapture(e.pointerId);dragged=true}
      const dt=Math.max(8,e.timeStamp-f.time);
      f.speed=.55*f.speed+.45*(f.last-e.clientY)*1000/(dt*f.gap);
      f.last=e.clientY;f.time=e.timeStamp;
      paint(f.from+dy/f.gap);
      return;
    }
    if(y==null || !e.buttons) return;
    if(Math.abs(e.clientY-y)>40){
      library.setPointerCapture(e.pointerId);
      turn(step+Math.sign(y-e.clientY));
      y=e.clientY;
      dragged=true;
    }
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture']) library.addEventListener(type,e=>{
    y=null;
    if(finger?.id!==e.pointerId || (type==='lostpointercapture' && e.target!==library))return;
    const f=finger;finger=null;
    const v=type==='pointerup'&&e.timeStamp-f.time<85?Math.max(-6,Math.min(6,f.speed)):0;
    if(dragged||position!==step)settle(Math.round(position+v*.14),v);
  });
  library.addEventListener('click',e=>{
    if(dragged && e.detail && !e.target.closest('.arc-controls')){e.stopPropagation();dragged=false}
  },true);
  boxes.forEach((b,i)=>b.addEventListener('click',e=>{
    if(step!==i){e.stopImmediatePropagation();turn(i)}
  },true));
  function platform() {
    const heading = [...library.querySelectorAll('.patch-section-title')].find(h=>h.id===location.hash.slice(1));
    if(heading) select(boxes.indexOf(heading.nextElementSibling.querySelector('button')));
  }
  turn(isNS ? Math.max(0,boxes.findIndex(b=>b.firstElementChild.dataset.jacket)) : 0);
  platform();
  window.addEventListener('hashchange',platform);
  function linked() {
    const box = projects.get(location.hash.slice(1));
    if(box) { select(boxes.indexOf(box)); window.scrollTo({top:0,behavior:'instant'}); box.click(); }
  }
  linked();
  window.addEventListener('hashchange',linked);
})();


