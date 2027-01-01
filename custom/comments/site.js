(() => {
  const panel = document.querySelector('#square-comments');
  if (!panel || panel.dataset.ready) return;
  panel.dataset.ready = '1';
  const trigger = panel.querySelector('button');
  let observer;
  async function load() {
    if (trigger.disabled) return;
    observer?.disconnect();
    trigger.disabled = true;
    trigger.textContent = '正在加载…';
    try {
      if (!window.twikoo) await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.onload = resolve;
        script.onerror = reject;
        script.src = '/custom/comments/twikoo.min.js';
        document.head.append(script);
      });
      await window.twikoo.init({el:'#tcomment',envId:['square33.top','test.square33.top','www.square33.top'].includes(location.hostname) ? location.origin + '/api/comments' : panel.dataset.api,lang:'zh-CN',
        path:location.pathname.replace(/index\.html$/, '')});
      trigger.hidden = true;
    } catch {
      trigger.disabled = false;
      trigger.textContent = '加载失败，点击重试';
    }
  }
  trigger.onclick = load;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry=>entry.isIntersecting)) load();
    });
    observer.observe(panel);
  }
})();
