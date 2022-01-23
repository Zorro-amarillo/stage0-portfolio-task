// console.log("Вёрстка валидная +10\nВёрстка семантическая +20\nВёрстка соответствует макету +48\nТребования к css +12\nИнтерактивность, реализуемая через css +20\n"); //

// Burger handler

(function () {
    const burgerItem = document.querySelector('.burger');
    const menu = document.querySelector('.nav');
    const menuClose = document.querySelector('.nav-close');
    burgerItem.addEventListener('click', () => {
        menu.classList.add('nav-open');
    });
    menuClose.addEventListener('click', () => {
        menu.classList.remove('nav-open');
    });
}());