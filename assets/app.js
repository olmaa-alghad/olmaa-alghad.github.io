(function () {
  const app = document.getElementById("app");
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("scrim");
  const menuBtn = document.getElementById("menuBtn");
  const navList = document.getElementById("navList");
  document.getElementById("credit").textContent = SITE.credit;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // القائمة
  const navItems = [{ id: "home", title: "الرئيسية", icon: "🏠" }, ...SITE.sections];
  navList.innerHTML = navItems.map((s) => `<li><a href="#${s.id}" data-id="${s.id}"><span>${s.icon}</span>${esc(s.title)}</a></li>`).join("");

  function toggle(open) {
    drawer.classList.toggle("open", open);
    scrim.classList.toggle("show", open);
    menuBtn.setAttribute("aria-expanded", open);
  }
  menuBtn.onclick = () => toggle(!drawer.classList.contains("open"));
  scrim.onclick = () => toggle(false);
  navList.onclick = (e) => { if (e.target.closest("a")) toggle(false); };

  function cardHTML(c) {
    const has = (c.desc && c.desc.trim()) || (c.links && c.links.length) || (c.images && c.images.length);
    const links = (c.links || []).map((l) => `<a href="${esc(l.url)}" target="${l.url.startsWith("tel:") ? "_self" : "_blank"}" rel="noopener">${esc(l.label)}</a>`).join("");
    const imgs = (c.images || []).map((src) => `<img src="${esc(src)}" alt="${esc(c.title)}" loading="lazy">`).join("");
    return `<article class="card">
      <h3>${esc(c.title)}</h3>
      ${c.desc ? `<p>${esc(c.desc)}</p>` : ""}
      ${links ? `<div class="links">${links}</div>` : ""}
      ${imgs ? `<div class="gallery">${imgs}</div>` : ""}
      ${!(c.links && c.links.length) && !(c.images && c.images.length) ? `<span class="soon">${has ? "المحتوى يُضاف قريبًا" : "يُضاف قريبًا"}</span>` : ""}
    </article>`;
  }

  function renderHome() {
    const quick = SITE.quick.map((q) => `<a href="#${q.to}"><span class="ic">${q.icon}</span>${esc(q.label)}</a>`).join("");
    const news = SITE.news.length
      ? SITE.news.map((n) => `<div class="news-item"><time>${esc(n.date)}</time><b>${esc(n.title)}</b>${esc(n.desc)}</div>`).join("")
      : `<p class="empty">لا توجد أخبار حاليًا.</p>`;
    const tiles = SITE.sections.map((s) => `<a href="#${s.id}"><span>${s.icon}</span>${esc(s.title)}</a>`).join("");
    app.innerHTML = `
      <section class="hero">
        <img src="assets/logo-full.png" alt="شعار علماء الغد">
        <h1>متوسطة وثانوية علماء الغد</h1>
        <p>مرحبًا بكم في الموقع الرسمي للمدرسة</p>
      </section>
      <nav class="quick" aria-label="روابط سريعة">${quick}</nav>
      <section class="block"><h2>كلمة قائدة المدرسة</h2>
        <p class="empty">تُضاف كلمة قائدة المدرسة أ. ${esc(SITE.principal)} قريبًا.</p></section>
      <section class="block"><h2>آخر الأخبار والإعلانات</h2>${news}</section>
      <section class="block"><h2>أقسام الموقع</h2><div class="tiles">${tiles}</div></section>`;
  }

  function renderSection(s) {
    app.innerHTML = `
      <a class="back" href="#home">→ الرئيسية</a>
      <div class="sec-head"><span class="ic">${s.icon}</span><h1>${esc(s.title)}</h1></div>
      <p class="sec-intro">${esc(s.intro)}</p>
      <div class="cards">${s.cards.map(cardHTML).join("")}</div>`;
  }

  function route() {
    const id = (location.hash || "#home").slice(1);
    const s = SITE.sections.find((x) => x.id === id);
    s ? renderSection(s) : renderHome();
    document.title = (s ? s.title + " | " : "") + SITE.name;
    navList.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.id === (s ? s.id : "home")));
    window.scrollTo(0, 0);
  }

  // تكبير الصور
  app.addEventListener("click", (e) => {
    const img = e.target.closest(".gallery img");
    if (!img) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<img src="${img.src}" alt="">`;
    lb.onclick = () => lb.remove();
    document.body.appendChild(lb);
  });

  window.addEventListener("hashchange", route);
  route();
})();
