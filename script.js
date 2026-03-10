// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '1rem 4rem';
        header.style.background = 'rgba(15, 17, 21, 0.85)';
    } else {
        header.style.padding = '1.5rem 4rem';
        header.style.background = 'rgba(26, 29, 36, 0.6)';
    }
});

// Reveal on scroll
const revealElements = document.querySelectorAll('.feature-card, .design-content, .design-visual');
revealElements.forEach(el => el.classList.add('reveal'));

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});
