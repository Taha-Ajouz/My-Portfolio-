// SCROLL UP BUTTON
const scrollUpBtn = document.getElementById('scrollUp');

// Show or hide button on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollUpBtn.classList.add('show');
  } else {
    scrollUpBtn.classList.remove('show');
  }
});

// Smooth scroll to top on click
scrollUpBtn.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
