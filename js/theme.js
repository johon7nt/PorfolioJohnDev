/* Modo oscuro / modo día. El tema inicial se aplica en el <head> para evitar parpadeos. */
(function initTheme() {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const root = document.documentElement;

    function label() {
        const light = root.dataset.theme === 'light';
        const es = window.currentLang !== 'en';
        const text = light
            ? (es ? 'Activar modo oscuro' : 'Switch to dark mode')
            : (es ? 'Activar modo día' : 'Switch to light mode');
        button.setAttribute('aria-label', text);
        button.title = text;
    }

    button.addEventListener('click', () => {
        const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = theme;
        try { localStorage.setItem('theme', theme); } catch (e) { /* sin almacenamiento */ }
        label();
        window.dispatchEvent(new Event('themechange'));
    });

    document.getElementById('fab-lang')?.addEventListener('click', () => setTimeout(label));
    setTimeout(label);
})();
