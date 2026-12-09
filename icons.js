/* Inline SVG icon set (no emoji anywhere in the UI). */
const P = {
  whatsapp: 'M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.04 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88M20.5 3.49A11.8 11.8 0 0 0 12.05 0C5.54 0 .24 5.3.24 11.82c0 2.08.54 4.12 1.57 5.92L.14 24l6.4-1.68a11.8 11.8 0 0 0 5.5 1.4h.01c6.51 0 11.81-5.3 11.81-11.82 0-3.16-1.23-6.13-3.36-8.41',
  telegram: 'M21.9 4.4 19 19.1c-.21 1-.78 1.24-1.58.77l-4.38-3.23-2.11 2.03c-.23.24-.43.43-.88.43l.31-4.5 8.19-7.4c.36-.32-.08-.5-.56-.18L7.6 13.66 3.24 12.3c-.95-.3-1-.95.2-1.4l17.05-6.57c.79-.3 1.48.19 1.41.07',
  youtube: 'M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.9 24 12 24 12s0-3.9-.5-5.8M9.6 15.6V8.4l6.27 3.6z',
  tiktok: 'M19.6 6.7a4.8 4.8 0 0 1-3.46-4.6H12.6v13.9a2.9 2.9 0 1 1-2-2.75V9.6a6.44 6.44 0 1 0 5.54 6.4V8.6a8.3 8.3 0 0 0 4.7 1.44V6.56a4.8 4.8 0 0 1-1.24.14',
  facebook: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07',
  instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0m0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84m0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99m7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0',
};
function brandIcon(cat, cls) {
  const c = 'class="' + (cls || 'ic') + '"';
  const stroke = (inner) => `<svg ${c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  switch (cat) {
    case 'WhatsApp Group': case 'WhatsApp Channel': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.whatsapp}"/></svg>`;
    case 'Telegram': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.telegram}"/></svg>`;
    case 'YouTube': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.youtube}"/></svg>`;
    case 'TikTok': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.tiktok}"/></svg>`;
    case 'Instagram': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.instagram}"/></svg>`;
    case 'Facebook': return `<svg ${c} viewBox="0 0 24 24" fill="currentColor"><path d="${P.facebook}"/></svg>`;
    case 'Website': return stroke('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>');
    default: return stroke('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>');
  }
}
const I = {
  link: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  search: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  menu: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  star: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5 14.9 8.6 21.6 9.5 16.7 14.2 17.9 20.9 12 17.7 6.1 20.9 7.3 14.2 2.4 9.5 9.1 8.6z"/></svg>',
  bolt: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg>',
  shield: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4"/></svg>',
  clock: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  arrow: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  ext: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',
  spark: '<svg class="spark" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c.9 5.8 2.9 8.9 11 11-8.1 2.1-10.1 5.2-11 11C11.1 17.2 9.1 14.1 1 12 9.1 9.9 11.1 6.8 12 1z"/></svg>',
  copy: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  wallet: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>',
  upload: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>',
  chart: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  back: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
};
function toggleMenu(btn) {
  const mm = document.getElementById('mm');
  const open = mm.classList.toggle('open');
  if (btn) btn.innerHTML = open ? I.x : I.menu;
}
function closeMenu() {
  const mm = document.getElementById('mm');
  if (mm && mm.classList.contains('open')) {
    mm.classList.remove('open');
    const b = document.getElementById('burgerBtn');
    if (b) b.innerHTML = I.menu;
  }
}
/* Comfortable custom smooth scroll (~0.9s, eased) for same-page section links;
   also closes the mobile menu the moment a menu link is tapped. */
