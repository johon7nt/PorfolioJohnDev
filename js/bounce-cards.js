/*
 * "BounceCards" de React Bits (reactbits.dev), portado sin React.
 * Las tarjetas entran con rebote en abanico; al pasar el cursor (o tocar)
 * la elegida se endereza y las vecinas se corren.
 * Original: github.com/DavidHDev/react-bits (MIT + Commons Clause).
 */
(function initBounceCards() {
    const root = document.getElementById('stack-cards');
    if (!root) return;
    const cards = Array.from(root.children);
    const PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35];
    const ROTATION = 9, STAGGER = 0.06, BOUNCINESS = 0.6, HOVER_SCALE = 1.1;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bodies = cards.map(() => ({ x: 0, y: 0, r: 0, s: reduce ? 1 : 0, vx: 0, vy: 0, vr: 0, vs: 0 }));
    let slots = [], size = 160, perRow = 8, hovered = -1, shownAt = reduce ? 0 : null, raf = 0, last = 0;

    function layout() {
        const width = root.clientWidth;
        perRow = width >= 860 ? 8 : width >= 480 ? 4 : 2;
        size = Math.min(perRow === 2 ? 160 : 180, (width - 44) / (1 + (perRow - 1) * 0.84));
        const step = size * 0.84;
        const rows = Math.ceil(cards.length / perRow);
        const rowHeight = size * 1.2 + 22;
        root.style.height = `${rows * rowHeight + 30}px`;
        root.style.setProperty('--size', `${size}px`);
        slots = cards.map((_, i) => ({
            x: ((i % perRow) - (perRow - 1) / 2) * step,
            y: (Math.floor(i / perRow) - (rows - 1) / 2) * rowHeight,
            r: ROTATION * PATTERN[i % PATTERN.length],
        }));
        bodies.forEach((b, i) => Object.assign(b, { x: slots[i].x, y: slots[i].y, r: slots[i].r }));
        draw();
        wake();
    }

    function draw() {
        cards.forEach((card, i) => {
            const b = bodies[i];
            card.style.transform = `translate(-50%, -50%) translate(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px) rotate(${b.r.toFixed(2)}deg) scale(${Math.max(0, b.s).toFixed(3)})`;
        });
    }

    // resorte amortiguado
    function spring(b, key, velocity, target, stiffness, damping, h) {
        b[velocity] += ((target - b[key]) * stiffness - b[velocity] * damping) * h;
        b[key] += b[velocity] * h;
    }

    function frame(now) {
        raf = 0;
        const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
        last = now;
        const steps = Math.ceil(dt * 240);
        const popDamping = 2 * (1 - 0.85 * BOUNCINESS) * Math.sqrt(170);
        const moveDamping = 2 * 0.72 * Math.sqrt(210);
        let moving = false;
        bodies.forEach((b, i) => {
            const slot = slots[i];
            const appeared = shownAt !== null && (reduce || (now - shownAt) / 1000 >= i * STAGGER);
            const t = { x: slot.x, y: slot.y, r: slot.r, s: appeared ? 1 : 0 };
            const sameRow = hovered >= 0 && Math.floor(i / perRow) === Math.floor(hovered / perRow);
            if (appeared && i === hovered) Object.assign(t, { y: slot.y - size * 0.06, r: 0, s: HOVER_SCALE });
            else if (appeared && sameRow) t.x += Math.sign(i - hovered) * size * (perRow === 2 ? 0.06 : 0.17);
            for (let k = 0; k < steps; k++) {
                const h = dt / steps;
                spring(b, 'x', 'vx', t.x, 210, moveDamping, h);
                spring(b, 'y', 'vy', t.y, 210, moveDamping, h);
                spring(b, 'r', 'vr', t.r, 210, moveDamping, h);
                spring(b, 's', 'vs', t.s, 170, popDamping, h);
            }
            if (!appeared && shownAt !== null) moving = true;
            if (Math.abs(t.x - b.x) + Math.abs(t.y - b.y) + Math.abs(t.r - b.r) + Math.abs(t.s - b.s) * 100 > 0.2
                || Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.vr) + Math.abs(b.vs) * 100 > 0.5) moving = true;
        });
        draw();
        if (moving) raf = requestAnimationFrame(frame);
    }

    function wake() {
        if (raf) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
    }

    function select(i) {
        hovered = i;
        cards.forEach((card, k) => { card.style.zIndex = k === i ? 20 : k + 1; });
        wake();
    }

    cards.forEach((card, i) => {
        card.style.zIndex = i + 1;
        card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') select(i); });
        card.addEventListener('click', () => select(i));
    });
    root.addEventListener('pointerleave', () => select(-1));

    // entran recién cuando la sección se ve
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        if (shownAt === null) shownAt = performance.now();
        observer.disconnect();
        wake();
    }, { threshold: 0.3 });
    observer.observe(root);
    new ResizeObserver(([entry]) => {
        if (entry.contentRect.width !== Number(root.dataset.width)) { root.dataset.width = entry.contentRect.width; layout(); }
    }).observe(root);
})();
