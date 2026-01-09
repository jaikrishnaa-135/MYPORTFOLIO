console.log('Portfolio Loaded');

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Select elements to animate
const revealElements = document.querySelectorAll('.project-item, .hero-sub, .section-title, .contact-details');
revealElements.forEach(el => {
    el.classList.add('reveal'); // Add base reveal class
    observer.observe(el);
});

// Parallax/Movement effect for Stickers on mouse move (Desktop only)
if (window.innerWidth > 1024) {
    const stickerSection = document.querySelector('.sticker-grid');
    const stickers = document.querySelectorAll('.sticker');

    stickerSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 1) / 100;
        const y = (window.innerHeight - e.pageY * 1) / 100;

        stickers.forEach((sticker, index) => {
            const speed = (index + 1) * 0.5;
            const rotate = sticker.classList.contains('rotate-left') ? -5 : 5;
            sticker.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${rotate}deg)`;
        });
    });

    // Reset on mouse leave
    stickerSection.addEventListener('mouseleave', () => {
        stickers.forEach(sticker => {
            const rotate = sticker.classList.contains('rotate-left') ? -5 : 5;
            sticker.style.transform = `rotate(${rotate}deg)`;
        });
    });
}
