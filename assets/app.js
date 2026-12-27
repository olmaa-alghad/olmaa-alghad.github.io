(function () {
  const app = document.getElementById("app");
  const tabbar = document.getElementById("tabbar");
  const backBtn = document.getElementById("backBtn");
  const appbar = document.getElementById("appbar");

  const valuesCard = () => (SITE.values && SITE.values.length) ? `<div class="vm-card"><span class="vm-ic">${ic("trophy")}</span><small>القيم</small><ul class="vals">${SITE.values.map(v=>`<li><b>${esc(v.name)}</b><span>${esc(v.text)}</span></li>`).join("")}</ul></div>` : "";
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    rocket: '<path d="M14 4c3 0 6 3 6 6-1.5 3.5-5 6.5-8 8l-4-4c1.5-3 4.5-6.5 6-10z"/><circle cx="14.5" cy="9.5" r="1.6"/><path d="M8 14l-3.5.5L4 18l3.5-.5M10 16l-.5 3.5L6 20"/>',
    hands: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9 11.5h6M12 8.5v6"/>',
    library: '<path d="M4 19.5V5a1.5 1.5 0 0 1 1.5-1.5H11v16H5.5A1.5 1.5 0 0 0 4 21"/><path d="M20 19.5V5a1.5 1.5 0 0 0-1.5-1.5H13v16h5.5A1.5 1.5 0 0 1 20 21"/>',
    install: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.5h3"/>',
    share: '<path d="M12 3.5v11M8 7l4-4 4 4"/><path d="M6.5 11H5.5v9.5h13V11h-1"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    exam: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 3.5V5h6V3.5"/><path d="m9 12 2 2 4-4M9 17h6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M8.5 20.5h7M10 17h4l.5 3.5h-5z"/>',
    voice: '<path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17h-8l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5z"/><path d="M8 10h8M8 13h5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    cap: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c1.5 1.4 3.4 2.1 5.5 2.1s4-.7 5.5-2.1v-4.2"/><path d="M21.5 9.5v5"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2a4.5 4.5 0 0 1 5 4.3"/>',
    school: '<path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 11.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5"/><path d="M21 9.5V15"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
    chev: '<path d="m14.5 6-6 6 6 6"/>',
    back: '<path d="m9.5 6 6 6-6 6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    file: '<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5M10 13h5M10 16.5h5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    news: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M7.5 9h9M7.5 12.5h9M7.5 16h5"/>'
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.file}</svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hasContent = (it) => it.body || (it.videos && it.videos.length) || (it.links && it.links.length) || (it.files && it.files.length) || (it.images && it.images.length) || (it.honors && it.honors.length);
  const credit = `<div class="credit"><img src="assets/logo-mark.png" alt="">${esc(SITE.fullName)}</div>`;
  const creditFull = `<div class="credit"><img src="assets/logo-mark.png" alt="">${esc(SITE.fullName)}<br>${esc(SITE.credit)}</div>`;

  // الشريط السفلي
  const tabs = [
    { id: "home", label: "الرئيسية", icon: "home" },
    { id: "sections", label: "الأقسام", icon: "grid" },
    { id: "calendar", label: "الجداول", icon: "calendar" },
    { id: "resources", label: "مصادر التعلم", icon: "library" },
    { id: "contact", label: "تواصل", icon: "phone" }
  ];
  tabbar.innerHTML = tabs.map((t) => `<a href="#${t.id}" data-id="${t.id}"><span class="tb-ic">${ic(t.icon)}</span>${t.label}</a>`).join("");
  backBtn.innerHTML = ic("back");
  backBtn.onclick = () => (history.length > 1 ? history.back() : (location.hash = "#home"));

  function dates() {
    const d = new Date();
    let hijri = "", greg = "";
    try { hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d); } catch (e) {}
    try { greg = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", { weekday: "long", day: "numeric", month: "long" }).format(d); } catch (e) {}
    return { hijri, greg };
  }

  function row(href, icon, title, sub, badge) {
    return `<a class="row" href="${href}"><span class="r-ic">${ic(icon)}</span>
      <span class="r-txt"><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</span>
      ${badge ? `<span class="badge">${badge}</span>` : ""}<span class="chev">${ic("chev")}</span></a>`;
  }

  function home() {
    const { hijri, greg } = dates();
    const quick = SITE.quick.map((q) => `<a href="#${q.to}"><span class="q-ic">${ic(q.icon)}</span>${esc(q.label)}</a>`).join("");
    const heroBg = SITE.heroImage
      ? ` style="background:linear-gradient(180deg,rgba(31,20,41,.35),rgba(31,20,41,.92)),url('${esc(SITE.heroImage)}') center/cover"` : "";
    const news = SITE.news.length
      ? `<div class="news">${SITE.news.map((n) => `<article class="news-card"${n.to ? ` onclick="location.hash='#${esc(n.to)}'" style="cursor:pointer"` : ""}>${n.image ? `<img class="zoom" src="${esc(n.image)}" alt="${esc(n.title)}" loading="lazy">` : ""}<div class="nc-body"><small>${esc(n.date)}</small><b>${esc(n.title)}</b><p>${esc(n.desc)}</p></div></article>`).join("")}</div>`
      : `<div class="note"><b>لا توجد إعلانات حاليًا</b><p>تابعونا هنا لآخر الأخبار والمستجدات.</p></div>`;
    const tiles = SITE.sections.slice(0, 6).map((s) =>
      `<a class="tile" href="#${s.id}"><span class="t-ic">${ic(s.icon)}</span><b>${esc(s.title)}</b></a>`).join("");
    return `
      <section class="hero"${heroBg}>
        <div class="hero-top">
          <span class="seal"><img src="assets/logo-mark.png" alt="شعار علماء الغد"></span>
          <div><small>مرحبًا بكم في</small><h1>${esc(SITE.fullName)}</h1></div>
        </div>
        <div class="date"><span>${esc(greg)}</span><b>${esc(hijri)}</b></div>
      </section>
      <nav class="quick" aria-label="اختصارات">${quick}</nav>
      ${standalone ? "" : `<a class="install-banner" href="#install"><span class="r-ic">${ic("install")}</span><span class="r-txt"><b>ثبّت التطبيق على جهازك</b><span>للوصول إليه بلمسة واحدة من الشاشة الرئيسية</span></span><span class="chev">${ic("chev")}</span></a>`}
      <div class="h"><h2>كلمة قائدة المدرسة</h2></div>
      <div class="note"><b>أ. ${esc(SITE.principal)}</b><p>${SITE.principalWord ? esc(SITE.principalWord) : "تُضاف الكلمة قريبًا."}</p></div>
      <div class="h"><h2>الرؤية والرسالة</h2></div>
      <div class="vm">
        <div class="vm-card vision"><span class="vm-ic">${ic("star")}</span><small>الرؤية</small><p>${esc(SITE.vision)}</p></div>
        <div class="vm-card"><span class="vm-ic">${ic("rocket")}</span><small>الرسالة</small><p>${esc(SITE.mission)}</p></div>${valuesCard()}
      </div>
      <div class="h"><h2>آخر الأخبار والإعلانات</h2></div>
      ${news}
      <div class="h"><h2>الأقسام</h2><a href="#sections">عرض الكل</a></div>
      <div class="grid">${tiles}</div>
      ${credit}`;
  }

  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isAndroid = /android/i.test(navigator.userAgent);

  function install() {
    const step = (n, t, d) => `<div class="step"><span class="num">${n}</span><div><b>${t}</b>${d ? `<p>${d}</p>` : ""}</div></div>`;
    const ios = `<div class="detail"><h3>${ic("share")} آيفون (Safari)</h3>
      ${step(1, "افتح الموقع عبر متصفح Safari", "olmaa-alghad.github.io")}
      ${step(2, "اضغط زر المشاركة", "وهو المربع الذي يعلوه سهم، أسفل الشاشة أو بجوار الرابط.")}
      ${step(3, "اختر «إضافة إلى الشاشة الرئيسية»", "وإن لم يظهر، مرّر القائمة إلى الأسفل.")}
      ${step(4, "اضغط «إضافة»", "ستظهر أيقونة علماء الغد على شاشة جهازك كأي تطبيق.")}</div>`;
    const android = `<div class="detail"><h3>${ic("install")} أندرويد (Chrome)</h3>
      ${step(1, "افتح الموقع عبر متصفح Chrome", "olmaa-alghad.github.io")}
      ${step(2, "اضغط على النقاط الثلاث ⋮", "في أعلى زاوية الشاشة.")}
      ${step(3, "اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق»", "")}
      ${step(4, "اضغط «تثبيت»", "ستجد الأيقونة على الشاشة الرئيسية.")}</div>`;
    return `<div class="page-head"><span class="p-ic">${ic("install")}</span><h1>تثبيت التطبيق</h1>
      <p>أضف موقع المدرسة إلى جهازك ليعمل كتطبيق، دون الحاجة إلى تنزيله من المتجر.</p></div>
      ${standalone ? `<div class="note"><b>التطبيق مثبّت على جهازك ✓</b><p>أنت تستخدمه الآن من الشاشة الرئيسية.</p></div>` : ""}
      <div class="stack">${isAndroid ? android + ios : ios + android}</div>${credit}`;
  }

  function sections() {
    return `<div class="page-head"><h1>الأقسام</h1><p>كل ما يخص المدرسة في مكان واحد.</p></div>
      <div class="list">${SITE.sections.map((s) => row(`#${s.id}`, s.icon, s.title, s.intro)).join("")}${row("#install", "install", "تثبيت التطبيق", "طريقة إضافته إلى جهازك")}</div>${credit}`;
  }

  function listWithGroups(s) {
    const r = (it, i) => row(`#${s.id}/${i}`, s.icon, it.title, it.desc, hasContent(it) || it.desc ? "" : "قريبًا");
    if (!s.items.some((it) => it.group)) return `<div class="list">${s.items.map(r).join("")}</div>`;
    const groups = [];
    s.items.forEach((it, i) => {
      const g = it.group || "";
      if (!groups.length || groups[groups.length - 1].name !== g) groups.push({ name: g, rows: [] });
      groups[groups.length - 1].rows.push(r(it, i));
    });
    return groups.map((g) => `${g.name ? `<div class="grp">${esc(g.name)}</div>` : ""}<div class="list">${g.rows.join("")}</div>`).join("");
  }

  function section(s) {
    return `<div class="page-head"><span class="p-ic">${ic(s.icon)}</span><h1>${esc(s.title)}</h1><p>${esc(s.intro)}</p></div>
      ${listWithGroups(s)}${s.id === "contact" ? creditFull : credit}`;
  }

  function item(s, it) {
    const links = (it.links || []).map((l) => `<a class="btn" href="${esc(l.url)}" ${l.url.startsWith("tel:") || l.url.startsWith("mailto:") || l.url.startsWith("#") ? "" : 'target="_blank" rel="noopener"'}>${ic(l.url.startsWith("tel:") ? "phone" : l.url.startsWith("#") ? "chev" : "link")}${esc(l.label)}</a>`).join("");
    const files = (it.files || []).map((f) => `<a class="btn alt" href="${esc(f.url)}" target="_blank" rel="noopener">${ic("file")}${esc(f.label)}</a>`).join("");
    const imgs = (it.images || []).map((src) => it.imageLink ? `<a class="imglink" href="${esc(it.imageLink)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(it.title)}" loading="lazy"></a>` : `<img src="${esc(src)}" alt="${esc(it.title)}" loading="lazy">`).join("");
    const vids = (it.videos || []).map((v) => `<video class="vid" src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""} controls playsinline preload="none"></video>`).join("");
    const honors = (it.honors || []).map((h) => `<section class="honor"><h3>${h.icon ? `<span>${h.icon}</span>` : ""}${esc(h.title)}</h3>${h.note ? `<p class="h-note">${esc(h.note)}</p>` : ""}${(h.groups || []).map((g) => `<h4>${esc(g.stage)}</h4><ol>${g.names.map((n) => `<li>${esc(n)}</li>`).join("")}</ol>`).join("")}</section>`).join("");
    if (it.body === "vm") return `<div class="page-head"><a class="crumb" href="#${s.id}">${esc(s.title)}</a><h1>${esc(it.title)}</h1></div>
      <div class="vm"><div class="vm-card vision"><span class="vm-ic">${ic("star")}</span><small>الرؤية</small><p>${esc(SITE.vision)}</p></div>
      <div class="vm-card"><span class="vm-ic">${ic("rocket")}</span><small>الرسالة</small><p>${esc(SITE.mission)}</p></div>${valuesCard()}</div>${credit}`;
    const body = hasContent(it)
      ? `${it.desc ? `<p>${esc(it.desc)}</p>` : ""}${honors}${links || files ? `<div class="btns">${links}${files}</div>` : ""}${imgs ? `<div class="gallery${it.images.length === 1 || it.wide ? " one" : ""}">${imgs}</div>` : ""}${vids ? `<div class="vids${it.videos.length > 1 ? " multi" : ""}">${vids}</div>` : ""}`
      : it.desc ? `<p>${esc(it.desc)}</p>` : `<div class="empty"><span class="e-ic">${ic("clock")}</span><b>يُضاف المحتوى قريبًا</b><span>نعمل على تجهيز هذا البند.</span></div>`;
    return `<div class="page-head"><a class="crumb" href="#${s.id}">${esc(s.title)}</a><h1>${esc(it.title)}</h1></div>
      <div class="detail">${body}</div>${credit}`;
  }

  function route() {
    const [id, idx] = (location.hash.slice(1) || "home").split("/");
    const s = SITE.sections.find((x) => x.id === id);
    let html, title = SITE.name, tab = "home", depth = 0;
    const it = s && idx !== undefined ? (/^\d+$/.test(idx) ? s.items[+idx] : s.items.find((x) => x.key === decodeURIComponent(idx))) : null;
    if (it) { html = item(s, it); title = it.title; tab = s.id; depth = 2; }
    else if (s) { html = section(s); title = s.title; tab = s.id; depth = 1; }
    else if (id === "install") { html = install(); title = "تثبيت التطبيق"; tab = "home"; depth = 1; }
    else if (id === "sections") { html = sections(); title = "الأقسام"; tab = "sections"; depth = 1; }
    else { html = home(); }
    app.classList.remove("anim"); void app.offsetWidth; app.classList.add("anim");
    app.innerHTML = html;
    document.title = depth ? `${title} | ${SITE.name}` : SITE.name;
    backBtn.hidden = depth === 0;
    const onTab = tabs.some((t) => t.id === tab) ? tab : "sections";
    tabbar.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.id === onTab));
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", (e) => {
    if (e.target.closest(".imglink")) return;
    const img = e.target.closest(".gallery img, img.zoom");
    if (!img) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<img src="${img.src}" alt="">`;
    lb.onclick = () => lb.remove();
    document.body.appendChild(lb);
  });
  window.addEventListener("scroll", () => appbar.classList.toggle("scrolled", scrollY > 4), { passive: true });
  window.addEventListener("hashchange", route);
  route();
})();
