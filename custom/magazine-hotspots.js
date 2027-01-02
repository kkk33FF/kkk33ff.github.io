(() => {
  let dialog;
  let trigger;
  let drag;
  let zoomDialog;
  const readerStates = new WeakMap();

  function decorateSpot(button) {
    const label = button.getAttribute("aria-label");
    if (!label || button.querySelector(".magazine-spot-label")) return;
    const caption = document.createElement("span");
    caption.className = "magazine-spot-label";
    caption.textContent = label;
    caption.setAttribute("aria-hidden", "true");
    button.append(caption);
    const place = () => {
      caption.classList.remove("is-left");
      caption.style.removeProperty("max-width");
      const rect = button.getBoundingClientRect();
      const bounds = button.closest(".magazine-page").getBoundingClientRect();
      const right = Math.min(bounds.right, document.documentElement.clientWidth) - (rect.left + rect.width / 2 + 12) - 5;
      const left = rect.left + rect.width / 2 - 12 - Math.max(0, bounds.left) - 5;
      const useLeft = right < caption.offsetWidth && left > right;
      if (useLeft) caption.classList.add("is-left");
      caption.style.maxWidth = `${Math.max(40, Math.min(280, useLeft ? left : right))}px`;
    };
    button.addEventListener("pointerenter", place);
    button.addEventListener("focus", place);
  }

  document.querySelectorAll(".magazine-spot").forEach(decorateSpot);

  // Magazine images need their own viewer, because a normal image lightbox cannot carry hotspots.
  window.addEventListener("click", event => {
    const image = event.target.closest(".magazine-page img");
    if (!image || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (image.closest(".magazine-zoom") || dialog?.open) return;
    const sourcePage = image.closest(".magazine-page");
    const reader = sourcePage.closest(".magazine-reader");
    const state = reader && readerStates.get(reader);
    const pages = state?.pages || [sourcePage];
    const labels = state?.labels || ["原页"];
    let index = pages.indexOf(sourcePage);
    const initialIndex = index;

    zoomDialog = document.createElement("dialog");
    zoomDialog.className = "magazine-zoom";
    zoomDialog.setAttribute("aria-label", "放大杂志原页");
    zoomDialog.innerHTML = '<div class="magazine-zoom-bar"><div class="magazine-zoom-pages"><button type="button" data-page-step="-1" aria-label="上一页">‹</button><select aria-label="选择杂志页码"></select><span class="magazine-zoom-count" aria-live="polite"></span><button type="button" data-page-step="1" aria-label="下一页">›</button></div><div class="magazine-zoom-tools"><button type="button" data-zoom="-1" aria-label="缩小">−</button><output aria-live="polite">100%</output><button type="button" data-zoom="1" aria-label="放大">+</button><button type="button" data-zoom="fit">适应宽度</button><button type="button" data-zoom="close" aria-label="关闭大图">×</button></div></div><div class="magazine-zoom-scroll"></div><button class="magazine-zoom-edge magazine-zoom-prev" type="button" data-page-step="-1" aria-label="上一页">‹</button><button class="magazine-zoom-edge magazine-zoom-next" type="button" data-page-step="1" aria-label="下一页">›</button>';
    let scale = 1;
    let page;
    const bar = zoomDialog.querySelector(".magazine-zoom-bar");
    const scrollArea = zoomDialog.querySelector(".magazine-zoom-scroll");
    const pageSelect = bar.querySelector("select");
    labels.forEach((label, i) => pageSelect.add(new Option(label, String(i))));

    function showPage(nextIndex) {
      if (nextIndex < 0 || nextIndex >= pages.length) return;
      index = nextIndex;
      const source = pages[index];
      const original = source.querySelector("img");
      page = source.cloneNode(true);
      page.hidden = false;
      page.removeAttribute("style");
      page.style.width = `${scale * 100}%`;
      const enlargedImage = page.querySelector("img");
      enlargedImage.src = original.dataset.src || original.currentSrc || original.src;
      enlargedImage.loading = "eager";
      page.querySelectorAll(".magazine-spot-label").forEach(label => label.remove());
      page.querySelectorAll(".magazine-spot").forEach(decorateSpot);
      scrollArea.replaceChildren(page);
      scrollArea.scrollTo(0, 0);
      pageSelect.value = String(index);
      pageSelect.disabled = pages.length < 2;
      bar.querySelector(".magazine-zoom-count").textContent = `${index + 1} / ${pages.length}`;
      zoomDialog.querySelectorAll("[data-page-step]").forEach(button => {
        const target = index + Number(button.dataset.pageStep);
        button.disabled = target < 0 || target >= pages.length;
        button.hidden = pages.length < 2;
      });
      state?.turn(index);
    }

    zoomDialog.addEventListener("click", click => {
      const step = click.target.closest("[data-page-step]");
      if (step) { showPage(index + Number(step.dataset.pageStep)); return; }
      const button = click.target.closest("[data-zoom]");
      if (!button) return;
      const action = button.dataset.zoom;
      if (action === "close") { zoomDialog.close(); return; }
      scale = action === "fit" ? 1 : Math.max(.6, Math.min(2.5, scale + .25 * Number(action)));
      page.style.width = `${scale * 100}%`;
      bar.querySelector("output").textContent = `${Math.round(scale * 100)}%`;
    });
    pageSelect.addEventListener("change", () => showPage(Number(pageSelect.value)));
    zoomDialog.addEventListener("keydown", event => {
      if (dialog?.open || event.target.matches("select,input,textarea") || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      showPage(index + (event.key === "ArrowRight" ? 1 : -1));
    });
    zoomDialog.addEventListener("close", () => {
      zoomDialog.remove(); zoomDialog = null;
      if (reader && index !== initialIndex) {
        reader.focus({preventScroll:true});
        reader.scrollIntoView({block:"start",behavior:"instant"});
      }
    }, {once:true});
    document.body.append(zoomDialog);
    zoomDialog.showModal();
    showPage(index);
  }, true);

  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setupReader(article) {
    const pages = Array.from(article.querySelectorAll(".magazine-page"));
    if (pages.length < 2 || article.querySelector(".magazine-reader")) return;

    const reader = document.createElement("section");
    reader.className = "magazine-reader";
    reader.setAttribute("aria-label", "杂志翻页阅读");
    reader.tabIndex = 0;
    const stage = document.createElement("div");
    stage.className = "magazine-reader-stage";
    pages[0].before(reader);
    const labels = pages.map((page, index) => {
      const image = page.querySelector("img");
      const number = (image?.dataset.src || image?.getAttribute("src") || "").match(/\/p(\d+)\.[a-z]+(?:\?|$)/i)?.[1] || image?.alt?.match(/第\s*(\d+)\s*頁/)?.[1];
      return page.dataset.pageLabel || (number ? `p.${number.padStart(3,"0")}` : `第 ${index + 1} 页`);
    });
    let selected = 0;
    let swipe = null;
    const bars = [];

    function createControls(position) {
      const nav = document.createElement("nav");
      nav.className = `magazine-reader-nav magazine-reader-nav-${position}`;
      nav.setAttribute("aria-label", "杂志翻页");
      nav.innerHTML = '<button type="button" data-step="-1" aria-label="上一页">‹ <span>上一页</span></button><div class="magazine-reader-count"><span aria-live="polite"></span><select aria-label="跳转页码"></select></div><button type="button" data-step="1" aria-label="下一页"><span>下一页</span> ›</button>';
      const select = nav.querySelector("select");
      labels.forEach((label, index) => select.add(new Option(label, String(index))));
      nav.addEventListener("click", event => {
        const button = event.target.closest("[data-step]");
        if (button) turn(selected + Number(button.dataset.step), position === "bottom");
      });
      select.addEventListener("change", () => turn(Number(select.value), position === "bottom"));
      bars.push(nav);
      return nav;
    }

    reader.append(createControls("top"), stage, createControls("bottom"));
    pages.forEach(page => {
      const image = page.querySelector("img");
      if (image) {
        image.loading = "eager";
        if (image.dataset.src) image.src = image.dataset.src;
      }
      stage.append(page);
    });

    function turn(index, scroll = false) {
      if (index < 0 || index >= pages.length) return;
      const direction = index >= selected ? 1 : -1;
      const changed = selected !== index;
      selected = index;
      pages.forEach((page, i) => { page.hidden = i !== selected; });
      bars.forEach(bar => {
        bar.querySelector('[data-step="-1"]').disabled = selected === 0;
        bar.querySelector('[data-step="1"]').disabled = selected === pages.length - 1;
        bar.querySelector("select").value = String(selected);
        bar.querySelector("[aria-live]").textContent = `${selected + 1} / ${pages.length}`;
      });
      if (changed && !reduceMotion()) {
        pages[index].getAnimations().forEach(animation => animation.cancel());
        pages[index].animate([{opacity:.25,transform:`translateX(${direction * 12}px)`},{opacity:1,transform:"translateX(0)"}],{duration:240,easing:"ease-out"});
      }
      if (scroll) reader.scrollIntoView({block:"start",behavior:reduceMotion()?"instant":"smooth"});
    }

    reader.addEventListener("keydown", event => {
      if (event.target.matches("select,input,textarea") || dialog?.open) return;
      if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      turn(selected + (event.key === "ArrowRight" ? 1 : -1));
    });
    stage.addEventListener("pointerdown", event => {
      if (event.pointerType !== "touch" || event.target.closest("button")) return;
      swipe = {id:event.pointerId,x:event.clientX,y:event.clientY};
    });
    stage.addEventListener("pointerup", event => {
      if (swipe?.id !== event.pointerId) return;
      const x = event.clientX - swipe.x, y = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(x) > 65 && Math.abs(x) > Math.abs(y)*1.5) turn(selected + (x < 0 ? 1 : -1));
    });
    stage.addEventListener("pointercancel", () => { swipe = null; });
    turn(0);
    readerStates.set(reader, {pages, labels, turn});
  }

  document.querySelectorAll(".article-entry").forEach(setupReader);

  function enableDrag(bar) {
    const finish = event => {
      if (drag?.id === event.pointerId) drag = null;
    };

    bar.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0 || event.pointerType === "touch" || event.target.closest("button")) return;
      const rect = dialog.getBoundingClientRect();
      drag = { id: event.pointerId, x: event.clientX - rect.left, y: event.clientY - rect.top };
      Object.assign(dialog.style, { margin: "0", inset: "auto", left: `${rect.left}px`, top: `${rect.top}px` });
      event.preventDefault();
    });

    window.addEventListener("pointermove", event => {
      if (drag?.id !== event.pointerId) return;
      if ((event.buttons & 1) === 0) {
        finish(event);
        return;
      }
      const rect = dialog.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const clamp = (value, max) => Math.max(8, Math.min(value, max - 8));
      dialog.style.left = `${clamp(event.clientX - drag.x, clientWidth - rect.width)}px`;
      dialog.style.top = `${clamp(event.clientY - drag.y, clientHeight - rect.height)}px`;
    });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("blur", () => { drag = null; });
    window.addEventListener("resize", () => {
      drag = null;
      dialog.removeAttribute("style");
    });
  }

  document.addEventListener("click", event => {
    const button = event.target.closest(".magazine-spot");
    if (!button) return;
    const translation = document.getElementById(button.dataset.translation);
    if (!translation) return;

    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "magazine-translation";
      dialog.setAttribute("aria-labelledby", "magazine-translation-title");
      dialog.innerHTML = '<div class="magazine-translation-bar"><h2 id="magazine-translation-title"></h2><button type="button" aria-label="關閉翻譯">×</button></div><div class="magazine-translation-body" lang="zh-Hant" tabindex="0"></div>';
      dialog.querySelector("button").addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", click => {
        if (click.target !== dialog) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        if (click.clientX < left || click.clientX > right || click.clientY < top || click.clientY > bottom) dialog.close();
      });
      dialog.addEventListener("close", () => trigger?.focus());
      enableDrag(dialog.querySelector(".magazine-translation-bar"));
      document.body.append(dialog);
    }

    trigger = button;
    dialog.querySelector("h2").textContent = button.getAttribute("aria-label");
    const body = dialog.querySelector(".magazine-translation-body");
    const content = translation instanceof HTMLTemplateElement ? translation.content : translation;
    body.replaceChildren(...[...content.childNodes].map(child => child.cloneNode(true)));
    dialog.removeAttribute("style");
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!reduceMotion()) {
      dialog.getAnimations().forEach(animation => animation.cancel());
      dialog.animate([{opacity:0,transform:"translateY(9px) scale(.985)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.16,1,.3,1)"});
    }
  });
})();
