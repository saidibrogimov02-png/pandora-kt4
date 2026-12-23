const menuButton = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector("#site-menu");

function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuPanel.hidden = !open;
}

menuButton.addEventListener("click", () => setMenu(menuPanel.hidden));
menuPanel.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".main-nav")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menuPanel.hidden) {
        setMenu(false);
        menuButton.focus();
    }
});

if (document.querySelector(".gallery")) {
    const slides = Array.from(document.querySelectorAll(".slide"));
    const slideCount = document.querySelector("#slide-count");
    let currentSlide = 0;

    function changeSlide(direction) {
        slides[currentSlide].hidden = true;
        currentSlide = (currentSlide + direction + slides.length) % slides.length;
        slides[currentSlide].hidden = false;
        slideCount.textContent = (currentSlide + 1) + " / " + slides.length;
    }

    document.querySelector("#prev-slide").addEventListener("click", () => changeSlide(-1));
    document.querySelector("#next-slide").addEventListener("click", () => changeSlide(1));
}

for (const card of document.querySelectorAll(".flip-card")) {
    const back = document.getElementById(card.getAttribute("aria-controls"));
    let hovered = false;
    let pinned = false;

    function updateCard() {
        const flipped = hovered || pinned;
        card.classList.toggle("is-flipped", flipped);
        card.setAttribute("aria-expanded", String(flipped));
        back.setAttribute("aria-hidden", String(!flipped));
    }

    card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") {
            hovered = true;
            updateCard();
        }
    });

    card.addEventListener("pointerleave", () => {
        hovered = false;
        updateCard();
    });

    card.addEventListener("click", () => {
        pinned = !pinned;
        if (!pinned) hovered = false;
        updateCard();
    });

    card.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            hovered = false;
            pinned = false;
            updateCard();
        }
    });
}

if (document.querySelector("#calculator")) {
    const calculator = document.querySelector("#calculator");
    const quantity = document.querySelector("#quantity");
    const unitPrice = document.querySelector("#unit-price");
    const total = document.querySelector("#total");
    const formatNumber = new Intl.NumberFormat("ru-RU");

    calculator.addEventListener("submit", (event) => {
        event.preventDefault();
        const result = quantity.valueAsNumber * unitPrice.valueAsNumber;
        total.textContent = "Всего: " + formatNumber.format(result) + " душ";
    });

    calculator.addEventListener("input", () => {
        total.textContent = "Всего: —";
    });
}

const questions = document.querySelectorAll(".faq-list details");
for (const question of questions) {
    question.querySelector("summary").addEventListener("click", (event) => {
        event.preventDefault();
        const open = !question.open;
        for (const item of questions) item.open = item === question && open;
    });
}

if (document.querySelector("#feedback-form")) {
    const feedback = document.querySelector("#feedback-form");
    const visitorName = document.querySelector("#visitor-name");
    const status = document.querySelector("#feedback-status");

    feedback.addEventListener("input", () => {
        visitorName.setCustomValidity("");
        status.textContent = "";
    });

    feedback.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = visitorName.value.trim();
        if (!name) {
            visitorName.setCustomValidity("Введите имя.");
            visitorName.reportValidity();
            return;
        }
        feedback.reset();
        status.textContent = "Спасибо, " + name + ". Проверка полей прошла успешно.";
    });
}
