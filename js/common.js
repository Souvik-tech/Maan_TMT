// Faq Accordion
$('.faqWrap .accTrigger').click(function () {
  if ($(this).closest('.accEach').hasClass('active')) {
    $(this).closest('.accEach').removeClass('active');
    $(this).next('.accCont').slideUp(300);
  }
  else {
    $('.faqWrap .accEach').removeClass('active');
    $('.faqWrap .accCont').slideUp(300);
    $(this).closest('.accEach').addClass('active');
    $(this).next('.accCont').slideDown(300);
  }
});

// scroll to top button
var header = $('.navbar');
$(window).scroll(function () {
  if ($(window).scrollTop() > 100) {
    header.addClass('show');
  }
  else {
    header.removeClass('show');
  }
});

// search overlay


const searchIcon = document.querySelector('.icons-header .search');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');

// Show overlay
searchIcon.addEventListener('click', (e) => {
  e.preventDefault();
  searchOverlay.classList.add('active');
});

// Hide overlay
closeSearch.addEventListener('click', () => {
  searchOverlay.classList.remove('active');
});

// Close when clicking outside the input/form
searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.remove('active');
  }
});



document.getElementById("scrollTotop").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// footer arrow

window.addEventListener('DOMContentLoaded', function () {
  $(".tetimonial-show-more").click(function () {
    var $testimonialText = $(this)
      .closest(".testiContent")
      .find(".testimonial_text");

    if ($testimonialText.hasClass("show-more-height")) {
      $(this).text("Show More");
    } else {
      $(this).text("Show Less");
    }

    $testimonialText.toggleClass("show-more-height");
  });
});
// count up
$(".counter").countUp();



//  offerSwiper

const swiper = new Swiper(".offerSwiper", {
  slidesPerView: 3.5,
  spaceBetween: 30,
  loop: true,
  infinite: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});



// press release

