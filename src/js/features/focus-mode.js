/**
 * FlashType — Focus Mode Feature
 * Manages distraction-free state during active typing sessions.
 */

export function setFocusMode(active) {
    if (active) {
        document.body.classList.add('typing-in-progress');
    } else {
        document.body.classList.remove('typing-in-progress');
    }
}
