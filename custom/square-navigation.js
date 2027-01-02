(() => {
  const header = document.getElementById("header-nav");
  if (!header) return;

  const nav = document.createElement("nav");
  nav.className = "square-site-menu";
  nav.setAttribute("aria-label", "主菜单");
  const link = (label, href) => {
    const item = document.createElement("a");
    item.textContent = label;
    item.href = href;
    const url = new URL(href, location.origin);
    if (url.pathname === location.pathname && url.search === location.search && (!url.hash || url.hash === location.hash)) item.setAttribute("aria-current", "page");
    return item;
  };
  function group(label, links) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const items = document.createElement("div");
    summary.textContent = label;
    for (const entry of links) items.append(link(...entry));
    details.append(summary, items);
    details.addEventListener("toggle", () => {
      if (!details.open) return;
      for (const other of nav.querySelectorAll("details[open]")) if (other !== details) other.open = false;
    });
    return details;
  }
  nav.append(
    link("首页", "/"),
    group("清单", [["一般向", "/games/general/"], ["视觉小说", "/games/visual-novels/"], ["影视", "/games/films/"], ["书籍", "/games/books/"]]),
    group("列表", [["汉化列表", "/translations/"]]),
    group("资讯", [["时间线", "/timeline/#promotion"], ["游戏专题", "/features/"]]),
    link("杂谈", "/archives/"),
    group("关于", [["关于", "/about/"], ["文章时间线", "/timeline/#articles"]])
  );
  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) for (const item of nav.querySelectorAll("details[open]")) item.open = false;
  });
  nav.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = nav.querySelector("details[open]");
    if (open) {
      open.open = false;
      open.querySelector("summary").focus();
    }
  });
  const form = document.createElement("form");
  form.action = "/search/";
  form.setAttribute("role", "search");
  const query = new URLSearchParams(location.search).get("q")?.trim() || "";
  const input = document.createElement("input");
  input.type = "search";
  input.name = "q";
  input.required = true;
  input.placeholder = "搜索文章";
  input.setAttribute("aria-label", "搜索文章");
  input.value = query;
  form.append(input);
  nav.append(form);
  header.replaceChildren(nav);

  const results = document.getElementById("square-search-results");
  if (!results) return;
  results.textContent = query ? "正在搜索…" : "输入标题或正文关键词。";
  if (!query) return;
  const terms = query.toLocaleLowerCase().split(/\s+/);
  fetch("/custom/article-search.json").then(response => {
    if (!response.ok) throw new Error("搜索索引暂不可用。");
    return response.json();
  }).then(posts => {
    const hits = posts.filter(post => {
      const text = [post.title, post.text].join(" ").toLocaleLowerCase();
      return terms.every(term => text.includes(term));
    });
    if (!hits.length) {
      results.textContent = "没有找到相关文章。";
      return;
    }
    const list = document.createElement("ul");
    list.className = "square-taxonomy";
    for (const post of hits) {
      const item = document.createElement("li");
      item.append(link(post.title, post.path));
      list.append(item);
    }
    results.replaceChildren(list);
  }).catch(error => { results.textContent = error.message; });
})();
