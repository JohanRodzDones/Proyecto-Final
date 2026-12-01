const dropdowns = document.querySelectorAll('.main-dropdown');

dropdowns.forEach((dropdown) => {
    const mainTrigger = dropdown.querySelector('.main-trigger');
    const mainPanel = dropdown.querySelector('.main-panel');

    mainTrigger.addEventListener('click', () => {
        const isOpen = mainPanel.classList.toggle('is-open');
        mainTrigger.setAttribute('aria-expanded', isOpen);
    });
});

const cards = document.querySelectorAll('.item-card');

cards.forEach((card) => {
    const trigger = card.querySelector('.item-trigger');
    const description = card.querySelector('.item-description');

    trigger.addEventListener('click', () => {
        const isOpen = description.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen);
    });
});
