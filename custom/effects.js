(() => {
  const header=document.getElementById("page-header");
  if(!header) return;
  const canvas=document.createElement("canvas");
  canvas.id="bun-lava";
  canvas.setAttribute("aria-hidden","true");
  header.prepend(canvas);
  const context=canvas.getContext("2d",{alpha:true});
  if(!context) return;
  const motion=document.createElement("button");
  motion.id="bun-motion";
  motion.type="button";
  document.body.append(motion);
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let enabled=!reduce.matches;
  try { const saved=localStorage.getItem("bun-motion"); if(saved!==null) enabled=saved==="on"; } catch {}
  let image,animation=0,last=0,time=0,visible=true;
  const blobs=[
    [.14,.19,.22,.80,.4], [.19,.77,.15,1.1,2.4], [.06,.55,.09,1.2,3.7],
    [.32,.03,.12,.65,5.4], [.85,.22,.21,.9,2.0], [.82,.78,.14,1.15,4.7],
    [.94,.52,.104,1.3,.1], [.69,.04,.13,.7,1.0], [.46,.91,.12,.68,3.8]
  ];
  function resize(){
    const rect=header.getBoundingClientRect();
    const width=Math.min(540,Math.max(240,Math.round(rect.width/2.7)));
    const height=Math.max(100,Math.round(width*rect.height/Math.max(1,rect.width)));
    if(!image || canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height;image=context.createImageData(width,height);}
  }
  function draw(){
    const width=canvas.width,height=canvas.height,aspect=width/height,pixels=image.data;
    const particles=blobs.map(([x,y,r,speed,phase],i)=>{
      const angle=time*.18*speed+phase;
      const radius=r*(1+Math.sin(angle*.63+i)*.16);
      return {x:(x+Math.sin(angle*.87+i)*.057)*aspect,y:y+Math.sin(angle)*.31,r2:radius*radius};
    });
    for(let y=0;y<height;y++){
      const fy=y/height;
      for(let x=0;x<width;x++){
        const fx=x/height;
        let field=0,dx=0,dy=0;
        for(const blob of particles){
          const vx=fx-blob.x,vy=fy-blob.y,d=vx*vx+vy*vy+.0025,w=blob.r2/d;
          field+=w;dx-=2*w*vx/d;dy-=2*w*vy/d;
        }
        const alpha=Math.max(0,Math.min(1,(field-.96)*9.5)),index=(y*width+x)*4;
        if(alpha<=0){pixels[index+3]=0;continue;}
        const rim=Math.max(0,1-Math.abs(field-1.13)*3.2);
        const light=Math.max(0,(dx*.43+dy*.90)/(Math.hypot(dx,dy)||1));
        const color=.5+.5*Math.sin(fx*2.1+fy*1.2+time*.055);
        const highlights=rim*(.20+light*.63)+Math.min(.18,Math.max(0,(field-1)*.1));
        pixels[index]=Math.min(255,100+color*78+highlights*100);
        pixels[index+1]=Math.min(255,65+color*22+highlights*90);
        pixels[index+2]=Math.min(255,150+color*34+highlights*65);
        pixels[index+3]=alpha*(175+rim*64);
      }
    }
    context.putImageData(image,0,0);
  }
  function active(){return enabled&&!reduce.matches&&visible&&!document.hidden;}
  function tick(now){
    animation=0;
    if(!active()){last=0;return;}
    if(!last||now-last>=34){time+=last?Math.min((now-last)/1000,.1):.035;last=now;draw();}
    animation=requestAnimationFrame(tick);
  }
  function refresh(){
    document.documentElement.dataset.bunMotion=enabled?"on":"off";
    motion.textContent=enabled?"✦ 动效开启":"✧ 动效关闭";
    motion.setAttribute("aria-pressed",String(enabled));
    resize();draw();
    if(active()&&!animation)animation=requestAnimationFrame(tick);
    else if(!active()&&animation){cancelAnimationFrame(animation);animation=0;last=0;}
  }
  motion.addEventListener("click",()=>{enabled=!enabled;try{localStorage.setItem("bun-motion",enabled?"on":"off");}catch{}refresh();});
  window.addEventListener("resize",refresh);
  document.addEventListener("visibilitychange",refresh);
  reduce.addEventListener("change",refresh);
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh();}).observe(header);
  refresh();
})();
