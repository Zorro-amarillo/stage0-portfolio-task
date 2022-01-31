/*
// Translation

const en = {
      'skills': 'Skills',
      'portfolio': 'Portfolio',
      'video': 'Video',
      'price': 'Price',
      'contacts': 'Contacts',
      'hero-title': 'Alexa Rise',
      'hero-text': 'Save sincere emotions, romantic feelings and happy moments of life together with professional photographer Alexa Rise',
      'hire': 'Hire me',
      'skill-title-1': 'Digital photography',
      'skill-text-1': 'High-quality photos in the studio and on the nature',
      'skill-title-2': 'Video shooting',
      'skill-text-2': 'Capture your moments so that they always stay with you',
      'skill-title-3': 'Rotouch',
      'skill-text-3': 'I strive to make photography surpass reality',
      'skill-title-4': 'Audio',
      'skill-text-4': 'Professional sounds recording for video, advertising, portfolio',
      'winter': 'Winter',
      'spring': 'Spring',
      'summer': 'Summer',
      'autumn': 'Autumn',
      'price-description-1-span-1': 'One location',
      'price-description-1-span-2': '120 photos in color',
      'price-description-1-span-3': '12 photos in retouch',
      'price-description-1-span-4': 'Readiness 2-3 weeks',
      'price-description-1-span-5': 'Make up, visage',
      'price-description-2-span-1': 'One or two locations',
      'price-description-2-span-2': '200 photos in color',
      'price-description-2-span-3': '20 photos in retouch',
      'price-description-2-span-4': 'Readiness 1-2 weeks',
      'price-description-2-span-5': 'Make up, visage',
      'price-description-3-span-1': 'Three locations or more',
      'price-description-3-span-2': '300 photos in color',
      'price-description-3-span-3': '50 photos in retouch',
      'price-description-3-span-4': 'Readiness 1 week',
      'price-description-3-span-5': 'Make up, visage, hairstyle',
      'order': 'Order shooting',
      'contact-me': 'Contact me',
      'send-message': 'Send message'
}
const ru = {
      'skills': 'Навыки',
      'portfolio': 'Портфолио',
      'video': 'Видео',
      'price': 'Цены',
      'contacts': 'Контакты',
      'hero-title': 'Алекса Райс',
      'hero-text': 'Сохраните искренние эмоции, романтические переживания и счастливые моменты жизни вместе с профессиональным фотографом',
      'hire': 'Пригласить',
      'skill-title-1': 'Фотография',
      'skill-text-1': 'Высококачественные фото в студии и на природе',
      'skill-title-2': 'Видеосъемка',
      'skill-text-2': 'Запечатлите лучшие моменты, чтобы они всегда оставались с вами',
      'skill-title-3': 'Ретушь',
      'skill-text-3': 'Я стремлюсь к тому, чтобы фотография превосходила реальность',
      'skill-title-4': 'Звук',
      'skill-text-4': 'Профессиональная запись звука для видео, рекламы, портфолио',
      'winter': 'Зима',
      'spring': 'Весна',
      'summer': 'Лето',
      'autumn': 'Осень',
      'price-description-1-span-1': 'Одна локация',
      'price-description-1-span-2': '120 цветных фото',
      'price-description-1-span-3': '12 отретушированных фото',
      'price-description-1-span-4': 'Готовность через 2-3 недели',
      'price-description-1-span-5': 'Макияж, визаж',
      'price-description-2-span-1': 'Одна-две локации',
      'price-description-2-span-2': '200 цветных фото',
      'price-description-2-span-3': '20 отретушированных фото',
      'price-description-2-span-4': 'Готовность через 1-2 недели',
      'price-description-2-span-5': 'Макияж, визаж',
      'price-description-3-span-1': 'Три локации и больше',
      'price-description-3-span-2': '300 цветных фото',
      'price-description-3-span-3': '50 отретушированных фото',
      'price-description-3-span-4': 'Готовность через 1 неделю',
      'price-description-3-span-5': 'Макияж, визаж, прическа',
      'order': 'Заказать съемку',
      'contact-me': 'Свяжитесь со мной',
      'send-message': 'Отправить'
}
*/

// Self-check

console.log("%cИтого баллов: 27.5\n\n*Выполнено - Смена изображений в секции portfolio (+25)\n*Частично выполнено - Надписи en или ru, соответствующие текущему языку страницы, становятся активными т.е. выделяются стилем (+2.5)\n*Остальные пункты не выполнены", "color:blue;");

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

// Active portfolio button illumination

const portfolioBtn = document.querySelectorAll('.button-transparent');

for(let btnItem of portfolioBtn) {
    btnItem.addEventListener('click', function() {
        let currentBtn = btnItem;

        portfolioBtn.forEach(function(btnItem) {
            btnItem.classList.remove('active');
        });

        currentBtn.classList.add('active');
    });
}

// Active language illumination

const langLinks = document.querySelectorAll('.lang-link');

langLinks.forEach(function(item) {
    item.addEventListener('click', function() {
        let currentLang = item;
        let currentTab

        let tabId = currentLang.getAttribute('data-lang');
        console.log(tabId);

        langLinks.forEach(function(item) {
            item.classList.remove('active');
        });

        currentLang.classList.add('active');
    });
});

/*
// Get translate

function changeLang(lan) {
    lengthObj = Object.getOwnPropertyNames(lan).length;
    for (var i = 0; i <= lengthObj - 1; i++) {
      objKey = Object.getOwnPropertyNames(lan)[i];
      document.getElementById(objKey).textContent = func(objKey);
    }

    function func(a) {
      for (key in lan) {
        if (key == a) {
          return (lan[key]);
        }
      }
    }
  }

// dataset.lang = "en"


function getTranslate(currentLang) {

}
*/