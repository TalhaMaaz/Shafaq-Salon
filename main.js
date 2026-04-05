/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

/* ─── DATE MIN ─── */
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

/* ─── FORM SUBMIT ─── */
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  this.style.display = 'none';
  document.getElementById('bookingSuccess').style.display = 'block';
});

/* ─── SCROLL PROGRESS BAR ─── */
const bar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  bar.style.width = pct + '%';
});

/* ─── CUSTOM CURSOR ─── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

/* ─── GOLD PARTICLE SYSTEM ─── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  const hero = canvas.parentElement;
  W = canvas.width  = hero.offsetWidth;
  H = canvas.height = hero.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

function rand(a, b) { return a + Math.random() * (b - a); }

for (let i = 0; i < 55; i++) {
  particles.push({
    x: rand(0, W), y: rand(0, H),
    r: rand(0.5, 1.8),
    vx: rand(-0.15, 0.15),
    vy: rand(-0.35, -0.08),
    alpha: rand(0.1, 0.55),
    flicker: rand(0, Math.PI * 2)
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.flicker += 0.025;
    const a = p.alpha * (0.7 + 0.3 * Math.sin(p.flicker));
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${a})`;
    ctx.fill();
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -4) { p.y = H + 4; p.x = rand(0, W); }
    if (p.x < -4) p.x = W + 4;
    if (p.x > W + 4) p.x = -4;
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();
