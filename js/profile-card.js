/*
 * "ProfileCard" de React Bits (reactbits.dev), portado sin React:
 * inclinación 3D con resorte, brillo holográfico y reflejo que siguen al cursor.
 * Original: github.com/DavidHDev/react-bits (MIT + Commons Clause).
 */
(function initProfileCard() {
    const root = document.getElementById('profile-card');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const TILT = 12, PARALLAX = 6;
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    let raf = 0, last = 0;

    function write() {
        const s = root.style;
        const reach = Math.min(1, Math.hypot(x.p, y.p));
        s.setProperty('--pc-light-x', `${((x.p + 1) * 50).toFixed(2)}%`);
        s.setProperty('--pc-light-y', `${((y.p + 1) * 50).toFixed(2)}%`);
        s.setProperty('--pc-band-x', `${(50 + x.p * 15).toFixed(2)}%`);
        s.setProperty('--pc-band-y', `${(50 + y.p * 15).toFixed(2)}%`);
        s.setProperty('--pc-rotate-x', `${(y.p * TILT).toFixed(3)}deg`);
        s.setProperty('--pc-rotate-y', `${(-x.p * TILT).toFixed(3)}deg`);
        s.setProperty('--pc-shift-x', `${(x.p * PARALLAX).toFixed(2)}px`);
        s.setProperty('--pc-shift-y', `${(y.p * PARALLAX).toFixed(2)}px`);
        s.setProperty('--pc-tilt', (reach * light.p).toFixed(4));
        s.setProperty('--pc-active', light.p.toFixed(4));
    }

    function frame(now) {
        const dt = Math.min(0.05, (now - last) / 1000 || 0);
        last = now;
        const steps = Math.max(1, Math.ceil(dt * 120));
        for (let i = 0; i < steps; i++) {
            [x, y].forEach((a) => {
                a.v += (120 * (a.target - a.p) - 16 * a.v) * (dt / steps);
                a.p += a.v * (dt / steps);
            });
        }
        light.p += (light.target - light.p) * (1 - Math.exp(-dt / (light.target > light.p ? 0.18 : 0.45)));
        write();
        const moving = [x, y].some((a) => Math.abs(a.target - a.p) > 0.0005 || Math.abs(a.v) > 0.0005)
            || Math.abs(light.target - light.p) > 0.002;
        raf = moving ? requestAnimationFrame(frame) : 0;
    }

    function aim(nx, ny, on) {
        x.target = Math.max(-1, Math.min(1, nx));
        y.target = Math.max(-1, Math.min(1, ny));
        light.target = on ? 1 : 0;
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }

    function follow(e) {
        if (e.pointerType !== 'mouse') return;
        const r = root.getBoundingClientRect();
        aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1, true);
    }

    root.addEventListener('pointerenter', follow);
    root.addEventListener('pointermove', follow);
    root.addEventListener('pointerleave', () => aim(0, 0, false));
})();
