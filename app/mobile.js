// Narrow-screen panels overlay the model instead of shrinking its canvas.
export function configureMobileUI() {
    const media = window.matchMedia("(max-width: 900px), (pointer: coarse)");
    const explorer = document.getElementById("explorer_toggle");
    const inspector = document.getElementById("inspector_toggle");
    const backdrop = document.getElementById("drawerBackdrop");
    const message = document.getElementById("viewerMessage");
    const toggles = [explorer, inspector];

    function syncPanels(changed) {
        if (media.matches && changed && changed.checked) {
            toggles.forEach((toggle) => {
                if (toggle !== changed) toggle.checked = false;
            });
        }
        document.body.classList.toggle("mobile-panel-open",
            media.matches && toggles.some((toggle) => toggle.checked));
        toggles.forEach((toggle) => {
            document.querySelector(`label[for="${toggle.id}"]`)
                .setAttribute("aria-expanded", String(toggle.checked));
        });
    }

    function closePanels() {
        toggles.forEach((toggle) => { toggle.checked = false; });
        syncPanels();
    }

    toggles.forEach((toggle) => {
        toggle.addEventListener("change", () => syncPanels(toggle));
        const label = document.querySelector(`label[for="${toggle.id}"]`);
        label.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                label.click();
            }
        });
    });
    backdrop.addEventListener("click", closePanels);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closePanels();
    });
    media.addEventListener("change", () => {
        if (media.matches) closePanels();
        else syncPanels();
    });
    syncPanels();

    return {
        isMobile: () => media.matches,
        syncPanels,
        showError(text) {
            message.textContent = text;
            message.hidden = false;
        }
    };
}
