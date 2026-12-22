/*
 * Fondo "Dither" de React Bits (reactbits.dev), portado a WebGL2 sin React.
 * Original: github.com/DavidHDev/react-bits (MIT + Commons Clause).
 * Pasada 1: ruido Perlin en baja resolución. Pasada 2: tramado Bayer 8x8.
 */
(function initDither() {
    const canvas = document.getElementById('dither-bg');
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) return; // sin WebGL2 queda el fondo oscuro liso

    // ── Ajustes del fondo ──────────────────────────────────────────────
    const CONFIG = {
        waveColor: '#a855f7',
        background: '#0a0a0a',
        colorNum: 4,
        pixelSize: 2,
        waveSpeed: 0.03,
        waveFrequency: 3,
        waveAmplitude: 0.3,
        brightness: -0.12,
        fps: 30,
    };

    const THEMES = {
        dark: { waveColor: '#a855f7', background: '#0a0a0a', light: 0 },
        light: { waveColor: '#a855f7', background: '#f4f3fa', light: 1 },
    };
    const applyTheme = () => Object.assign(CONFIG, THEMES[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark']);
    applyTheme();

    const VERTEX = `#version 300 es
    in vec2 aPosition;
    void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`;

    const WAVE = `#version 300 es
    precision highp float;
    uniform vec2 uResolution;
    uniform float uCell, uTime, uSpeed, uFrequency, uAmplitude, uBrightness;
    out vec4 outColor;

    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
    vec2 fade(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

    float cnoise(vec2 P) {
        vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
        vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
        Pi = mod289(Pi);
        vec4 ix = Pi.xzxz, iy = Pi.yyww, fx = Pf.xzxz, fy = Pf.yyww;
        vec4 i = permute(permute(ix) + iy);
        vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0;
        vec4 gy = abs(gx) - 0.5;
        gx -= floor(gx + 0.5);
        vec2 g00 = vec2(gx.x, gy.x), g10 = vec2(gx.y, gy.y), g01 = vec2(gx.z, gy.z), g11 = vec2(gx.w, gy.w);
        vec4 norm = 1.79284291400159 - 0.85373472095314 * vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
        g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
        float n00 = dot(g00, vec2(fx.x, fy.x)), n10 = dot(g10, vec2(fx.y, fy.y));
        float n01 = dot(g01, vec2(fx.z, fy.z)), n11 = dot(g11, vec2(fx.w, fy.w));
        vec2 f = fade(Pf.xy);
        vec2 nx = mix(vec2(n00, n01), vec2(n10, n11), f.x);
        return 2.3 * mix(nx.x, nx.y, f.y);
    }

    float fbm(vec2 p) {
        float value = 0.0, amp = 1.0;
        for (int i = 0; i < 4; i++) {
            value += amp * abs(cnoise(p));
            p *= uFrequency;
            amp *= uAmplitude;
        }
        return value;
    }

    void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5) * uCell / uResolution - 0.5;
        uv.x *= uResolution.x / uResolution.y;
        float f = fbm(uv + fbm(uv - uTime * uSpeed));
        float v = clamp(f + uBrightness, 0.0, 1.0);
        outColor = vec4(floor(v * 255.0) / 255.0, fract(v * 255.0), 0.0, 1.0);
    }`;

    const DITHER = `#version 300 es
    precision highp float;
    precision highp int;
    uniform sampler2D uField;
    uniform ivec2 uFieldSize;
    uniform float uCellDevice, uLevels, uLight;
    uniform vec3 uWave, uBackground;
    out vec4 outColor;

    float bayer(ivec2 c) {
        int v = 0;
        for (int bit = 0; bit < 3; bit++) {
            int x = (c.x >> bit) & 1, y = (c.y >> bit) & 1;
            v = v * 4 + ((x ^ y) * 2 + y);
        }
        return float(v) / 64.0;
    }

    vec3 toSrgb(vec3 c) {
        c = clamp(c, 0.0, 1.0);
        return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy / uCellDevice);
        vec4 s = texelFetch(uField, min(cell, uFieldSize - 1), 0);
        float f = s.r + s.g / 255.0;
        float t = bayer(cell & 7) - 0.25;
        if (uLight > 0.5) {
            // modo día: las mismas ondas, en violeta sobre fondo claro
            float level = floor(clamp(f * 1.9 + t / uLevels, 0.0, 1.0) * uLevels + 0.5) / uLevels;
            outColor = vec4(toSrgb(mix(uBackground, uWave, level * 0.75)), 1.0);
            return;
        }
        float base = dot(uBackground, vec3(0.2126, 0.7152, 0.0722));
        vec3 offset = (uWave - vec3(base)) * f + t / uLevels;
        offset -= mix(0.2, 0.0, smoothstep(0.45, 0.8, dot(uBackground + offset, vec3(0.2126, 0.7152, 0.0722))));
        offset = floor(clamp(offset, 0.0, 1.0) * uLevels + 0.5) / uLevels;
        outColor = vec4(toSrgb(uBackground + offset), 1.0);
    }`;

    function program(fragment) {
        const p = gl.createProgram();
        [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(p, shader);
        });
        gl.bindAttribLocation(p, 0, 'aPosition');
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
        return { p, u: (name) => gl.getUniformLocation(p, name) };
    }

    const toLinear = (hex) => hex.match(/\w\w/g).map((h) => {
        const v = parseInt(h, 16) / 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });

    const wave = program(WAVE);
    const dither = program(DITHER);
    if (!wave || !dither) return;

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const field = gl.createTexture();
    const framebuffer = gl.createFramebuffer();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols = 1, rows = 1, time = 0, last = 0;

    function resize() {
        // resolución CSS (sin multiplicar por el DPR): alcanza para un fondo tramado y cuida la batería
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        cols = Math.ceil(canvas.width / CONFIG.pixelSize);
        rows = Math.ceil(canvas.height / CONFIG.pixelSize);
        gl.bindTexture(gl.TEXTURE_2D, field);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field, 0);
        render();
    }

    function render() {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.viewport(0, 0, cols, rows);
        gl.useProgram(wave.p);
        gl.uniform2f(wave.u('uResolution'), canvas.width, canvas.height);
        gl.uniform1f(wave.u('uCell'), CONFIG.pixelSize);
        gl.uniform1f(wave.u('uTime'), time);
        gl.uniform1f(wave.u('uSpeed'), CONFIG.waveSpeed);
        gl.uniform1f(wave.u('uFrequency'), CONFIG.waveFrequency);
        gl.uniform1f(wave.u('uAmplitude'), CONFIG.waveAmplitude);
        gl.uniform1f(wave.u('uBrightness'), CONFIG.brightness);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(dither.p);
        gl.bindTexture(gl.TEXTURE_2D, field);
        gl.uniform2i(dither.u('uFieldSize'), cols, rows);
        gl.uniform1f(dither.u('uCellDevice'), CONFIG.pixelSize);
        gl.uniform1f(dither.u('uLevels'), CONFIG.colorNum - 1);
        gl.uniform1f(dither.u('uLight'), CONFIG.light);
        gl.uniform3fv(dither.u('uWave'), toLinear(CONFIG.waveColor));
        gl.uniform3fv(dither.u('uBackground'), toLinear(CONFIG.background));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function frame(now) {
        requestAnimationFrame(frame);
        if (now - last < 1000 / CONFIG.fps) return;
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        time += dt;
        render();
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('themechange', () => { applyTheme(); render(); });

    resize();
    if (!reduce) requestAnimationFrame(frame);
})();
