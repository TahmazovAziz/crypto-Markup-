const menuBurger =  document.querySelector('.header__burger')
const header = document.querySelector('.header__container')
const links = document.querySelector('.header__list')
menuBurger.addEventListener('click', ()=>{
  header.classList.toggle('activeHeader')
  menuBurger.classList.toggle('activeBurger')
})
let choose = document.querySelector('.choose__textf1 ')
var swiper;

function updateClass() {
  if (window.innerWidth < 1200) {
    if (!choose.classList.contains('ChooseSwiper')) {
      choose.classList.add('ChooseSwiper');
      swiper = new Swiper(".ChooseSwiper", {
        pagination: {
          el: ".swiper-pagination",
        },
      });
    }
  } else {
    if (choose.classList.contains('ChooseSwiper')) {
      choose.classList.remove('ChooseSwiper');
      if (swiper) {
        swiper.destroy(true, true);
        swiper = undefined;
      }
    }
  }
}
var swiper = new Swiper(".tradersSwipe", {
  slidesPerView: 2,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
  },
  breakpoints: {
    0: {          // для экранов от 0 пикселей и выше
      slidesPerView: 1,
    

    },
    1000: {       // для экранов от 1000 пикселей и выше
      slidesPerView: 2,
    }
  }
});
    const accordionItems = document.querySelectorAll('.freq__block');
    
    accordionItems.forEach(item => {        
        item.addEventListener('click', function() {
            // Закрываем все открытые элементы
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Переключаем текущий элемент
            item.classList.toggle('active');
        });
    });
new WOW({
  offset: 300, // старт анимации за 100px до видимости элемента
  mobile: true,
  live: true
}).init();
window.addEventListener('load', updateClass);
window.addEventListener('resize', updateClass);