$(document).ready(function () {
  // Initialize press sliders
  $(".pressSlick").slick({
    slidesToShow: 3,
    arrows: true,
    dots: false,
    infinite: true,
    prevArrow: $('.prs-swiper-button-prev'),
    nextArrow: $('.prs-swiper-button-next'),
    appendArrows: $('.prs-nav'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,

        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "0",

        },
      },
    ],
  });
  $(".aboutUsAwardSlider").slick({
    // centerMode: true,
    slidesToShow: 4,
    arrows: true,
    dots: false,
    prevArrow: $('.prs-swiper-button-prev'),
    nextArrow: $('.prs-swiper-button-next'),
    appendArrows: $('.prs-nav'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
  $(".awrdCardWrap").slick({
    // centerMode: true,
    slidesToShow: 6,
    arrows: true,
    dots: false,
    prevArrow: $('.prs-swiper-button-prev'),
    nextArrow: $('.prs-swiper-button-next'),
    appendArrows: $('.prs-nav'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });

  $(".projectCardWrap").slick({
    // centerMode: true,
    slidesToShow: 3,
    arrows: true,
    dots: false,
    infinite: true,
    centerMode: true,
    centerPadding: "150px",
    prevArrow: $('.prs-swiper-button-prev'),
    nextArrow: $('.prs-swiper-button-next'),
    appendArrows: $('.prs-nav'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
  $(".releated-productWrap").slick({
    slidesToShow: 3,
    arrows: true,
    dots: false,
    infinite: true,
    // centerMode:true,
    // centerPadding:"50px",
    prevArrow: $('.prs-swiper-button-prev'),
    nextArrow: $('.prs-swiper-button-next'),
    appendArrows: $('.prs-nav'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
  $(".press-events").slick({
    slidesToShow: 3,
    arrows: true,
    dots: false,
    infinite: true,
    // centerMode:true,
    // centerPadding:"50px",
    prevArrow: $('.swiper-button-prev'),
    nextArrow: $('.swiper-button-next'),
    appendArrows: $('.navigation-btn'),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
  $(".related-events").slick({
    slidesToShow: 2,
    arrows: true,
    dots: false,
    infinite: true,
    centerMode: true,
    centerPadding: "250px",
    prevArrow: $('.swiper-btn-ldr'),
    nextArrow: $('.swiper-btn-rdr'),
    appendArrows: $('.navigation-btn'),

  });



  // Tab click handler
  $(".newsTabWrap .tabLi").on("click", function () {
    let tabID = $(this).attr("data-tab");

    // Activate clicked tab
    $(this).addClass("active").siblings().removeClass("active");

    // Show matching tab content
    $(".newsTabWrap .tab_content")
      .removeClass("active")
      .filter("#press-" + tabID)
      .addClass("active");

    // Reposition slick after tab change
    $("#press-" + tabID)
      .find(".pressSlick")
      .slick("setPosition");
  });

  // Accordion setup
  let firstAcc = $(".newsTabWrap .accEach").first();
  firstAcc.addClass("active");
  firstAcc.find(".accCont").slideDown(0);

  // Accordion click toggle
  $(".newsTabWrap .accTrigger").on("click", function (e) {
    e.preventDefault();

    let accEach = $(this).closest(".accEach");

    if (accEach.hasClass("active")) {
      accEach.removeClass("active");
      accEach.find(".accCont").slideUp(300);
    } else {
      $(".newsTabWrap .accEach").removeClass("active");
      $(".newsTabWrap .accCont").slideUp(300);

      accEach.addClass("active");
      accEach.find(".accCont").slideDown(300);
    }

    setTimeout(() => {
      $("html, body").animate(
        {
          scrollTop: $(".newsTabWrap .tab_content.active").offset().top - 60,
        },
        500
      );
    }, 400);

    $(".pressSlick").slick("setPosition");
  });
});



// sidebar enquiry


$(document).ready(function () {
  // Open panel
  $('.enquire-btn').on('click', function (e) {
    e.preventDefault();
    $('#enquiry-panel').addClass('active');
    $('body').addClass('panel-open');
  });

  // Close panel via close button
  $('#close-enquiry').on('click', function () {
    $('#enquiry-panel').removeClass('active');
    $('body').removeClass('panel-open');
  });

  // Click outside to close
  $(document).on('click', function (e) {
    const $panel = $('#enquiry-panel');
    const $button = $('.enquire-btn');
    if (
      !$panel.is(e.target) &&
      $panel.has(e.target).length === 0 &&
      !$button.is(e.target) &&
      $button.has(e.target).length === 0 &&
      $panel.hasClass('active')
    ) {
      $panel.removeClass('active');
      $('body').removeClass('panel-open');
    }
  });
});





// csr tab


function initSlider(selector) {
  $(selector).not('.slick-initialized').each(function () {

    const $slider = $(this);
    const $wrap = $slider.closest('.innerCsrSliderWrap');

    $slider.slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      infinite: true,

      prevArrow: $wrap.find('.prs-swiper-button-prev'),
      nextArrow: $wrap.find('.prs-swiper-button-next'),
      appendArrows: $wrap.find('.prs-nav'),
    });
  });
}

// init first tab
initSlider('.bloodCampSlider');

// init sliders when switching tab
$('button[data-bs-toggle="pill"]').on('shown.bs.tab', function (e) {
  const target = $(e.target).data("bsTarget");
  setTimeout(() => {
    if (target === "#bloodCamp") initSlider('.bloodCampSlider');
    if (target === "#oldAgeHome") initSlider('.oldAgeSlider');
    if (target === "#schoolBag") initSlider('.schoolSlider');
    if (target === "#knSchool") initSlider('.knSchoolSlider');
    if (target === "#lmShade") initSlider('.lmShadeSlider');
    if (target === "#greenary") initSlider('.greenarySlider');
    if (target === "#hospital") initSlider('.hospitalSlider');
    if (target === "#gaushala") initSlider('.gaushalaSlider');
  }, 100);
});

// Footer "let's talk" mouse follow effect
$(document).ready(function () {
  const $footerTopHead = $('.footerTopHead');
  // Select the <a> tag with class footHvrCir that is a direct child of .footerTop
  const $footHvrCir = $('.footerTop > a.footHvrCir');

  if ($footerTopHead.length && $footHvrCir.length) {
    // Remove transition for instant movement
    $footHvrCir.css('transition', 'none');

    // Initially hide the arrow
    $footHvrCir.css({
      'opacity': '0',
      'transform': 'translate(-50%, -50%) scale(0)'
    });

    $footerTopHead.on('mouseenter', function () {
      // Show arrow when mouse enters the text
      $footHvrCir.css({
        'opacity': '1',
        'transform': 'translate(-50%, -50%) scale(1)'
      });
    });

    $footerTopHead.on('mousemove', function (e) {
      // Get mouse position relative to the viewport
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Update the position of the image to follow the mouse instantly
      $footHvrCir.css({
        'left': mouseX + 'px',
        'top': mouseY + 'px',
        'transform': 'translate(-50%, -50%) scale(1)',
        'position': 'fixed',
        'pointer-events': 'none',
        'opacity': '1',
        'z-index': '1000',
        'transition': 'none'
      });
    });

    // Hide arrow when mouse leaves the text area
    $footerTopHead.on('mouseleave', function () {
      $footHvrCir.css({
        'opacity': '0',
        'transform': 'translate(-50%, -50%) scale(0)'
      });
    });
  }
});




$('.dealer-btn').on('click', function (e) {
  e.preventDefault();

  var target = $(this).attr('data-panel');

  // active button
  $('.dealer-btn').removeClass('dealer-active');
  $(this).addClass('dealer-active');

  // active panel
  $('.dealer-panel').removeClass('dealer-panel-active');
  $('#' + target).addClass('dealer-panel-active');
});




// Mobile Menu JavaScript for Maan TMT Bar Website

$(document).ready(function () {

  // Add mobile menu toggle if missing
  if ($('.mobile-menu-toggle').length === 0) {
    $('.navbar .container-fluid').append(`
            <button class="mobile-menu-toggle" aria-label="Toggle Menu">
                <svg class="hb" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"
                     stroke="#eee" stroke-width=".6" fill="none" stroke-linecap="round">
                  <path class="hb-path" d="M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7">
                    <animate dur="0.2s" attributeName="d"
                      values="M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7;
                              M3,3L5,5L7,3M5,5L5,5M3,7L5,5L7,7"
                      fill="freeze" begin="start.begin" />
                    <animate dur="0.2s" attributeName="d"
                      values="M3,3L5,5L7,3M5,5L5,5M3,7L5,5L7,7;
                              M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7"
                      fill="freeze" begin="reverse.begin" />
                  </path>
                  <rect width="10" height="10" stroke="none">
                    <animate dur="2s" id="reverse" attributeName="width" begin="click" />
                  </rect>
                  <rect width="10" height="10" stroke="none">
                    <animate dur="0.001s" id="start" attributeName="width"
                      values="10;0" fill="freeze" begin="click" />
                    <animate dur="0.001s" attributeName="width" values="0;10"
                      fill="freeze" begin="reverse.begin" />
                  </rect>
                </svg>
            </button>
        `);
  }

  // Toggle mobile menu + SVG animation trigger
  $('.mobile-menu-toggle').on('click', function () {
    $(this).toggleClass('active');
    $('.nav-links').toggleClass('active');
    $('body').toggleClass('menu-open');

    const svg = this.querySelector("svg");
    if ($(this).hasClass('active')) {
      svg.querySelector('#start').beginElement();
    } else {
      svg.querySelector('#reverse').beginElement();
    }
  });

  // Mobile dropdowns (PRODUCT section)
  $('.navbar .dropdown > a').on('click', function (e) {
    if ($(window).width() <= 991) {
      e.preventDefault();
      $(this).parent().toggleClass('active');
      $(this).siblings('.mega-menu-wrapper').slideToggle(300);
    }
  });

  // RESOURCES submenu - Smooth slide down + slide up
  $('.navbar .nav-links > ul > li > a').on('click', function (e) {

    if ($(window).width() <= 991) {

      var $submenu = $(this).siblings('.dropdown-menu');
      if ($submenu.length > 0) {
        e.preventDefault();

        let parentLi = $(this).parent();

        // Close all siblings
        parentLi.siblings().removeClass('active');
        parentLi.siblings().find('.dropdown-menu').slideUp(300);

        // Toggle current
        parentLi.toggleClass('active');
        $submenu.slideToggle(300);
      }
    }
  });

  // Reset on resize
  $(window).on('resize', function () {
    if ($(window).width() > 991) {
      $('.mobile-menu-toggle').removeClass('active');
      $('.nav-links').removeClass('active');
      $('body').removeClass('menu-open');
      $('.dropdown').removeClass('active');
      $('.mega-menu-wrapper, .dropdown-menu').removeAttr('style');
    }
  });
});








