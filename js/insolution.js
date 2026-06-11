document.addEventListener("DOMContentLoaded", function () {
    const progressBar = document.getElementById("progress-bar");
    const stepItems = document.querySelectorAll(".step_item");
    const progressContainer = document.querySelector(".progress-container");
    const header = document.querySelector("header");

    function updateStickyTop() {
        progressContainer.style.top = `${header.offsetHeight-5}px`;
    }

    updateStickyTop();
    window.addEventListener("resize", updateStickyTop);

    window.addEventListener("scroll", function () {
        let currentStep = 0;
        const totalSteps = stepItems.length;
        const triggerPoint = window.innerHeight * 0.3;

        stepItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            if (rect.top <= triggerPoint) {
                currentStep = index + 1;
            }
        });

        if (stepItems.length > 0) {
            const firstRect = stepItems[0].getBoundingClientRect();
            if (firstRect.top > triggerPoint) {
                currentStep = 0;
            }
        }

        const progressPercentage = (currentStep / totalSteps) * 100;
        progressBar.style.width = progressPercentage + "%";
    });
});

window.addEventListener("scroll", updateStickyTop);