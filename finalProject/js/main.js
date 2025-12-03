// FULLY VIBE CODED

document.addEventListener("DOMContentLoaded", () => {
    const sliderElement = document.querySelector(".hero-slider");
    const cards = Array.from(document.querySelectorAll(".project-card"));

    if (!sliderElement || cards.length === 0 || !window.swiffyslider) {
        return;
    }

    const indicatorButtons = Array.from(
        sliderElement.querySelectorAll(".slider-indicators button")
    );

    let hasInteracted = false;

    function updateActiveCard() {
        const activeIndex = indicatorButtons.findIndex(btn =>
            btn.classList.contains("active")
        );

        // If user hasn't interacted yet, don't highlight anything
        if (!hasInteracted) return;

        cards.forEach(card => card.classList.remove("project-card--active"));

        if (cards[activeIndex]) {
            cards[activeIndex].classList.add("project-card--active");
        }
    }

    function handleInteraction() {
        if (!hasInteracted) {
            hasInteracted = true;
        }
    }

    // Register slide end listener
    window.swiffyslider.onSlideEnd(sliderElement, () => {
        handleInteraction();
        updateActiveCard();
    });

    // Do NOT call updateActiveCard() on page load
});
