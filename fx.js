(function () {
"use strict";
var d = document, rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
if (rm) return;
if (!("IntersectionObserver" in window)) return;
d.documentElement.classList.add("fx");
var G = [".hero .w > div:first-child > *", "#servicos .w > .mono, #servicos .w > h2", ".svc article", "#sistemas .split > div:first-child > *, .dmslot", ".pf article", ".dep", ".big", ".dif > div", ".steps > .mono, .steps > h2", "ol.st li", "#sobre .w > *", "#faq .w > .mono, #faq .w > h2", ".final .w > *"];
G.forEach(function (s) { d.querySelectorAll(s).forEach(function (e, i) { e.classList.add("rv"); e.style.setProperty("--d", Math.min(i, 5) * 0.09 + "s"); }); });
d.querySelectorAll("ol.st li").forEach(function (e, i) { e.style.setProperty("--d", 0.3 + i * 0.25 + "s"); });
var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
d.querySelectorAll(".rv:not(ol.st li), ol.st").forEach(function (e) { o.observe(e); });
var sp = d.createElement("div"), t = 0; sp.id = "sp"; d.body.appendChild(sp);
function up() { t = 0; var h = d.documentElement.scrollHeight - innerHeight; sp.style.transform = "scaleX(" + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ")"; }
addEventListener("scroll", function () { if (!t) t = requestAnimationFrame(up); }, { passive: true }); up();
var dm = d.getElementById("dm");
if (dm) new IntersectionObserver(function (es, ob) {
  if (!es[0].isIntersecting) return; ob.disconnect();
  var L = []; dm.querySelectorAll("#dm-kpi strong").forEach(function (s) { var x = s.textContent; L.push([s, x, x.indexOf("R$") > -1, parseFloat(x.replace(/[^\d,]/g, "").replace(",", "."))]); });
  var t0 = performance.now();
  (function f(n) { var p = Math.min((n - t0) / 1100, 1), k = 1 - Math.pow(1 - p, 3);
    L.forEach(function (a) { if (!a[0].isConnected) return; var v = a[3] * k; a[0].textContent = p >= 1 ? a[1] : a[2] ? v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : Math.round(v); });
    if (p < 1) requestAnimationFrame(f); })(t0);
}, { threshold: 0.25 }).observe(dm);
})();
