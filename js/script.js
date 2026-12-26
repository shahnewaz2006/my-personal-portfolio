// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));
// Typewriter Text Animation
const roles = [
    'Web Developer',
    'Software Developer',
    'Technology Learner',
    'Junior Software Engineer'
];
const typingText = document.getElementById('typingText');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typeEffect() {
    const currentText = roles[roleIndex];
    typingText.textContent = currentText.substring(0, charIndex);
    let speed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentText.length) {
        speed = 1500;
        isDeleting = true;
    }
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }
    else {
        charIndex += isDeleting ? -1 : 1;
    }
    setTimeout(typeEffect, speed);
}
typingText.textContent = '';
typeEffect();
// Project Category Filter with Dynamic Serial Number
const filterButtons = document.querySelectorAll('.filter-btn');
const projectRows = document.querySelectorAll('.project-row');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;
        // Active Button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');
        // Filter and Renumber Projects
        let serialNumber = 1;
        projectRows.forEach(project => {
            const category = project.dataset.category;
            const number = project.querySelector('.project-number');
            if (selectedCategory === 'all' ||
                category === selectedCategory) {
                project.hidden = false;
                // Update Serial Number
                number.textContent = String(serialNumber).padStart(2, '0');
                serialNumber++;
            } else {
                project.hidden = true;
            }
        });
    });
});
// Theme switch (saved for the current browser)
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light');
function updateThemeButton() {
    const light = document.body.classList.contains('light');
    themeToggle.innerHTML = light ? '<i class="fa-solid fa-moon"></i> Dark Mode' : '<i class="fa-solid fa-sun"></i> Light Mode';
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
    updateThemeButton();
});
// Scroll progress, active navigation and back-to-top button
const progress = document.getElementById('scrollProgress');
const backTop = document.getElementById('backTop');
const sections = [...document.querySelectorAll('main section[id]')];
window.addEventListener('scroll', () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    backTop.classList.toggle('show', window.scrollY > 450);
    let current = 'home';
    sections.forEach(section => { if (window.scrollY >= section.offsetTop - 150) current = section.id; });
    mainNav.querySelectorAll('a[href^="#"]').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
// Contact form uses the visitor's email app; no backend or data storage required.
document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get('subject'));
    const body = encodeURIComponent(`Name: ${form.get('name')}\n\n${form.get('message')}`);
    window.location.href = `mailto:shahnewaz2006s@gmail.com?subject=${subject}&body=${body}`;
    document.getElementById('formNote').textContent = 'Your email app should open with the message ready. Replace shahnewaz2006s@gmail.com in index.html with your real email.';
});
document.getElementById('year').textContent = new Date().getFullYear();
// Statistics Counter Animation
const statCards = document.querySelectorAll('.stat-card');
const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const counter = card.querySelector('.counter');
        if (counter) {
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || '';
            const duration = 1800;
            if (window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches) {
                counter.textContent = target + suffix;
            } else {
                let startTime = null;
                function animateCounter(timestamp) {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min(
                        (timestamp - startTime) / duration, 1
                    );
                    const ease = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(target * ease);
                    counter.textContent = current + suffix;
                    if (progress < 1) {
                        requestAnimationFrame(animateCounter);
                    } else {
                        counter.textContent = target + suffix;
                    }
                }
                counter.textContent = '0' + suffix;
                requestAnimationFrame(animateCounter);
            }
        }
        observer.unobserve(card);
    });
}, {
    threshold: 0.3
});
// Observe Statistics Cards
statCards.forEach(card => {
    statObserver.observe(card);
});
/* Skills Circular Progress Animation */
const skills = document.querySelectorAll('.skill');
const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const skill = entry.target;
        const ring = skill.querySelector('.skill-ring');
        const percentage = ring.querySelector('span');
        const target = Number(skill.dataset.level);
        const duration = 1800;
        let startTime = null;
        function animateSkill(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min(
                (timestamp - startTime) / duration, 1
            );
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * ease);
            ring.style.setProperty('--level', current + '%');
            percentage.textContent = current + '%';
            if (progress < 1) {
                requestAnimationFrame(animateSkill);
            } else {
                ring.style.setProperty('--level', target + '%');
                percentage.textContent = target + '%';
            }
        }
        if (window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) {
            ring.style.setProperty('--level', target + '%');
            percentage.textContent = target + '%';
        } else {
            requestAnimationFrame(animateSkill);
        }
        observer.unobserve(skill);
    });
}, {
    threshold: 0.4
});
skills.forEach(skill => {
    skillObserver.observe(skill);
});
// Custom Mouse Cursor
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (cursorDot && cursorRing &&
    window.matchMedia("(pointer: fine)").matches) {

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";

        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        cursorRing.style.left = ringX + "px";
        cursorRing.style.top = ringY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Click: Ring expands
    document.addEventListener("mousedown", () => {
        cursorRing.classList.add("active");
    });

    document.addEventListener("mouseup", () => {
        cursorRing.classList.remove("active");
    });

    // Hover: Ring expands
    document.querySelectorAll("a, button").forEach(element => {
        element.addEventListener("mouseenter", () => {
            cursorRing.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            cursorRing.classList.remove("hover");
        });
    });
}
