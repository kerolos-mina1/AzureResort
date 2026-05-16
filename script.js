// ── Navbar ────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ── Parallax hero ─────────────────────────────────────
const heroParallax = document.getElementById('heroParallax');
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
        heroParallax.style.transform = `translateY(${y * 0.35}px)`;
    }
}, { passive: true });

// ── Hamburger ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
});
document.querySelectorAll('.mlink').forEach(l => l.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
}));

// ── Scroll reveal ─────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 110);
        io.unobserve(entry.target);
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => io.observe(el));

// ── Active nav link ───────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(l => { l.style.color = l.getAttribute('href') === `#${current}` ? 'var(--gold)' : ''; });
}, { passive: true });

// ── Booking form ──────────────────────────────────────
document.getElementById('bookBtn').addEventListener('click', () => {
    const name = document.getElementById('b-name').value.trim();
    const email = document.getElementById('b-email').value.trim();
    const cin = document.getElementById('b-cin').value;
    const cout = document.getElementById('b-cout').value;
    const room = document.getElementById('b-room').value;
    if (!name || !email || !cin || !cout || !room) {
        alert('Please fill in your name, email, dates, and room type.');
        return;
    }
    if (cin >= cout) {
        alert('Check-out date must be after check-in date.');
        return;
    }
    const btn = document.getElementById('bookBtn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
    setTimeout(() => {
        btn.style.display = 'none';
        document.getElementById('bookOk').classList.add('show');
    }, 1500);
});

// ── Set min dates for check-in/out ────────────────────
const today = new Date().toISOString().split('T')[0];
document.getElementById('b-cin').min = today;
document.getElementById('b-cout').min = today;
document.getElementById('b-cin').addEventListener('change', function () {
    document.getElementById('b-cout').min = this.value;
});