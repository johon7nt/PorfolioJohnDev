/*
 * Efecto "ScrollStack" de React Bits (reactbits.dev), portado sin React.
 * Cada proyecto se fija arriba con position: sticky y se achica a medida
 * que los siguientes se apilan encima.
 */
(function initScrollStack() {
    const list = document.getElementById('proj-blocks');
    if (!list) return;
    const cards = Array.from(list.querySelectorAll('.pblock'));
    const TOP = 84;        // px: dónde se fija la primera card
    const DISTANCE = 18;   // px: escalón entre cards
    const SCALE = 0.05;    // cuánto se achica por cada card encima
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    function update() {
        ticking = false;
        if (!list.classList.contains('is-stacking') || reduce) {
            cards.forEach((card) => { card.style.transform = ''; });
            return;
        }
        // progreso (0 a 1) de cada card en llegar a su lugar
        const travel = window.innerHeight * 0.6;
        const progress = cards.map((card, i) =>
            Math.max(0, Math.min(1, 1 - (card.getBoundingClientRect().top - (TOP + i * DISTANCE)) / travel)));
        cards.forEach((card, i) => {
            const depth = progress.slice(i + 1).reduce((a, b) => a + b, 0);
            card.style.transform = depth ? `scale(${(1 - depth * SCALE).toFixed(4)})` : '';
        });
    }

    // Solo se apila si cada card entra entera en la pantalla
    function measure() {
        const fits = cards.every((card, i) => card.offsetHeight + TOP + i * DISTANCE <= window.innerHeight);
        list.classList.toggle('is-stacking', fits);
        cards.forEach((card, i) => {
            card.style.top = fits ? `${TOP + i * DISTANCE}px` : '';
            // así todas se sueltan juntas al terminar la sección
            card.style.marginBottom = fits ? `${(cards.length - 1 - i) * DISTANCE}px` : '';
        });
        update();
    }

    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure);
    new ResizeObserver(measure).observe(list);
    measure();
})();
