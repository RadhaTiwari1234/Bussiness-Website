
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('show');
}

// Close mobile menu after clicking a link
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('show');
    });
});

// Contact form demo
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const formMessage = document.getElementById('formMessage');

        formMessage.textContent =
            `Thank you, ${name}! Your message has been recorded for this demo.`;

        contactForm.reset();
    });
}
