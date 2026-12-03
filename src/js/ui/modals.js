/**
 * FlashType — Accessible Modal Management (Focus Trap & Focus Restoration)
 */

const FOCUSABLE_SELECTOR = [
    'button:not([disabled]):not([hidden])',
    'a[href]',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
].join(', ');

const modalReturnFocus = new WeakMap();
const modalTrapHandlers = new WeakMap();

function getFocusable(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
        .filter(el => el.offsetParent !== null || el.getClientRects().length > 0);
}

export function openModal(modalEl) {
    if (!modalEl) return;
    if (document.activeElement && document.activeElement !== document.body) {
        modalReturnFocus.set(modalEl, document.activeElement);
    }

    modalEl.style.display = 'flex';

    const focusables = getFocusable(modalEl);
    if (focusables.length > 0) {
        requestAnimationFrame(() => focusables[0].focus());
    }

    if (!modalTrapHandlers.has(modalEl)) {
        const trapHandler = (e) => {
            if (e.key !== 'Tab') return;
            const currentFocusables = getFocusable(modalEl);
            if (currentFocusables.length === 0) return;

            const first = currentFocusables[0];
            const last = currentFocusables[currentFocusables.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
                    e.preventDefault();
                    last.focus();
                }
            } else {
                if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        modalTrapHandlers.set(modalEl, trapHandler);
        modalEl.addEventListener('keydown', trapHandler);
    }
}

export function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.style.display = 'none';

    const prev = modalReturnFocus.get(modalEl);
    if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        requestAnimationFrame(() => prev.focus());
    }
    modalReturnFocus.delete(modalEl);
}
