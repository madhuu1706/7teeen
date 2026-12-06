const C = window.SEVENTEEN;
const waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;

// generic WhatsApp links
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = waLink(a.dataset.msg || "Hi 7Teeen, I'd like to know more about your merchandise.");
  a.target = '_blank'; a.rel = 'noopener';
});
// contact details
document.querySelectorAll('.wad').forEach(e => e.textContent = C.whatsappDisplay);
document.querySelectorAll('.igl').forEach(a => { a.href = C.instagram; a.textContent = 'Instagram: ' + C.instagramHandle; });
// Team Clutches Instagram (set in config.js -> clutchesInstagram)
const cl = document.getElementById('clutches');
if (cl && C.clutchesInstagram) { cl.href = C.clutchesInstagram; cl.textContent = '@' + C.clutchesInstagram.split('/').filter(Boolean).pop() + ' ↗'; cl.hidden = false; }

// count-up numbers
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const to = +e.target.dataset.count, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 1600); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// mobile nav
const burger = document.querySelector('.burger'), links = document.querySelector('.links');
if (burger) {
  burger.onclick = () => links.classList.toggle('open');
  links.querySelectorAll('a').forEach(a => a.onclick = () => links.classList.remove('open'));
}

// galleries
const fill = (id, prefix, n, alt) => {
  const el = document.getElementById(id); if (!el) return;
  for (let i = 1; i <= n; i++) {
    const im = new Image(); im.src = `assets/${prefix}${i}.jpg`; im.loading = 'lazy'; im.alt = `${alt} ${i}`;
    el.appendChild(im);
  }
};
fill('reviews-grid', 'reviews/r', 16, '7Teeen client review');

// lightbox
const lb = document.getElementById('lb');
if (lb) {
  document.addEventListener('click', e => {
    if (e.target.matches('.carousel img,.reviews img,[data-zoom]')) {
      lb.querySelector('img').src = e.target.src; lb.classList.add('on');
    } else if (lb.contains(e.target)) lb.classList.remove('on');
  });
  document.addEventListener('keydown', e => e.key === 'Escape' && lb.classList.remove('on'));
}

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// product page
const form = document.getElementById('order');
if (form) {
  const P = C.product, fmt = n => '₹' + n.toLocaleString('en-IN');
  let qty = 1;
  const $ = s => form.querySelector(s);
  const qEl = document.getElementById('q'), tEl = document.getElementById('total'), err = document.getElementById('err');
  const size = () => (form.querySelector('input[name=size]:checked') || {}).value;
  const del = () => form.querySelector('input[name=delivery]:checked').value;
  const sx = () => (P.sizeExtra && P.sizeExtra[size()]) || 0;
  const calc = () => (P.price + sx() + (del() === 'air' ? P.airExtra : 0)) * qty;
  const upd = () => { document.getElementById('pprice').textContent = fmt(P.price + sx()); qEl.textContent = qty; tEl.textContent = fmt(calc()); err.textContent = ''; };
  form.addEventListener('change', upd);
  document.getElementById('minus').onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  document.getElementById('plus').onclick = () => { qty = Math.min(20, qty + 1); upd(); };
  upd();
  document.getElementById('go').onclick = () => {
    if (!size()) { err.textContent = 'Please choose a size.'; return; }
    const air = del() === 'air';
    const msg = [
      `Hi 7Teeen! I'd like to order:`, ``,
      `*${P.name}*`,
      `Size: ${size()}${sx() ? ' (+' + fmt(sx()) + ' per piece)' : ''}`,
      `Quantity: ${qty}`,
      `Delivery: ${air ? 'Air delivery (+' + fmt(P.airExtra) + ' per piece)' : 'Standard delivery (Free)'}`,
      `Total: *${fmt(calc())}*`, ``,
      `Name:`, `Delivery address & pincode:`, `Phone:`
    ].join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  };
  // gallery
  const main = document.getElementById('mainimg');
  document.querySelectorAll('.thumbs button').forEach(b => b.onclick = () => {
    main.src = b.dataset.src;
    document.querySelectorAll('.thumbs button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  });
  document.getElementById('sizelink').onclick = () => document.getElementById('sizechart').scrollIntoView({ behavior: 'smooth' });
}

// autoplay videos (muted) only while on screen
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { v.muted = true; const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause();
}), { threshold: .5 });
document.querySelectorAll('.vids video').forEach(v => vio.observe(v));