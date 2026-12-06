(() => {
  const links = [...document.querySelectorAll(".rail a")];
  const views = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!views.length) return;

  const byId = new Map(views.map((view) => [view.id, view]));
  const baseTitle = "daniel";
  const status = document.querySelector("[data-status]");

  const show = (id) => {
    const target = byId.get(id) || views[0];

    for (const view of views) {
      const active = view === target;
      view.hidden = !active;
      view.classList.toggle("is-active", active);
    }

    for (const link of links) {
      const active = link.getAttribute("href") === `#${target.id}`;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }

    const label = target.id === "daniel" ? baseTitle : target.id;
    document.title = label === baseTitle ? baseTitle : `${label} · ${baseTitle}`;
    if (status) status.textContent = `${label} view`;

    window.scrollTo(0, 0);

    // every view gets the same choreography: content in reading order,
    // 28ms apart, so switching to any tab feels identical and lands fast
    const items = target.querySelectorAll(
      ".identity, .bio p, .social li, .reading, h2, .work li, .posts li, .lead, .mail"
    );
    items.forEach((item, index) => {
      item.style.setProperty("--d", String(index * 28 + 20));
    });

    target.classList.remove("view-in");
    void target.offsetWidth;
    target.classList.add("view-in");

    return target.id;
  };

  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    // other hashes (#main from the skip link) are scroll targets, not tabs
    if (byId.has(id)) show(id);
  });

  // head script stripped the hash so the browser would not scroll to it;
  // put the deep link back without triggering a scroll
  const initial = window.__initialView || "";
  if (initial) {
    const shown = show(initial);
    history.replaceState(null, "", `#${shown}`);
  } else {
    show("");
  }
})();
