/**
 * The site uses Astro's client-side router. The rail is persisted across
 * navigations (transition:persist), so its entrance animation plays once per
 * visit; this script keeps its active tab in sync and settles it afterwards.
 *
 * Only the content of a client-side swap animates, and it is staged before
 * the incoming view paints, so a reload shows the page as it is instead of
 * replaying the cascade over already-painted text.
 */

const itemSelector =
  ".identity, .bio p, .social li, .reading, h2, .work li, .posts li, .lead, .mail";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* the persisted rail keeps its old DOM, so update aria-current ourselves */
function markActiveTab() {
  const path = location.pathname;
  for (const link of document.querySelectorAll<HTMLAnchorElement>(".rail a")) {
    const href = link.getAttribute("href") ?? "";
    const isActive = href === "/" ? path === "/" : path.startsWith(href);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

/* a persisted element restarts its CSS animation when it is re-inserted,
   so drop the rail's once it has played (see .is-settled in global.css) */
function settleRail() {
  document.querySelector(".rail")?.classList.add("is-settled");
}

/* stage the cascade on the incoming view, before the browser paints it */
function animateView() {
  const view = document.querySelector<HTMLElement>(".view");
  if (!view || reduced.matches) return;

  view.querySelectorAll<HTMLElement>(itemSelector).forEach((item, index) => {
    // cap the stagger so a long list still lands quickly
    item.style.setProperty("--d", `${Math.min(index, 5) * 18}ms`);
  });

  view.classList.add("view-in");
}

document.addEventListener("astro:after-swap", () => {
  markActiveTab();
  animateView();
});

document.addEventListener("astro:page-load", () => {
  markActiveTab();
  window.setTimeout(settleRail, 600);
});
