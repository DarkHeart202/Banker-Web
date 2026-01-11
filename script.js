'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const section1 = document.getElementById('section--1');
const header = document.querySelector('.header');
const tabsConatiner = document.querySelector('.operations__tab-container');
const tabs = document.querySelectorAll('.operations__tab');
const tabsContent = document.querySelectorAll('.operations__content');
const navBar = document.querySelector('.nav__links');
const nav = document.querySelector('.nav');
const sections = document.querySelectorAll('.section');
const lowImg = document.querySelectorAll('.features__img');
const slide = document.querySelectorAll('.slide');
const rightArrow = document.querySelector('.slider__btn--right');
const leftArrow = document.querySelector('.slider__btn--left');
const dotCont = document.querySelector('.dots');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
console.log(document.getElementsByTagName('button'));

header.insertAdjacentHTML(
  'beforebegin',
  `<div class="cookie-message">We use cookied for improved functionality and analytics. 
    <button class="btn--close--cookie"> Got it </button>
   </div>`
);
const btnScroll = document.querySelector('.btn--scroll-to');
const cookieMessage = document.querySelector('.cookie-message');
const btnCloseCookie = document.querySelector('.btn--close--cookie');
btnCloseCookie.addEventListener('click', () => cookieMessage.remove());
btnScroll.addEventListener('click', function () {
  console.log('clicked');
  section1.scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.btn-ol').addEventListener('click', function (e) {
  e.preventDefault();
  closeModal();
});
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  console.log(e.target);
  if (
    e.target.classList.contains('nav__link') &&
    e.target.getAttribute('href') !== '#'
  ) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
    console.log(id);
  }
});
tabsConatiner.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  if (!clicked) return;
  console.log(clicked);
  tabs.forEach(e => e.classList.remove('operations__tab--active'));
  clicked.classList.add('operations__tab--active');
  tabsContent.forEach(e => e.classList.remove('operations__content--active'));
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});

const opacityFunction = function (e) {
  const link = e.target;
  const others = link.closest('.nav').querySelectorAll('.nav__link');
  if (link.classList.contains('nav__link')) {
    others.forEach(el => (el !== link ? (el.style.opacity = this) : el));
    link.closest('.nav').querySelector('.nav__logo').style.opacity = this;
  }
};

navBar.addEventListener('mouseover', opacityFunction.bind(0.5));
navBar.addEventListener('mouseout', opacityFunction.bind(1));

const stickyNav = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) {
    nav.classList.add('sticky');
    nav.style.top = 0;
  } else nav.classList.remove('sticky');
};

const observSticky = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${nav.getBoundingClientRect().height}px`,
});
observSticky.observe(header);

const sectionCallback = function (entries, observer) {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.remove('section--hidden');
      observer.unobserve(ent.target);
    }
  });
};
const sectionObserver = new IntersectionObserver(sectionCallback, {
  root: null,
  threshold: 0.15,
});
sections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});

const removeBg = function (entries, observer) {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.src = ent.target.dataset.src;
      ent.target.addEventListener(
        'load',
        function () {
          this.classList.remove('lazy-img');
        },
        { once: true }
      );
      observer.unobserve(ent.target);
    }
  });
};
const imgObserve = new IntersectionObserver(removeBg, {
  root: null,
  threshold: 0.4,
});
lowImg.forEach(img => imgObserve.observe(img));

let current = 0;
slide.forEach((_, i) => {
  dotCont.insertAdjacentHTML(
    'beforeend',
    `<button class="dots__dot" data-slide="${i}"></button>`
  );
});
const dots = document.querySelectorAll('.dots__dot');
const activateDot = function (slide) {
  dots.forEach(d => d.classList.remove('dots__dot--active'));
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
};

const maxLength = slide.length;
const goToScroll = function (current) {
  slide.forEach((slider, i) => {
    slider.style.transform = `translateX(${100 * (i - current)}%)`;
  });
};
const nextSlide = function () {
  current < maxLength - 1 ? ++current : (current = 0);
  goToScroll(current);
  activateDot(current);
};
const prevSlide = function () {
  current === 0 ? (current = maxLength - 1) : --current;
  goToScroll(current);
  activateDot(current);
};

rightArrow.addEventListener('click', nextSlide);
leftArrow.addEventListener('click', prevSlide);
document.addEventListener('keydown', function (e) {
  e.key === 'ArrowRight' && nextSlide();
});
document.addEventListener('keydown', function (e) {
  e.key === 'ArrowLeft' && prevSlide();
});

dotCont.addEventListener('click', function (e) {
  const click = Number(e.target.dataset.slide);
  goToScroll(click);
  activateDot(click);
  console.log(click);
});
const int = function () {
  activateDot(0);
  goToScroll(0);
};
int();
