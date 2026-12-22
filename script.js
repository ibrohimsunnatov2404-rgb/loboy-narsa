const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');
const links = nav.querySelectorAll('a');

function menu(open) {
  nav.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));

// Bosilgan menyu faol bo'ladi
links.forEach(link => link.addEventListener('click', () => {
  links.forEach(l => l.classList.remove('active'));
  link.classList.add('active');
  menu(false);
}));

// Tugma bosilganda to'lqin effekti
document.querySelectorAll('.btn').forEach(btn => btn.addEventListener('click', e => {
  const box = btn.getBoundingClientRect();
  const size = Math.max(box.width, box.height);
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - box.left - size / 2}px;top:${e.clientY - box.top - size / 2}px`;
  btn.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove());
}));
