// Set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Active nav pill on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (window.scrollY >= top) {
            current = sec.getAttribute('id');
        }
    });

    navItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
    });
});

// Smooth Scroll Reveal
const revealTargets = document.querySelectorAll(
    '.hero-center, .folder-card, .about-bio, .about-photo, .skill-box, .tl-item, .port-card, .bento-left, .bento-right'
);

revealTargets.forEach((el) => el.classList.add('reveal-up'));

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// Lightbox for portfolio images
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

if (lightbox && lightboxImg && lightboxCaption && lightboxClose) {
    document.querySelectorAll('.port-img-wrap img').forEach((img) => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = img.alt;
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });
}
