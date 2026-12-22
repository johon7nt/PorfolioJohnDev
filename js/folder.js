/*
 * Carpeta interactiva de servicios, inspirada en el componente "Folder"
 * de React Bits (reactbits.dev), hecha sin React.
 * Al abrirla, las tarjetas salen de la carpeta a tamaño completo.
 */
(function initFolder() {
    const root = document.getElementById('svc-folder');
    if (!root) return;
    const button = root.querySelector('.folder');
    const area = root.querySelector('.folder-cards');
    const grid = root.querySelector('.folder-grid');
    const items = Array.from(grid.children);
    const hint = root.querySelector('.folder-hint');

    // Desde dónde sale cada tarjeta: el centro de la carpeta
    function measure() {
        const open = root.classList.contains('is-open');
        items.forEach((item) => {
            const dx = grid.offsetWidth / 2 - (item.offsetLeft - grid.offsetLeft + item.offsetWidth / 2);
            const dy = grid.offsetHeight - (item.offsetTop - grid.offsetTop + item.offsetHeight / 2) + 90;
            item.style.setProperty('--from-x', `${dx}px`);
            item.style.setProperty('--from-y', `${open ? dy : dy - grid.offsetHeight}px`);
        });
        area.style.height = open ? `${grid.offsetHeight}px` : '0px';
    }

    function toggle() {
        const open = !root.classList.contains('is-open');
        root.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', String(open));
        const key = open ? 'folder-close' : 'folder-open';
        hint.dataset.i18n = key;
        hint.textContent = TRANSLATIONS[window.currentLang || 'es'][key];
        measure();
        // al abrir, acompaña la página para que se vean las tarjetas
        if (open) {
            const top = root.getBoundingClientRect().top + window.scrollY - 96;
            if (top > window.scrollY) window.scrollTo({ top, behavior: "smooth" });
        }
    }

    button.addEventListener('click', toggle);
    new ResizeObserver(measure).observe(grid);
    measure();

    // Las tarjetas se inclinan hacia el cursor
    if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        grid.querySelectorAll('.service-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(900px) translate(${px * 10}px, ${py * 10 - 8}px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg)`;
            });
            card.addEventListener('pointerleave', () => { card.style.transform = ''; });
        });
    }
})();
