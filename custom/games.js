(() => {
  const library = document.getElementById("vn-library");
  if (!library) return;

  const get = id => document.getElementById("vn-" + id);
  const filters = get("filters");
  const summary = get("summary");
  const grid = get("grid");
  const query = get("query");
  const kindSelect = get("kind");
  const genreSelect = get("genre");
  const facets = [
    {control:get("status"), key:"status", label:"全部状态"},
    {control:get("platform"), key:"platform", label:"全部平台"},
    {control:get("language"), key:"language", label:"全部语言"},
    {control:fixedGenreControl(), key:"genre", label:"全部分类"}
  ].filter(facet => facet.control);
  const statusLabels = new Set(["Playing","Finished","Stalled","Dropped","Wishlist","Voted","Blacklist"]);
  function fixedGenreControl() { return library.dataset.kind === "视觉小说" ? genreSelect : null; }
  function personalLabels(work) {
    return (work.labels || []).filter(label => !statusLabels.has(label));
  }
  const reviewSelect = get("review-filter");
  const more = get("more");
  const pageSize = 48;
  const routeKinds = {"general":"游戏", "visual-novels":"视觉小说", "films":"影视", "books":"书籍"};
  const fixedKind = routeKinds[location.pathname.split("/").filter(Boolean).at(1)] || library.dataset.kind || "";
  const sources = {
    vndb: { name: "VNDB", file: "games", link: "https://vndb.org/" },
    bangumi: { name: "Bangumi", file: "bangumi", link: "https://bgm.tv/subject/" },
    steam: { name: "Steam", file: "steam", link: "https://steamcommunity.com/app/" }
  };
  const kinds = { 1: "书籍", 2: "动画", 3: "音乐", 4: "游戏", 6: "电影电视剧" };
  const labels = {
    Playing: "游玩中", Finished: "已通关", Stalled: "搁置",
    Dropped: "弃坑", Wishlist: "关注", Voted: "已评分"
  };

  let entries = [];
  let published = {};
  let workArticles = {};
  let steamCoverMatches = {};
  let nintendoCoverMatches = {};
  let externalNovelMatches = {};
  let limit = pageSize;

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function reviewFor(work) {
    return published[work.key] ??
      (work.source === "vndb" ? published[work.id] : null);
  }

  function myScore(review) {
    return typeof review?.score === "number" && Number.isFinite(review.score) ? review.score : null;
  }

  function articlesFor(work) {
    const links = [work, ...(work.aliases || [])].flatMap(entry => workArticles[entry.key] || []);
    return [...new Map(links.map(link => [link.path, link])).values()];
  }

  function shortReviewFor(work) {
    const notes = (work.aliases || []).filter(e=>e.shortReview);
    return work.shortReview || (notes.length > 1
      ? notes.map(e=>e.title + " · " + e.shortReview).join("\n")
      : notes[0]?.shortReview);
  }

  function experienced(work) {
    return [work, ...(work.aliases || [])].some(entry =>
      entry.minutes > 0 || entry.vote != null || entry.started || entry.finished ||
      entry.labels?.some(label => ["Playing", "Finished", "Stalled", "Dropped", "已完成", "进行中", "搁置", "弃坑"].includes(label))
    );
  }

  function hasVisualNovelTag(entry) {
    return entry.source === "bangumi" && entry.kind === "游戏" &&
      (entry.tags || []).some(tag => /^(bl|gal|galgame|otome|乙女|乙女向|视觉小说|視覺小說)$/i.test(String(tag).normalize("NFKC").trim()));
  }

  // Reviewed editions and volumes, independent of generated matches.
  const editions = {
    "bangumi:22685": "v8203",
    "bangumi:47444": "v11483",
    "bangumi:4874": "v1465",
    "bangumi:211139": "v1715",
    "bangumi:55774": "v11637",
    "bangumi:233324": "v22311",
    "bangumi:232267": "v22311",
    "bangumi:75523": "v12714",
    "bangumi:144085": "v1874",
    "bangumi:4189": "v3556",
    "bangumi:231943": "v21788",
    "bangumi:92838": "v12852",
    "bangumi:92839": "v12852",
    "bangumi:65590": "v7557",
    "bangumi:28757": "v7557",
    "bangumi:100150": "v13100",
    "bangumi:163337": "v16032",
    "bangumi:139536": "v16032",
    "bangumi:125180": "v16032",
    "bangumi:117949": "v16032",
    "bangumi:3894": "v2021",
    "bangumi:348560": "v29251",
    "bangumi:939": "v711",
    "steam:733340": "v1715",
    "steam:698780": "v21905"
  };
  function connectDuplicateNovels() {
    const byId = new Map(entries.filter(e=>e.source==="vndb").map(e=>[e.id,e]));
    const names = entry => [...new Set([entry.title, entry.originalTitle, ...(entry.alternativeTitles || [])]
      .map(text => text?.normalize("NFKC").trim().toLocaleLowerCase().replace(/[\p{P}\p{Z}]/gu, "")).filter(Boolean))];
    const byName = new Map();
    const secondary = new Map();
    for (const entry of entries) {
      if (entry.kind !== "游戏" && entry.source !== "vndb") continue;
      const index = entry.source === "vndb" ? byName : secondary;
      for (const name of names(entry)) {
        const key = entry.source === "vndb" ? name : entry.source + ":" + name;
        if (!index.has(key)) index.set(key, []);
        index.get(key).push(entry);
      }
    }
    for (const entry of entries) {
      if (entry.source === "vndb" || entry.kind !== "游戏") continue;
      const matches = new Set(names(entry).filter(name => secondary.get(entry.source + ":" + name)?.length === 1)
        .flatMap(name => byName.get(name) || []));
      const novel = byId.get(externalNovelMatches[entry.key]) || (matches.size === 1 ? [...matches][0] : null);
      if (!novel) continue;
      entry.duplicateNovel = true;
      entry.kind = "视觉小说";
      entry.subgenres = novel.subgenres;
      (novel.aliases ||= []).push(entry);
    }
  }

  function facetValues(work, key) {
    if (key === "status") return (work.labels || [])
      .filter(label => ["Playing","Finished","Stalled","Dropped","Wishlist"].includes(label))
      .map(label => labels[label] || label);
    const tags = [...(work.labels || []), ...(work.tags || []), ...(work.aliases || []).flatMap(entry => entry.tags || [])];
    if (key === "platform") {
      const personal = tags.filter(tag => /^(PC|PSV|NS|PSP|3DS|手机)$/i.test(tag)).map(tag => tag === "手机" ? tag : tag.toUpperCase());
      return [...new Set(personal)];
    }
    if (key === "language") {
      const personal = tags.filter(tag => /^(日文|中文|英文|简体中文|繁体中文|韩文)$/.test(tag));
      return [...new Set(personal)];
    }
    if (key === "genre") {
      const names = {otome:"乙女", galgame:"GAL", bl:"BL", yuri:"百合", "一般向":"一般向", fd:"FD"};
      return [...new Set(personalLabels(work).map(tag => names[tag.toLowerCase()]).filter(Boolean))];
    }
    return [];
  }

  function card(work) {
    const review = reviewFor(work);
    const result = node("article", "vn-card");
    const info = node("div", "vn-info");
    const title = node("span", "vn-name", work.title);

    const steamId = work.source === "steam" ? work.id :
      work.source === "bangumi" && work.kind === "游戏" ? steamCoverMatches[work.id] : "";
    const steamCover = steamId && /^\d+$/.test(steamId)
      ? "https://cdn.cloudflare.steamstatic.com/steam/apps/" + steamId + "/library_600x900.jpg"
      : "";
    const nintendoCover = work.source === "bangumi" && work.kind === "游戏" ? nintendoCoverMatches[work.id] : "";
    const imageUrl = work.source === "vndb" ? (work.imageRating === 0 ? work.image : "") : (work.image || steamCover || nintendoCover);
    const showCover = Boolean(imageUrl);
    if (showCover) {
      const cover = node("span", "vn-cover");
      cover.setAttribute("aria-hidden", "true");
      const img = node("img");

      img.alt = "";
      img.className = "square-cover-image";
      img.style.setProperty("opacity", "1", "important");
      img.style.setProperty("filter", "none", "important");
      img.style.setProperty("animation", "none", "important");
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      const fallback = steamCover && !work.image ?
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" + steamId + "/library_600x900.jpg" : "";
      img.addEventListener("error", () => {
        if (fallback && img.src !== fallback) {
          img.src = fallback;
          return;
        }
        img.remove();
        cover.classList.add("vn-no-cover");
      });
      img.src = imageUrl;
      cover.append(img);
      result.append(cover);
    } else {
      result.append(node("span", "vn-cover vn-no-cover"));
    }

    const meta = node("div", "vn-meta");
    meta.append(node("span", "vn-label", work.kind));
    const score = myScore(review);
    if (score !== null) meta.append(node("span", "vn-rating", "★ " + score.toFixed(1) + " / 10"));
    else if (work.vote != null) meta.append(node("span", "vn-rating", "★ " + (work.vote / 10).toFixed(1) + " / 10"));
    if (!fixedGenreControl()) for (const genre of work.subgenres || []) meta.append(node("span", "vn-label", genre));
    if (work.minutes != null) meta.append(node("span", "vn-label", (work.minutes / 60).toFixed(1) + " 小时"));
    for (const label of work.labels || []) {
      const personal = personalLabels(work).includes(label);
      const chip = node("span", personal ? "vn-tag-chip" : "vn-label vn-status-chip", labels[label] || label);
      if (personal) {
        const lower = label.toLowerCase();
        const type = /^(pc|psv|ns|psp|3ds|手机)$/i.test(label) ? "platform" :
          /^(日文|中文|英文|简体中文|繁体中文|韩文)$/.test(label) ? "language" :
          ["otome","galgame","bl","yuri","一般向","fd"].includes(lower) ? "genre" : "other";
        chip.dataset.tagType = type;
        const names = {otome:"乙女",galgame:"GAL",bl:"BL",yuri:"百合"};
        chip.textContent = names[lower] || label;
      }
      meta.append(chip);
    }
    info.append(title, meta);

    if (work.finished || work.started) {
      info.append(node("p", "vn-date", work.finished ? "通关 " + work.finished : "开始 " + work.started));
    }
    if (review?.summary || shortReviewFor(work)) {
      const impression = node("blockquote", "vn-impression", review?.summary || shortReviewFor(work));
      impression.style.whiteSpace = "pre-line";
      info.append(impression);

    }
    const articleLinks = articlesFor(work);
    if (review?.url) articleLinks.push({title: "阅读全文", path: review.url});
    for (const article of articleLinks) {
      if (typeof article.path !== "string" || !/^\/(?![\/\\])/.test(article.path)) continue;
      const link = node("a", "vn-review", article.title + " →");
      link.href = article.path;
      info.append(link);
    }
    if (work.notes) {
      const detail = node("details", "vn-notes");
      detail.append(node("summary", "", "VNDB 备注"), node("p", "", work.notes));
      info.append(detail);
    }
    result.append(info);
    return result;
  }

  function render() {
    const term = query.value.trim().toLocaleLowerCase();
    const found = entries.filter(work => {
      if (fixedKind === "视觉小说" && work.source !== "vndb") return false;
      if (["影视", "书籍"].includes(fixedKind) && work.source !== "bangumi") return false;
      if (work.duplicateNovel) return false;
      const kind = fixedKind || kindSelect?.value || "";
      if (kind === "影视") {
        if (!["动画", "电影电视剧"].includes(work.kind)) return false;
      } else if (kind && work.kind !== kind) return false;
      if (facets.some(({control,key}) => control.value && !facetValues(work,key).includes(control.value))) return false;
      if (!fixedGenreControl() && !genreSelect.hidden && genreSelect.value && !(work.subgenres || []).includes(genreSelect.value)) return false;
      if (term && ![work.title, work.originalTitle].join(" ").toLocaleLowerCase().includes(term)) return false;
      const review = reviewFor(work);
      if (reviewSelect?.value === "written") return Boolean(review?.summary || shortReviewFor(work) || work.notes || review?.url || articlesFor(work).length);
      if (reviewSelect?.value === "experienced") return experienced(work);
      if (reviewSelect?.value === "rated") return myScore(review) !== null || work.vote != null;
      return true;
    });
    grid.replaceChildren(...found.slice(0, limit).map(card));
    const withImpression = found.filter(work => {
      const review = reviewFor(work);
      return review?.summary || shortReviewFor(work) || work.notes || articlesFor(work).length;
    }).length;
    summary.textContent = found.length ? "我的记录 " + found.length + " 部 · " + withImpression + " 部有感想" : "没有符合条件的作品";
    more.hidden = found.length <= limit;
  }

  async function readData(file) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch("/custom/" + file + ".json", {cache:"no-cache"});
        if (response.ok) return await response.json();
        if (response.status === 404) return null;
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 180 * (attempt + 1)));
    }
    return null;
  }

  const collections = Object.entries(sources).map(async ([key, source]) => {
    const data = await readData(source.file).catch(() => null);
    return [key, data?.items || []];
  });

  Promise.all([
    Promise.all(collections),
    readData("impressions").catch(() => null),
    readData("work-articles").catch(() => null),
    readData("steam-cover-matches").catch(() => null),
    readData("nintendo-cover-matches").catch(() => null),
    readData("visual-novel-matches").catch(() => null)
  ]).then(([groups, reviews, articleMap, coverMatches, nintendoMatches, novelMatches]) => {
    externalNovelMatches = {...novelMatches, ...editions};
    steamCoverMatches = coverMatches || {};
    nintendoCoverMatches = nintendoMatches || {};
    workArticles = articleMap || {};
    published = reviews || {};
    for (const [source, items] of groups) {
      if (!items.length) continue;
      entries.push(...items.map(item => ({
        ...item, source, key: source + ":" + item.id,
        kind: source === "vndb" ? "视觉小说" : source === "bangumi" ? kinds[item.subjectType] || "其他" : "游戏"
      })));
    }
    if (!entries.length) {
      summary.textContent = "收藏暂时无法读取，请稍后再试。";
      return;
    }

    connectDuplicateNovels();
    for (const entry of entries) {
      if (hasVisualNovelTag(entry) || (entry.kind === "游戏" && externalNovelMatches[entry.key])) entry.kind = "视觉小说";
    }
    if (kindSelect) {
      kindSelect.append(new Option("全部类型", ""));
      for (const kind of ["游戏", "视觉小说", "影视", "书籍", "音乐", "其他"]) kindSelect.append(new Option(kind, kind));
      const requested = new URLSearchParams(location.search).get("kind");
      if (requested && [...kindSelect.options].some(option => option.value === requested)) kindSelect.value = requested;
    }
    genreSelect.append(new Option("全部细分类", ""));
    for (const genre of new Set(entries.flatMap(work => work.subgenres || []))) genreSelect.append(new Option(genre, genre));
    kindSelect?.addEventListener("change", () => {
      genreSelect.hidden = (fixedKind || kindSelect?.value) !== "视觉小说" || genreSelect.options.length < 2;
      if (genreSelect.hidden) genreSelect.value = "";
    });
    genreSelect.hidden = (fixedKind || kindSelect?.value) !== "视觉小说" || genreSelect.options.length < 2;
    for (const {control,key,label} of facets) {
      const values = new Set(entries.filter(work => work.source === "vndb").flatMap(work => facetValues(work,key)));
      control.replaceChildren(new Option(label,""), ...[...values].sort((a,b) => a.localeCompare(b,"zh-CN")).map(value => new Option(value,value)));
    }
    filters.hidden = false;
    for (const control of new Set([kindSelect, genreSelect, reviewSelect, query, ...facets.map(facet => facet.control)].filter(Boolean))) {
      control.addEventListener(control === query ? "input" : "change", () => {
        limit = pageSize;
        render();
      });
    }
    more.addEventListener("click", () => {
      limit += pageSize;
      render();
    });
    render();
  });
})();
