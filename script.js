// Simple Form Submission Alert
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('wellcome igu shegiya.');
    this.reset();
});

// Smooth reveal animation on scroll (optional)
window.addEventListener('scroll', () => {
    let navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#1a0a2e';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.2)';
    }
});