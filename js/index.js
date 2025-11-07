document.addEventListener('DOMContentLoaded', () => {
    const btnToggle = document.getElementById('btn-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const emailInput = document.getElementById('email');
    const form = document.getElementById('form-subscribe');
    const statusEl = document.getElementById('subscribe-status');

    /* ===== Sidebar ===== */
    function openSidebar() {
        sidebar.classList.remove('closed');
        sidebar.classList.add('open');
        overlay.classList.add('active');
        overlay.removeAttribute('aria-hidden');
        btnToggle.classList.add('open');
        btnToggle.setAttribute('aria-expanded', 'true');
    }
    function closeSidebar() {
        sidebar.classList.remove('open');
        sidebar.classList.add('closed');
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        btnToggle.classList.remove('open');
        btnToggle.setAttribute('aria-expanded', 'false');
    }

    btnToggle.addEventListener('click', () => {
        if (sidebar.classList.contains('open')) closeSidebar();
        else openSidebar();
    });
    overlay.addEventListener('click', closeSidebar);
    navLinks.forEach(l => l.addEventListener('click', closeSidebar));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
    });
    closeSidebar(); // inicio cerrado

    /* ===== Suscripción (validación simple + confirmación accesible) ===== */
        form.addEventListener('submit', (e) => {
        e.preventDefault();
        statusEl.textContent = '';

        const email = (emailInput.value || '').trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailOk) {
        statusEl.textContent = 'Por favor, ingresa un correo válido.';
        emailInput.focus();
        return;
    }

    statusEl.textContent = '¡Gracias! Te hemos suscrito correctamente.';
    form.reset();
    });
});
