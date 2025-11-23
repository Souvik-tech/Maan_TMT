$('.slider-for-testConent').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav'
});

$('.slider-nav').slick({
  slidesToShow: 5,
  slidesToScroll: 1,
  asNavFor: '.slider-for-testConent',
  dots: false,
  arrows: true,
  centerMode: false,
  focusOnSelect: true,
  infinite: true,
  speed: 600,
  cssEase: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  useTransform: true,
  prevArrow: $('.ts-swiper-button-prev'),
  nextArrow: $('.ts-swiper-button-next'),
  appendArrows: $('.testi-nav'),
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        centerMode: false
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        centerMode: false
      }
    }
  ]
});



$('.leadership-slider').slick({
//   dots: true,
  infinite: true,
  speed: 500,
//   fade: true,    
  cssEase: 'linear',
  prevArrow: $('.swiper-btn-ldr'),
  nextArrow: $('.swiper-btn-rdr'),
});