const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('[data-nav]');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
const form = document.querySelector('#joinForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('.success').hidden = false;
  });
}
