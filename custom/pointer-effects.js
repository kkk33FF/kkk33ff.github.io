(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const halo = document.createElement("div");
  halo.className = "square-cursor-halo";
  halo.hidden = true;
  halo.setAttribute("aria-hidden", "true");
  document.body.append(halo);

  function hideHalo() { halo.hidden = true; }
  document.addEventListener("pointermove", event => {
    if (motion.matches || !mouse.matches || event.pointerType !== "mouse") return;
    halo.hidden = false;
    halo.style.left = event.clientX + "px";
    halo.style.top = event.clientY + "px";
    halo.classList.toggle("is-link", Boolean(event.target.closest("a,button,summary")));
  }, {passive:true});
  document.documentElement.addEventListener("pointerleave", hideHalo);
  window.addEventListener("blur", hideHalo);
  motion.addEventListener("change", hideHalo);
  mouse.addEventListener("change", hideHalo);

  document.addEventListener("pointerdown", event => {
    if (motion.matches || event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target.closest("input,textarea,select,[contenteditable]")) return;
    const splash = document.createElement("div");
    splash.className = "square-click-splash";
    splash.setAttribute("aria-hidden", "true");
    splash.style.left = event.clientX + "px";
    splash.style.top = event.clientY + "px";
    for (let i = 0; i < 7; i++) {
      const drop = document.createElement("i");
      const angle = i * Math.PI * 2 / 7 + Math.random() * .3;
      const distance = 17 + Math.random() * 13;
      drop.style.setProperty("--drop-x", Math.cos(angle) * distance + "px");
      drop.style.setProperty("--drop-y", Math.sin(angle) * distance + "px");
      splash.append(drop);
    }
    document.body.append(splash);
    setTimeout(() => splash.remove(), 650);
  }, {passive:true});
})();