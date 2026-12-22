/*
 * "FlowingMenu" de React Bits (reactbits.dev), portado sin React.
 * Cada fila muestra un proyecto; al pasar el cursor entra desde el borde más
 * cercano una banda con el nombre y la captura en movimiento.
 * Original: github.com/DavidHDev/react-bits (MIT + Commons Clause).
 */
window.renderFlowingMenu = function renderFlowingMenu(list, items, onSelect) {
    const part = (item) => `<span class="fm-part"><span>${item.title}</span><img src="${item.image}" alt=""></span>`;
    list.innerHTML = items.map((item, i) => {
        const half = `<span class="fm-half">${part(item).repeat(4)}</span>`;
        return `
        <li class="fm-item">
            <button type="button" class="fm-link" data-index="${i}">
                <span class="fm-label">${item.title}</span>
                <span class="fm-status${item.offline ? ' is-offline' : ''}">${item.status}</span>
                <img class="fm-thumb" src="${item.image}" alt="" loading="lazy">
            </button>
            <span class="fm-band" aria-hidden="true"><span class="fm-inner"><span class="fm-track">${half}${half}</span></span></span>
        </li>`;
    }).join('');

    list.querySelectorAll('.fm-item').forEach((row, i) => {
        const link = row.querySelector('.fm-link');
        const band = row.querySelector('.fm-band');
        const inner = row.querySelector('.fm-inner');
        const track = row.querySelector('.fm-track');

        // coloca la banda arriba (-1), abajo (1) o en su lugar (0)
        function place(side, animate) {
            band.style.transition = inner.style.transition = animate ? '' : 'none';
            band.style.transform = `translateY(${side * 101}%)`;
            inner.style.transform = `translateY(${side * -101}%)`;
        }
        const edge = (e) => {
            const r = row.getBoundingClientRect();
            return e.clientY < r.top + r.height / 2 ? -1 : 1;
        };
        function enter(side) {
            // velocidad pareja sin importar el largo del nombre: 90px por segundo
            track.style.animationDuration = `${track.scrollWidth / 2 / 90}s`;
            place(side, false);
            void band.offsetWidth;
            place(0, true);
            row.classList.add('is-active');
        }
        function leave(side) {
            place(side, true);
            row.classList.remove('is-active');
        }

        place(1, false);
        row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') enter(edge(e)); });
        row.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') leave(edge(e)); });
        link.addEventListener('focus', () => { if (link.matches(':focus-visible')) enter(1); });
        link.addEventListener('blur', () => leave(1));
        link.addEventListener('click', () => onSelect(i));
    });
};
