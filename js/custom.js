var swiper = new Swiper(".arrivals-slider", {
  slidesPerView: 4,
  spaceBetween: 40,
  loop: true,
  navigation: {
    nextEl: ".arrivals-next-btn",
    prevEl: ".arrivals-prev-btn",
  },
  breakpoints:{
    0:{
      slidesPerView: 1,
      spaceBetween: 20
    },
    479:{
      slidesPerView: 2,
      spaceBetween: 20
    },
    600:{
      slidesPerView: 2.5,
      spaceBetween: 20
    },
    767:{
      slidesPerView: 2.8,
      spaceBetween: 25
    },
    900:{
      slidesPerView: 3,
      spaceBetween: 30
    },
    1024:{
      slidesPerView: 3.2,
      spaceBetween: 35
    },
    1300:{
      slidesPerView: 3.75,
      spaceBetween: 40
    },
    1440:{
      slidesPerView: 4,
      spaceBetween: 40
    }
  }
});
var swiper = new Swiper(".post-btm", {
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,
  autoplay: {
  delay: 1500,
  disableOnInteraction: false,
  },
  breakpoints:{
    0:{
      slidesPerView: 1,
      spaceBetween: 20
    },
    374:{
      slidesPerView: 2,
      spaceBetween: 15
    },
    479:{
      slidesPerView: 2.5,
      spaceBetween: 15
    },
    600:{
      slidesPerView: 3,
      spaceBetween: 15
    },
    767:{
      slidesPerView: 3.7,
      spaceBetween: 15
    },
    900:{
      slidesPerView: 4,
      spaceBetween: 20
    },
    1024:{
      slidesPerView: 4.2,
      spaceBetween: 20
    },
    1300:{
      slidesPerView: 4.75,
      spaceBetween: 20
    },
    1440:{
      slidesPerView: 5,
      spaceBetween: 20
    }
  }
});

/*****************************************************    tabbing   ***************************************************/

$(document).ready(function () {
  let $slider = $('.tab-slider');
  let $active = $('.popular-tabbing-btn a.active');
  function moveSlider($el) {
    $slider.css({
      width: $el.outerWidth(),
      left: $el.position().left
    });
  }
  moveSlider($active);
  $('.popular-tabbing-btn a').on('click', function (e) {
    e.preventDefault();

    $('.popular-tabbing-btn a').removeClass('active');
    $(this).addClass('active');
    moveSlider($(this));
    const target = $(this).data('target');
    $('.popular-tabbing').hide().removeClass('active');
    $(target).show().addClass('active');
  });
});

/*****************************************************    hamburger    ****************************************************/

$(document).ready(function(){
  var navMenu = document.querySelector(".header-nav");

  $(".hamburger").click(function(){
    $(this).toggleClass("active");
    $(".header-nav").toggleClass("active");

    if (navMenu.classList.contains('active')) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  });

  // Reset menu state when switching to desktop
  $(window).resize(function(){
    if($(window).width() >= 1024){
      $(".header-nav").removeClass("active");
      $(".hamburger").removeClass("active");
      document.body.classList.remove('no-scroll'); // also reset scroll
    }
  });
});
