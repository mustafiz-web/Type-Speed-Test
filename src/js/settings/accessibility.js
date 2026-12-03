/**
 * FlashType — Accessibility Utilities
 */

export function initAccessibility() {
    // Detect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreference = (e) => {
        if (e.matches) {
            document.body.classList.add('reduced-motion');
        } else {
            document.body.classList.remove('reduced-motion');
        }
    };
    
    if (mediaQuery.matches) {
        document.body.classList.add('reduced-motion');
    }
    
    if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMotionPreference);
    }
}
