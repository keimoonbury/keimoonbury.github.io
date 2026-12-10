jQuery(document).ready(function($) {

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(function(error) {
      console.error('Service worker registration failed:', error);
    });
  }

  // Local portfolio galleries
  var portfolioGalleries = {
    gallery6: [
      'img/portfolio/gallery6/IMG_20261011_141752.jpg',
      'img/portfolio/gallery6/IMG_20261011_145937.jpg',
      'img/portfolio/gallery6/IMG_20261011_150045.jpg',
      'img/portfolio/gallery6/IMG_20261011_151417.jpg',
      'img/portfolio/gallery6/IMG_20261011_151540.jpg',
      'img/portfolio/gallery6/IMG_20261011_151842.jpg',
      'img/portfolio/gallery6/IMG-20261011-WA0020.jpg',
      'img/portfolio/gallery6/IMG-20261011-WA0023.jpg',
      'img/portfolio/gallery6/IMG-20261011-WA0028.jpg',
      'img/portfolio/gallery6/IMG-20261011-WA0031.jpg',
      'img/portfolio/gallery6/IMG-20261011-WA0035.jpg',
      'img/portfolio/gallery6/IMG-20261013-WA0000.jpg',
      'img/portfolio/gallery6/IMG-20261013-WA0007.jpg'
    ],
    gallery5: [
      'img/portfolio/gallery2/IMG_20250928_133204.jpg',
      'img/portfolio/gallery2/IMG_20250928_134012.jpg',
      'img/portfolio/gallery2/IMG_20250928_134102.jpg',
      'img/portfolio/gallery2/IMG_20250928_134418.jpg',
      'img/portfolio/gallery2/IMG_20250928_135145.jpg',
      'img/portfolio/gallery2/IMG_20250928_162757.jpg'
    ],
    gallery4: [
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.20.43%20PM%20(1).jpeg',
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.20.43%20PM.jpeg',
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.20.48%20PM.jpeg',
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.20.54%20PM.jpeg',
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.20.59%20PM.jpeg',
      'img/portfolio/gallery5/WhatsApp%20Image%202026-11-15%20at%209.22.13%20PM%20(1).jpeg'
    ],
    gallery3: [
      'img/portfolio/gallery4/IMG-20261118-WA0005.jpg',
      'img/portfolio/gallery4/IMG-20261118-WA0006.jpg'
    ],
    gallery2: [
      'img/portfolio/gallery3/1778595148754.jpg',
      'img/portfolio/gallery3/1778595157168.jpg',
      'img/portfolio/gallery3/1778595157420.jpg',
      'img/portfolio/gallery3/IMG-20260510-WA0030.jpg'
    ],
    gallery1: [
      'img/portfolio/gallery1/IMG-20250628-WA0004.jpg',
      'img/portfolio/gallery1/IMG-20250628-WA0012.jpg',
      'img/portfolio/gallery1/IMG-20250821-WA0004~2.jpg',
      'img/portfolio/gallery1/IMG-20250821-WA0006~2.jpg',
      'img/portfolio/gallery1/IMG-20250821-WA0007~2.jpg'
    ]
  };

  var currentGallery = [];
  var currentIndex = 0;

  $('body').append(
    '<div id="portfolio-modal" class="portfolio-modal" role="dialog" aria-modal="true" aria-label="Portfolio gallery">' +
      '<button type="button" class="portfolio-modal-close" aria-label="Close gallery">&times;</button>' +
      '<button type="button" class="portfolio-modal-prev" aria-label="Previous image"><i class="fa fa-chevron-left" aria-hidden="true"></i></button>' +
      '<div class="portfolio-modal-content"><picture><source media="(max-width: 768px)" type="image/webp" srcset=""><img src="" alt=""></picture><p class="portfolio-modal-counter"></p></div>' +
      '<button type="button" class="portfolio-modal-next" aria-label="Next image"><i class="fa fa-chevron-right" aria-hidden="true"></i></button>' +
    '</div>'
  );

  function showPortfolioImage(index) {
    if (!currentGallery.length) return;
    currentIndex = (index + currentGallery.length) % currentGallery.length;
    var $modal = $('#portfolio-modal');
    var imagePath = currentGallery[currentIndex];
    $modal.find('.portfolio-modal-content source')
      .attr('srcset', imagePath.replace(/\.(jpe?g)$/i, '-mobile.webp'));
    $modal.find('.portfolio-modal-content img')
      .attr('src', imagePath)
      .attr('alt', 'Gallery image ' + (currentIndex + 1));
    $modal.find('.portfolio-modal-counter')
      .text((currentIndex + 1) + ' / ' + currentGallery.length);
  }

  function closePortfolioGallery() {
    $('#portfolio-modal').removeClass('show');
    $('body').removeClass('portfolio-modal-open');
  }

  $(document).on('click', '.portfolio-gallery', function(e) {
    e.preventDefault();
    currentGallery = portfolioGalleries[$(this).data('gallery')] || [];
    showPortfolioImage(0);
    $('#portfolio-modal').addClass('show');
    $('body').addClass('portfolio-modal-open');
  });

  $(document).on('click', '.portfolio-modal-close', closePortfolioGallery);
  $(document).on('click', '.portfolio-modal-prev', function() { showPortfolioImage(currentIndex - 1); });
  $(document).on('click', '.portfolio-modal-next', function() { showPortfolioImage(currentIndex + 1); });
  $(document).on('click', '#portfolio-modal', function(e) {
    if (e.target === this) closePortfolioGallery();
  });
  $(document).on('keydown', function(e) {
    if (!$('#portfolio-modal').hasClass('show')) return;
    if (e.key === 'Escape') closePortfolioGallery();
    if (e.key === 'ArrowLeft') showPortfolioImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showPortfolioImage(currentIndex + 1);
  });

  // Back to top button
  $(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
      $('.back-to-top').fadeIn('slow');
    } else {
      $('.back-to-top').fadeOut('slow');
    }
  });
  $('.back-to-top').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
    return false;
  });

  // Initiate the wowjs animation library
  new WOW().init();

  // Initiate superfish on nav menu
  $('.nav-menu').superfish({
    animation: {
      opacity: 'show'
    },
    speed: 300,
    onShow: function() {
      $(this).siblings('a').attr('aria-expanded', 'true');
    },
    onHide: function() {
      $(this).siblings('a').attr('aria-expanded', 'false');
    }
  });

  // Allow clicking dropdown trigger on desktop/touch without jumping to '#'
  $('.nav-menu .menu-has-children > a[href="#"]').on('click', function(e) {
    e.preventDefault();
    var $li = $(this).parent();
    if ($li.hasClass('sfHover')) {
      $li.superfish('hide');
    } else {
      $li.superfish('show');
    }
  });

  // Mobile Navigation
  function closeMobileNav() {
    if ($('body').hasClass('mobile-nav-active')) {
      $('body').removeClass('mobile-nav-active');
      $('#mobile-nav-toggle').attr('aria-expanded', 'false');
      $('#mobile-nav-toggle i').removeClass('fa-times').addClass('fa-bars');
      $('#mobile-body-overly').fadeOut();
    }
  }

  function toggleMobileSubmenu($item) {
    var $trigger = $item.children('a');
    var $icon = $item.children('i');
    var $submenu = $item.children('ul').eq(0);
    var isOpening = !$submenu.is(':visible');
    $trigger.toggleClass('menu-item-active', isOpening).attr('aria-expanded', String(isOpening));
    $submenu.slideToggle();
    $icon.toggleClass('fa-chevron-up fa-chevron-down');
  }

  if ($('#nav-menu-container').length) {
    var $mobile_nav = $('#nav-menu-container').clone().prop({
      id: 'mobile-nav'
    });
    $mobile_nav.find('> ul').attr({
      'class': '',
      'id': ''
    });
    $('body').append($mobile_nav);
    $('body').prepend('<button type="button" id="mobile-nav-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mobile-nav"><i class="fa fa-bars" aria-hidden="true"></i></button>');
    $('body').append('<div id="mobile-body-overly"></div>');
    $('#mobile-nav').find('.menu-has-children').prepend('<i class="fa fa-chevron-down" aria-hidden="true"></i>');

    $(document).on('click', '#mobile-nav .menu-has-children > i', function() {
      toggleMobileSubmenu($(this).parent());
    });

    $(document).on('click', '#mobile-nav .menu-has-children > a[href="#"]', function(e) {
      e.preventDefault();
      toggleMobileSubmenu($(this).parent());
    });

    $(document).on('click', '#mobile-nav-toggle', function() {
      var isOpen = !$('body').hasClass('mobile-nav-active');
      $('body').toggleClass('mobile-nav-active', isOpen);
      $(this).attr('aria-expanded', String(isOpen));
      $('#mobile-nav-toggle i').toggleClass('fa-times fa-bars');
      $('#mobile-body-overly').toggle(isOpen);
    });

    $(document).on('click', function(e) {
      var container = $('#mobile-nav, #mobile-nav-toggle');
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        closeMobileNav();
      }
    });

    $(document).on('keydown', function(e) {
      if (e.key === 'Escape') {
        closeMobileNav();
        $('.nav-menu .menu-has-children.sfHover').superfish('hide');
      }
    });
  } else if ($('#mobile-nav, #mobile-nav-toggle').length) {
    $('#mobile-nav, #mobile-nav-toggle').hide();
  }

  // Smooth scroll for the menu and links with .scrollto classes
  $('.nav-menu a, #mobile-nav a, .scrollto').on('click', function() {
    if (location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') && location.hostname === this.hostname) {
      var target = $(this.hash);
      if (target.length) {
        var top_space = 0;

        if ($('#header').length) {
          top_space = $('#header').outerHeight();
          if (!$('#header').hasClass('header-scrolled')) {
            top_space = Math.max(top_space - 12, 0);
          }
        }

        $('html, body').animate({
          scrollTop: target.offset().top - top_space
        }, 1500, 'easeInOutExpo');

        if ($(this).parents('.nav-menu').length) {
          $('.nav-menu .menu-active').removeClass('menu-active');
          $(this).closest('li').addClass('menu-active');
        }

        closeMobileNav();
        return false;
      }
    }
  });

  // Header scroll class
  function updateHeaderScroll() {
    if ($(window).scrollTop() > 100) {
      $('#header').addClass('header-scrolled');
    } else {
      $('#header').removeClass('header-scrolled');
    }
  }

  updateHeaderScroll();
  $(window).on('scroll', updateHeaderScroll);

});
