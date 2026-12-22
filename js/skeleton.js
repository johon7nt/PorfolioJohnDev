/*
 * Siluetas de carga. Los textos y componentes las muestran hasta que la página
 * está lista (ver <head>); cada foto, hasta que termina de descargarse.
 */
(function initSkeleton() {
    const root = document.documentElement;
    const done = () => root.classList.remove('skel');

    const parsed = new Promise((resolve) => {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resolve);
        else resolve();
    });
    parsed.then(() => {
        void document.body.offsetHeight; // obliga a pedir las tipografías antes de esperarlas
        return document.fonts.ready;
    }).then(done);
    setTimeout(done, 8000); // nunca dejar el contenido tapado

    function watch(img) {
        if (img.closest('.proj-loader') || (img.complete && img.getAttribute('src'))) {
            img.classList.remove('img-skel');
            return;
        }
        img.classList.add('img-skel');
        const clear = () => img.classList.remove('img-skel');
        img.addEventListener('load', clear, { once: true });
        img.addEventListener('error', clear, { once: true });
    }

    function scan(node) {
        if (node.nodeName === 'IMG') watch(node);
        else if (node.querySelectorAll) node.querySelectorAll('img').forEach(watch);
    }

    // Cubre también las imágenes que se crean o cambian después
    new MutationObserver((records) => {
        records.forEach((r) => {
            if (r.type === 'attributes') { if (r.target.nodeName === 'IMG') watch(r.target); }
            else r.addedNodes.forEach(scan);
        });
    }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();
