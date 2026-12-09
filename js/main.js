jQuery(document).ready(function($) {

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
