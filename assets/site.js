document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const open = document.getElementById('nav').classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Work filters
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(b => b.setAttribute('aria-pressed', b === button));
  const filter = button.dataset.filter;
  document.querySelectorAll('.work').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.cat !== filter;
  });
}));

// Sliders
document.querySelectorAll('.slider').forEach(slider => {
  const track = slider.querySelector('.track');
  const output = slider.querySelector('output');
  const count = track.children.length;
  const index = () => Math.round(track.scrollLeft / track.clientWidth);
  slider.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    const next = (index() + Number(button.dataset.step) + count) % count;
    track.scrollTo({ left: next * track.clientWidth });
  }));
  track.addEventListener('scroll', () => { output.textContent = `${index() + 1} / ${count}`; });
});

// Image viewer for the work grid
const links = [...document.querySelectorAll('[data-zoom]')];
if (links.length) {
  const dialog = document.createElement('dialog');
  dialog.innerHTML = '<img alt=""><div><button type="button" data-go="-1">Previous</button><span></span><button type="button" data-go="1">Next</button><button type="button" data-close>Close</button></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('span');
  let visible = [];
  let current = 0;
  const show = i => {
    current = (i + visible.length) % visible.length;
    image.src = visible[current].href;
    image.alt = caption.textContent = visible[current].dataset.caption;
  };
  links.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    visible = links.filter(l => !l.closest('.work').hidden);
    show(visible.indexOf(link));
    dialog.showModal();
  }));
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.hasAttribute('data-close')) dialog.close();
    else if (event.target.dataset.go) show(current + Number(event.target.dataset.go));
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
