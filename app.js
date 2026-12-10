(function () {
'use strict';

// Each effect runs in isolation: if one fails (old browser, missing element),
// the others keep working and the static HTML stays as a fallback.
function safe(fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } }
function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

// Opens the legal section (#termos, #privacidade, #cookies) when it is the target of the link.
safe(function () {
function openLegal() {
var id = location.hash.slice(1);
if (!id) return;
try { id = decodeURIComponent(id); } catch (e) { return; }
var d = document.getElementById(id);
if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); }
}
addEventListener('hashchange', openLegal); openLegal();
});

// Hexagon that follows the mouse.
safe(function () {
var hex = document.getElementById('hex');
if (!hex || reduced() || !window.requestAnimationFrame) return;
var v = hex.querySelector('.v'), ext = hex.querySelectorAll('.ext use'), bg = hex.querySelector('.bg');
var tx = 0, ty = 0, x = 0, y = 0, last = -1e4, running = false, visible = true;
function cl(n) { return Math.max(-1, Math.min(1, n)); }
addEventListener('pointermove', function (e) {
if (e.pointerType !== 'mouse') return;
var r = hex.getBoundingClientRect();
tx = cl((e.clientX - r.left - r.width / 2) / (innerWidth / 2));
ty = cl((e.clientY - r.top - r.height / 2) / (innerHeight / 2));
last = performance.now();
}, { passive: true });
function frame(t) {
if (!visible) { running = false; return; }
if (t - last > 2500) { tx = Math.cos(t / 1700) * .55; ty = Math.sin(t / 1700) * .4; }
x += (tx - x) * .07; y += (ty - y) * .07;
hex.style.transform = 'rotateY(' + x * 18 + 'deg) rotateX(' + (-y * 18) + 'deg)';
for (var i = 0; i < ext.length; i++) { var k = (ext.length - i) * 7; ext[i].setAttribute('transform', 'translate(' + (-x * k) + ' ' + (-y * k) + ')'); }
if (bg) bg.setAttribute('transform', 'translate(' + (-x * 28) + ' ' + (-y * 28) + ')');
if (v) v.setAttribute('transform', 'translate(' + x * 78 + ' ' + y * 78 + ')');
requestAnimationFrame(frame);
}
function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
// Pauses the animation while the hexagon is off-screen, to save battery and CPU.
if ('IntersectionObserver' in window) {
new IntersectionObserver(function (entries) {
visible = entries[entries.length - 1].isIntersecting;
if (visible) start();
}).observe(hex);
}
start();
});

// Highlights the menu tab of the section on screen.
safe(function () {
var order = ['inicio', 'servicos', 'sistemas', 'portfolio', 'diferenciais', 'sobre', 'faq', 'contato', 'legal'];
var tabs = document.querySelectorAll('nav ul a'), pending = 0;
if (!tabs.length) return;
var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
function spy() {
pending = 0;
var y = innerHeight * .45, cur = order[0];
for (var i = 0; i < order.length; i++) { var el = document.getElementById(order[i]); if (el && el.getBoundingClientRect().top <= y) cur = order[i]; }
if (innerHeight + (window.scrollY || window.pageYOffset || 0) >= document.documentElement.scrollHeight - 4) cur = order[order.length - 1];
if (cur === 'sobre') cur = 'diferenciais';
for (var j = 0; j < tabs.length; j++) tabs[j].classList.toggle('on', tabs[j].getAttribute('href') === '#' + cur);
}
function req() { if (!pending) pending = raf(spy); }
addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); spy();
});

// Typing effect in the hero code block. Without JS the full code is already in the HTML.
safe(function () {
var box = document.getElementById('code');
if (!box || reduced()) return;
var L = [[['k', 'const'], ['', ' vortix = () => '], ['f', 'ship'], ['', '();']], [['c', '// sites · web apps · apps']], [['k', 'await'], ['', ' vortix.'], ['f', 'build'], ['', '('], ['s', "'seu-projeto'"], ['', ');']]];
var li = 0, si = 0, ci = 0;
function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function render() {
var h = '';
for (var i = 0; i <= li && i < L.length; i++) {
h += (i ? '<br>' : '') + '<b>' + (i + 1) + '</b>';
var segs = L[i];
for (var j = 0; j < segs.length; j++) {
if (i === li && j > si) break;
var t = (i === li && j === si) ? segs[j][1].slice(0, ci) : segs[j][1];
h += segs[j][0] ? '<span class="' + segs[j][0] + '">' + esc(t) + '</span>' : esc(t);
}
}
box.innerHTML = h + '<span class="cur"></span>';
}
function tick() {
if (li >= L.length) return;
var seg = L[li][si]; ci++;
if (ci > seg[1].length) { ci = 0; si++; if (si >= L[li].length) { si = 0; li++; render(); setTimeout(tick, li < L.length ? 380 : 0); return; } }
render(); setTimeout(tick, ci === 0 ? 0 : 28 + Math.random() * 55);
}
box.innerHTML = '<b>1</b><span class="cur"></span>'; setTimeout(tick, 500);
});
})();
