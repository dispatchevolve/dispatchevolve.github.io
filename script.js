const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('.section-anchor')];
const revealItems = [...document.querySelectorAll('.reveal')];
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('.lightbox-close');

const updateActiveNav = () => {
  const marker = window.scrollY + 90;
  let current = sections[0];

  sections.forEach((section) => {
    if (section.offsetTop <= marker) current = section;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }

  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`);
  });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('hashchange', updateActiveNav);
updateActiveNav();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);

revealItems.forEach((item) => revealObserver.observe(item));

document.querySelectorAll('[data-lightbox]').forEach((button) => {
  button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.lightbox;
    lightboxImage.alt = button.dataset.alt || '';
    lightbox.showModal();
    lightboxImage.parentElement.scrollTo(0, 0);
  });
});

const closeLightbox = () => {
  lightbox.close();
};

lightbox.addEventListener('close', () => lightboxImage.removeAttribute('src'));
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

const citation = document.querySelector('#bibtex');
const copyCitation = document.querySelector('.copy-citation');
copyCitation.hidden = false;
let resetCopyLabel;
copyCitation.addEventListener('click', async () => {
  clearTimeout(resetCopyLabel);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyCitation.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyCitation.textContent = 'Selected · Copy manually';
  }
  resetCopyLabel = setTimeout(() => { copyCitation.textContent = 'Copy BibTeX'; }, 2600);
});
