const body = document.body;
const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
const menuLinks = document.querySelectorAll('.menu-nav a');

let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('solid', y > 60);
  header.classList.toggle('hidden-up', y > 420 && y > lastY && !body.classList.contains('menu-open'));
  const doc = document.documentElement;
  const max = doc.scrollHeight - innerHeight;
  document.getElementById('progress').style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  lastY = y;
}, { passive: true });

burger.addEventListener('click', () => body.classList.toggle('menu-open'));
menuLinks.forEach(a => a.addEventListener('click', () => body.classList.remove('menu-open')));

const pre = document.getElementById('preloader');
const countEl = pre.querySelector('.pre-count');
const start = performance.now();
const DUR = 1300;
(function tickPre(now) {
  const p = Math.min((now - start) / DUR, 1);
  const eased = 1 - Math.pow(1 - p, 3);
  countEl.textContent = String(Math.round(eased * 100)).padStart(2, '0');
  if (p < 1) requestAnimationFrame(tickPre);
  else {
    pre.classList.add('done');
    setTimeout(() => body.classList.add('loaded'), 250);
    setTimeout(() => pre.remove(), 1400);
  }
})(start);

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });
  (function follow() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(follow);
  })();
  document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-on-link'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-on-link'));
  });

  document.querySelectorAll('.send-btn, .fbtn').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    el.addEventListener('mouseleave', () => (el.style.translate = ''));
  });
}

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('visible');
    io.unobserve(en.target);
  });
}, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

document.querySelectorAll('.statement, .contact-big').forEach(el => {
  const walk = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3 && child.textContent.trim()) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok.trim()) { frag.appendChild(document.createTextNode(tok)); return; }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = tok;
          frag.appendChild(s);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    });
  };
  walk(el);
  el.querySelectorAll('.w').forEach((s, i) => (s.style.setProperty('--i', i)));
});
const wordIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    wordIO.unobserve(en.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.statement, .contact-big').forEach(el => wordIO.observe(el));

const statIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / 1500, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    statIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => statIO.observe(el));

document.querySelectorAll('.strength').forEach(li => {
  const btn = li.querySelector('button');
  const panel = li.querySelector('.s-body');
  btn.addEventListener('click', () => {
    const open = li.classList.toggle('open');
    panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '';
  });
});

const works = document.querySelectorAll('.work');
document.querySelectorAll('.fbtn').forEach(btn =>
  btn.addEventListener('click', () => {
    document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    works.forEach(w => {
      const show = cat === 'all' || w.dataset.cat === cat;
      w.classList.toggle('hide', !show);
      if (show) {
        w.classList.remove('visible');
        void w.offsetWidth;
        w.classList.add('visible');
      }
    });
  })
);

const cform = document.getElementById('cform');
const okMsg = document.getElementById('form-ok');
cform.addEventListener('submit', e => {
  e.preventDefault();
  okMsg.classList.add('show');
  cform.reset();
  setTimeout(() => okMsg.classList.remove('show'), 4000);
});