function smoothScrollTo(el) {
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, y); return; }
  const start = window.scrollY, dist = y - start, t0 = performance.now(), dur = 900;
  function frame(t) {
    const p = Math.min(1, (t - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    window.scrollTo(0, start + dist * e);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const hi = href.indexOf('#');
  if (hi < 0) return;
  const path = href.slice(0, hi), hash = href.slice(hi + 1);
  if (!hash) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const samePage = path === '' || path === here || (path.endsWith('index.html') && (here === 'index.html' || here === ''));
  if (!samePage) return;
  const el = document.getElementById(hash);
  if (!el) return;
  e.preventDefault();
  closeMenu();
  try { history.pushState(null, '', '#' + hash); } catch { }
  smoothScrollTo(el);
});
document.addEventListener('DOMContentLoaded', () => { if (typeof revealInit === 'function') revealInit(); });
/* Visitor beacon — powers the admin Traffic tab (online now / page views). */
try {
  if (!/admin\.html/.test(location.pathname)) {
    let sid = sessionStorage.getItem('lh-sid');
    if (!sid) { sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('lh-sid', sid); }
    fetch('https://tallu-broq-api.vercel.app/api/linkhub', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'track', page: location.pathname.split('/').pop() || 'index.html', sid }), keepalive: true }).catch(() => {});
  }
} catch (e) {}
function logoHTML(l, apiBase) {
  const init = (l.title || 'L').trim().charAt(0).toUpperCase();
  if (l.logo && l.logo.startsWith('logo:')) return `<img class="logo" src="${apiBase}?logo=${l.id}" alt="" loading="lazy" onerror="this.outerHTML='<div class=\\'fb\\'>${init}</div>'">`;
  if (l.logo) return `<img class="logo" src="${l.logo}" alt="" loading="lazy" onerror="this.outerHTML='<div class=\\'fb\\'>${init}</div>'">`;
  return `<div class="fb">${init}</div>`;
}
function miniLogoHTML(l, apiBase) {
  const init = (l.title || 'L').trim().charAt(0).toUpperCase();
  if (l.logo && l.logo.startsWith('logo:')) return `<img src="${apiBase}?logo=${l.id}" alt="" loading="lazy" onerror="this.outerHTML='<div class=\\'fb\\'>${init}</div>'">`;
  if (l.logo) return `<img src="${l.logo}" alt="" loading="lazy" onerror="this.outerHTML='<div class=\\'fb\\'>${init}</div>'">`;
  return `<div class="fb">${init}</div>`;
}
const NAV = (active) => `
<nav><div class="wrap nav">
  <a class="logo" href="index.html"><img class="brandimg" src="logo.png" alt="SIGMA LinkHub"></a>
  <div class="navlinks">
    <a href="index.html#featured" class="${active === 'featured' ? 'on' : ''}">Featured</a>
    <a href="index.html#directory" class="${active === 'directory' ? 'on' : ''}">Directory</a>
    <a href="index.html#pricing" class="${active === 'pricing' ? 'on' : ''}">Pricing</a>
    <a href="free-ai-tools.html">Free AI Tools</a>
    <a href="submit.html" class="${active === 'submit' ? 'on' : ''}">Submit</a>
  </div>
  <div class="navcta">
    <button class="burger" id="burgerBtn" onclick="toggleMenu(this)" aria-label="Menu">${I.menu}</button>
  </div>
</div>
<div class="mmenu" id="mm">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:2px 4px 10px">
    <b style="font-family:'Space Grotesk'">Menu</b>
    <button onclick="toggleMenu(document.getElementById('burgerBtn'))" aria-label="Close menu" style="background:rgba(255,255,255,.06);border:1px solid var(--line2);border-radius:9px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;color:var(--txt);cursor:pointer">${I.x}</button>
  </div>
  <a href="index.html#featured">Featured</a>
  <a href="index.html#directory">Directory</a>
  <a href="index.html#pricing">Pricing</a>
  <a href="free-ai-tools.html">Free AI Tools</a>
  <a href="submit.html">Submit Your Link — Free</a>
  <a href="checkout.html">Paid Promotion</a>
</div></nav>`;
const FOOT = `<footer><div class="wrap frow">
  <a class="logo" href="index.html"><img class="brandimg foot" src="logo.png" alt="SIGMA LinkHub"></a>
  <span>Free listings, reviewed by hand. Featured placements are paid.</span>
  <span style="display:flex;gap:16px;flex-wrap:wrap"><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms</a><a href="submit.html">Submit</a></span>
  <span>© 2026 SIGMA LinkHub</span>
</div>
<div class="wrap" style="display:flex;gap:9px 18px;flex-wrap:wrap;align-items:center;margin-top:18px;padding-top:18px;border-top:1px solid var(--line2)">
  <b style="color:var(--txt)">Popular Pages:</b>
  <a href="new-whatsapp-group-links.html">New WhatsApp Group Links</a>
  <a href="best-whatsapp-group-links.html">Best WhatsApp Group Links</a>
  <a href="pakistan-whatsapp-group-links.html">Pakistan WhatsApp Group Links</a>
  <a href="jobs-whatsapp-group-links.html">Jobs WhatsApp Group Links</a>
  <a href="islamic-whatsapp-group-links.html">Islamic WhatsApp Group Links</a>
  <a href="free-ai-tools.html">Free AI Tools</a>
  <a href="best-free-ai-image-generators.html">Best Free AI Image Generators</a>
  <a href="free-ai-writing-tools.html">Free AI Writing Tools</a>
  <a href="how-to-grow-whatsapp-channel.html">How to Grow a WhatsApp Channel</a>
</div></footer>`;
function mountChrome(active) {
  document.getElementById('chrome-nav').innerHTML = NAV(active);
  document.getElementById('chrome-foot').innerHTML = FOOT;
}
function revealInit() {
  const ro = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; ro.observe(el); });
}
