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

// Portfolio winter images change

const portfolioBtnWinterOne = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterOne = document.querySelector('.portfolio-photo-1');

portfolioBtnWinterOne.addEventListener('click', () => {
    portfolioImageWinterOne.src = "assets/img/winter/1.jpg"
});

const portfolioBtnWinterTwo = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterTwo = document.querySelector('.portfolio-photo-2');

portfolioBtnWinterTwo.addEventListener('click', () => {
    portfolioImageWinterTwo.src = "assets/img/winter/2.jpg"
});

const portfolioBtnWinterThree = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterThree = document.querySelector('.portfolio-photo-3');

portfolioBtnWinterThree.addEventListener('click', () => {
    portfolioImageWinterThree.src = "assets/img/winter/3.jpg"
});

const portfolioBtnWinterFour = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterFour = document.querySelector('.portfolio-photo-4');

portfolioBtnWinterFour.addEventListener('click', () => {
    portfolioImageWinterFour.src = "assets/img/winter/4.jpg"
});

const portfolioBtnWinterFive = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterFive = document.querySelector('.portfolio-photo-5');

portfolioBtnWinterFive.addEventListener('click', () => {
    portfolioImageWinterFive.src = "assets/img/winter/5.jpg"
});

const portfolioBtnWinterSix = document.querySelector('.portfolio-button-winter');
const portfolioImageWinterSix = document.querySelector('.portfolio-photo-6');

portfolioBtnWinterSix.addEventListener('click', () => {
    portfolioImageWinterSix.src = "assets/img/winter/6.jpg"
});

// Portfolio spring images change

const portfolioBtnSpringOne = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringOne = document.querySelector('.portfolio-photo-1');

portfolioBtnSpringOne.addEventListener('click', () => {
    portfolioImageSpringOne.src = "assets/img/spring/1.jpg"
});

const portfolioBtnSpringTwo = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringTwo = document.querySelector('.portfolio-photo-2');

portfolioBtnSpringTwo.addEventListener('click', () => {
    portfolioImageSpringTwo.src = "assets/img/spring/2.jpg"
});

const portfolioBtnSpringThree = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringThree = document.querySelector('.portfolio-photo-3');

portfolioBtnSpringThree.addEventListener('click', () => {
    portfolioImageSpringThree.src = "assets/img/spring/3.jpg"
});

const portfolioBtnSpringFour = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringFour = document.querySelector('.portfolio-photo-4');

portfolioBtnSpringFour.addEventListener('click', () => {
    portfolioImageSpringFour.src = "assets/img/spring/4.jpg"
});

const portfolioBtnSpringFive = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringFive = document.querySelector('.portfolio-photo-5');

portfolioBtnSpringFive.addEventListener('click', () => {
    portfolioImageSpringFive.src = "assets/img/spring/5.jpg"
});

const portfolioBtnSpringSix = document.querySelector('.portfolio-button-spring');
const portfolioImageSpringSix = document.querySelector('.portfolio-photo-6');

portfolioBtnSpringSix.addEventListener('click', () => {
    portfolioImageSpringSix.src = "assets/img/spring/6.jpg"
});

// Portfolio summer images change

const portfolioBtnSummerOne = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerOne = document.querySelector('.portfolio-photo-1');

portfolioBtnSummerOne.addEventListener('click', () => {
    portfolioImageSummerOne.src = "assets/img/summer/1.jpg"
});

const portfolioBtnSummerTwo = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerTwo = document.querySelector('.portfolio-photo-2');

portfolioBtnSummerTwo.addEventListener('click', () => {
    portfolioImageSummerTwo.src = "assets/img/summer/2.jpg"
});

const portfolioBtnSummerThree = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerThree = document.querySelector('.portfolio-photo-3');

portfolioBtnSummerThree.addEventListener('click', () => {
    portfolioImageSummerThree.src = "assets/img/summer/3.jpg"
});

const portfolioBtnSummerFour = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerFour = document.querySelector('.portfolio-photo-4');

portfolioBtnSummerFour.addEventListener('click', () => {
    portfolioImageSummerFour.src = "assets/img/summer/4.jpg"
});

const portfolioBtnSummerFive = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerFive = document.querySelector('.portfolio-photo-5');

portfolioBtnSummerFive.addEventListener('click', () => {
    portfolioImageSummerFive.src = "assets/img/summer/5.jpg"
});

const portfolioBtnSummerSix = document.querySelector('.portfolio-button-summer');
const portfolioImageSummerSix = document.querySelector('.portfolio-photo-6');

portfolioBtnSummerSix.addEventListener('click', () => {
    portfolioImageSummerSix.src = "assets/img/summer/6.jpg"
});

// Portfolio autumn images change

const portfolioBtnAutumnOne = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnOne = document.querySelector('.portfolio-photo-1');

portfolioBtnAutumnOne.addEventListener('click', () => {
    portfolioImageAutumnOne.src = "assets/img/autumn/1.jpg"
});

const portfolioBtnAutumnTwo = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnTwo = document.querySelector('.portfolio-photo-2');

portfolioBtnAutumnTwo.addEventListener('click', () => {
    portfolioImageAutumnTwo.src = "assets/img/autumn/2.jpg"
});

const portfolioBtnAutumnThree = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnThree = document.querySelector('.portfolio-photo-3');

portfolioBtnAutumnThree.addEventListener('click', () => {
    portfolioImageAutumnThree.src = "assets/img/autumn/3.jpg"
});

const portfolioBtnAutumnFour = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnFour = document.querySelector('.portfolio-photo-4');

portfolioBtnAutumnFour.addEventListener('click', () => {
    portfolioImageAutumnFour.src = "assets/img/autumn/4.jpg"
});

const portfolioBtnAutumnFive = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnFive = document.querySelector('.portfolio-photo-5');

portfolioBtnAutumnFive.addEventListener('click', () => {
    portfolioImageAutumnFive.src = "assets/img/autumn/5.jpg"
});

const portfolioBtnAutumnSix = document.querySelector('.portfolio-button-autumn');
const portfolioImageAutumnSix = document.querySelector('.portfolio-photo-6');

portfolioBtnAutumnSix.addEventListener('click', () => {
    portfolioImageAutumnSix.src = "assets/img/autumn/6.jpg"
});

// Active button illumination

const portfolioBtn = document.querySelectorAll('.button-transparent');

for(let btnItem of portfolioBtn) {
    btnItem.addEventListener('click', function() {
        let currentBtn = btnItem;
        // let btnId = currentBtn.getAttribute('data-season');
        // let currentSeason = document.querySelector(btnId);

        // console.log(btnId);

        portfolioBtn.forEach(function(btnItem) {
            btnItem.classList.remove('active');
        });

        currentBtn.classList.add('active');
        // currentSeason.classList.add('active');
    });
}