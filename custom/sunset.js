(() => {
  for (const image of document.querySelectorAll('img[data-src^="/avatar/"]')) {
    image.loading = "lazy";
    image.src = image.dataset.src;
    image.classList.replace("lazyload", "lazyloaded");
  }
  const home = location.pathname === "/" || location.pathname === "/index.html";
  if (home && document.getElementById("square-scene")) document.body.classList.add("square-reimu-home");
  const header = document.querySelector("#page-header.full_page") ||
    (home ? document.getElementById("square-scene") : null);
  if (!header) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  canvas.id="sunset-particles";
  canvas.setAttribute("aria-hidden","true");
  header.prepend(canvas);
  const context = canvas.getContext("2d");
  if (!context) return;

  const animationButton = document.createElement("button");
  animationButton.id = "sunset-motion";
  animationButton.type = "button";
  (header.id === "square-scene" ? document.body : header).append(animationButton);

  let motionEnabled = true;
  try { motionEnabled = localStorage.getItem("sunset-dust-motion") !== "off"; } catch {}
  let frame=0, last=0, particles=[], width=0, height=0, visible=true;

  function ensureParticles() {
    if(!context)return;
    const rect=header.getBoundingClientRect();
    const nextWidth=Math.round(rect.width),nextHeight=Math.round(rect.height);
    if (width!==nextWidth||height!==nextHeight){width=nextWidth;height=nextHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;context.setTransform(dpr,0,0,dpr,0,0);particles=[];}
    const count=Math.min(34, Math.max(14, Math.round(width / 42)));
    if(particles.length!==count) particles=Array.from({length:count},()=>({x:width*(.08+Math.random()*.84),y:height*(.32+Math.random()*.62),size:.65+Math.random()*1.3,speed:Math.random(),phase:Math.random()*Math.PI*2}));
  }
  function active() {return motionEnabled&&!reduce.matches&&visible&&!document.hidden&&particles.length&&context;}
  function draw(dt=0) {
    if(!context)return;context.clearRect(0,0,width,height);
    for(const p of particles){
      p.phase += dt * (.5 + p.speed * .6);
      p.x += dt * (4 + p.speed * 7 + Math.sin(p.phase) * 3);
      p.y -= dt * (1.5 + Math.cos(p.phase) * 2.8);
      if (p.x > width * .94) {
        p.x = width * .08;
        p.y = height * (.35 + Math.random() * .57);
      }
      const edge = Math.min(1, (p.x / width - .08) * 12, (.94 - p.x / width) * 12);
      const warmLight = Math.max(0, 1 - Math.abs(p.x / width - .44) * 1.35);
      const opacity = Math.max(0, edge) * warmLight * (.22 + .37 * (1 + Math.sin(p.phase)) / 2);
      context.beginPath();
      context.fillStyle = "rgba(255,222,165," + opacity + ")";
      context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      context.fill();
    }
  }
  function tick(now){
    frame=0;if(!active()){last=0;return;}
    const dt=last?Math.min((now-last)/1000,.05):.016;last=now;
    draw(dt);frame=requestAnimationFrame(tick);
  }
  function updateAnimation(){
    ensureParticles();const enabled = motionEnabled && !reduce.matches;
    animationButton.setAttribute("aria-pressed", String(enabled));
    animationButton.textContent = enabled ? "暂停浮尘" : "开启浮尘";
    animationButton.hidden = reduce.matches;
    if(active()&&!frame)frame=requestAnimationFrame(tick);
    if(!active()&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
    if(!motionEnabled||reduce.matches)context?.clearRect(0,0,width,height);
  }
  animationButton.addEventListener("click", () => {
    motionEnabled = !motionEnabled;
    try { localStorage.setItem("sunset-dust-motion", motionEnabled ? "on" : "off"); } catch {}
    updateAnimation();
  });
  window.addEventListener("resize", updateAnimation);
  document.addEventListener("visibilitychange", updateAnimation);
  reduce.addEventListener("change", updateAnimation);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      updateAnimation();
    }).observe(header);
  }
  updateAnimation();
})();
