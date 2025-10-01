// populate year
document.getElementById('year').textContent = new Date().getFullYear();

// typed name animation
const nameEl = document.getElementById('typed-name');
const names = ['Syed Zaid Ahmed A'];
let ni = 0, ci = 0;

function typeLoop() {
    const current = names[ni];
    if (ci <= current.length) {
        nameEl.textContent = current.slice(0, ci);
        ci++;
        setTimeout(typeLoop, 70);
    } else {
        setTimeout(() => { ci = 0; ni = (ni + 1) % names.length; typeLoop(); }, 1200);
    }
}
typeLoop();

// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            const headerOffset = document.querySelector('header').offsetHeight;
            const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// particles.js config
particlesJS('particles-js', {
    particles: {
        number: { value: 120, density: { enable: true, value_area: 1000 } },
        color: { value: ["#ffffff", "#9c7cff", "#ff4df0"] },
        shape: { type: "circle" },
        opacity: { value: 0.8, random: true },
        size: { value: 2, random: true },
        move: { enable: true, speed: 1, direction: "none", out_mode: "out" }
    },
    interactivity: {
        events: { onhover: { enable: true, mode: "grab" } },
        modes: { grab: { distance: 200, line_linked: { opacity: 0.5 } } }
    },
    retina_detect: true
});

// reduce particles on small screens
function adaptiveParticles() {
    const w = window.innerWidth || document.documentElement.clientWidth;
    if (w < 480) {
        window.pJSDom && window.pJSDom[0] && (window.pJSDom[0].pJS.particles.number.value = 20);
    }
}
adaptiveParticles();
window.addEventListener('resize', adaptiveParticles);
