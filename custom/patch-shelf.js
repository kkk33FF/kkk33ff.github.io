(async () => {
  const library = document.querySelector('.patch-library');
  if (!library || library.classList.contains('patch-shelves')) return;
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
      sleeve.dataset.platform = heading.textContent;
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
      slot.append(box);
      shelf.append(slot);
      project.remove(); project.querySelectorAll("img[data-cover]").forEach(img => img.src = img.dataset.cover);
      const projectKey = project.id;
      box.onclick = () => {
        active?.classList.remove('taken');
        active = box;
        const from = sleeve.getBoundingClientRect();
        const front = sleeve.cloneNode(true);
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
  turn(0);
  platform();
  window.addEventListener('hashchange',platform);
  function linked() {
    const box = projects.get(location.hash.slice(1));
    if(box) { select(boxes.indexOf(box)); window.scrollTo({top:0,behavior:'instant'}); box.click(); }
  }
  linked();
  window.addEventListener('hashchange',linked);
})();

