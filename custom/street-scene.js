(() => {
  const root = document.documentElement;
  const tokyoClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });
  function getScene() {
    const [hours, minutes] = tokyoClock.format(new Date()).split(":").map(Number);
    const time = hours * 60 + minutes;
    return time < 360 || time >= 1140 ? "night" : time >= 990 ? "sunset" : "day";
  }

  // Runs before styles are applied, so the first paint uses the current scene.
  root.dataset.streetScene = getScene();
  let pendingScene = "";
  function updateScene() {
    const scene = getScene();
    if (scene === root.dataset.streetScene) {
      pendingScene = "";
      return;
    }
    if (scene === pendingScene) return;
    pendingScene = scene;
    const image = new Image();
    image.onload = () => {
      if (scene === pendingScene) {
        root.dataset.streetScene = scene;
        pendingScene = "";
      }
    };
    image.onerror = () => {
      if (scene === pendingScene) pendingScene = "";
    };
    image.src = "/custom/images/tokyo-street-" + scene + ".webp";
  }
  setInterval(updateScene, 30_000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateScene();
  });
})();