(() => {
  const canvas = document.querySelector(".square-water");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!canvas || reducedMotion.matches) return;

  const preview = new URLSearchParams(location.search).get("water") === "1";
  const navigation = performance.getEntriesByType("navigation")[0];
  if (preview || navigation?.type === "reload") {
    play();
  } else if (document.readyState !== "complete") {
    const timer = setTimeout(() => {
      if (document.readyState !== "complete" && !performance.getEntriesByName("first-contentful-paint").length) play();
    }, 320);
    window.addEventListener("load", () => clearTimeout(timer), {once:true});
  }

  function play() {
    if (reducedMotion.matches || document.hidden) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.hidden = false;
    if (location.pathname === "/" || location.pathname === "/index.html") {
      document.documentElement.classList.add("square-panel-entry");
    }
    const {width, height} = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);

    const amplitude = Math.min(32, height * .048, width * .066);
    const bands = [
      {color: "#e4f5fc", offset: -.58, phase: .65, swell: .46},
      {color: "#c6e7f5", offset: -.21, phase: 2.9, swell: .7},
      {color: "#a8d9ee", offset: .18, phase: -.76, swell: .56},
      {color: "#85c2e6", offset: .52, phase: 1.85, swell: .82}
    ];
    const start = performance.now();
    const hold = 140;
    const fall = 1090;
    const steps = 64;

    function paint(position, elapsed) {
      const top = -amplitude * 2.5 + position * (height + amplitude * 5);
      context.clearRect(0, 0, width, height);
      for (const band of bands) {
        context.beginPath();
        for (let index = 0; index <= steps; index++) {
          const fraction = index / steps;
          const x = fraction * width;
          const crest = Math.cos(fraction * Math.PI * 2.05 + band.phase - elapsed * .00053);
          const y = top + amplitude * (band.offset + crest * band.swell);
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.lineTo(width, height);
        context.lineTo(0, height);
        context.closePath();
        context.fillStyle = band.color;
        context.fill();
      }
    }

    function draw(now) {
      const progress = Math.max(0, (now - start - hold) / fall);
      if (progress >= 1 || reducedMotion.matches || document.hidden) {
        canvas.hidden = true;
        if (reducedMotion.matches || document.hidden) {
          document.documentElement.classList.remove("square-panel-entry");
        }
        canvas.width = canvas.height = 0;
        return;
      }
      paint(progress * progress * (3 - 2 * progress), now - start);
      requestAnimationFrame(draw);
    }

    paint(0, 0);
    requestAnimationFrame(draw);
  }
})();