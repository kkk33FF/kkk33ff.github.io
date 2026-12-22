(() => {
  const contacts = [
    ["GitHub", "https://github.com/kkk33FF", "github"],
    ["Bilibili", "https://space.bilibili.com/1838975258", "bilibili"]
  ];
  for (const profile of document.querySelectorAll(".sidebar-author")) {
    const nav = document.createElement("nav");
    nav.className = "square-profile-contacts";
    nav.setAttribute("aria-label", "联系方式");
    for (const [name, address, icon] of contacts) {
      const link = document.createElement("a");
      link.className = "square-contact-icon contact-" + icon;
      link.setAttribute("aria-label", name);
      link.title = name;
      link.href = address;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      nav.append(link);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "square-contact-icon contact-email";
    button.setAttribute("aria-label", "显示邮箱");
    button.setAttribute("aria-expanded", "false");
    button.title = "邮箱";
    const email = document.createElement("div");
    email.className = "square-contact-email";
    email.hidden = true;
    email.textContent = "mafumafu2246@163.com";
    button.addEventListener("click", () => {
      email.hidden = !email.hidden;
      button.setAttribute("aria-expanded", String(!email.hidden));
    });
    nav.append(button);
    profile.append(nav, email);
  }
})();