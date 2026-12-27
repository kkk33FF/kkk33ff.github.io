(() => {
  document.addEventListener("click", event => {
    const link = event.target.closest(".photo-thumb a");
    const thumbnail = event.target.closest(".photo-thumb img") || link?.querySelector("img");
    if (!thumbnail || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const dialog = document.createElement("dialog");
    if (typeof dialog.showModal !== "function") return;
    event.preventDefault();
    event.stopPropagation();
    dialog.className = "square-photo-viewer";
    dialog.setAttribute("aria-label", "查看大图");

    const image = document.createElement("img");
    image.alt = thumbnail.alt;
    image.src = thumbnail.dataset.src || thumbnail.currentSrc || thumbnail.src;
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "关闭";
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", click => {
      if (click.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.append(image, close);
    document.body.append(dialog);
    dialog.showModal();
  }, true);
})();
