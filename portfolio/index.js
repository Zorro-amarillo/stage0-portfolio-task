console.log("Итого баллов: 81.\nДля подсчета баллов использовала форму https://portfolio-part2-check-list.netlify.app/\nВсе пункты выполнены, кроме последнего - При клике по ссылке в адаптивном меню адаптивное меню плавно скрывается, крестик превращается в бургер-иконку");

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