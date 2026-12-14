AOS.init({
  duration: 800,
  easing: 'slide',
  once: true
});

$(function () {

  'use strict';

  // Futuristic Cockpit Boot Preloader Sequence
  var startBootSequence = function() {
    var $loader = $(".loader");
    var $overlayer = $("#overlayer");
    var $percentEl = $('#loader-percent');

    // If preloader elements are not in the page or are not the advanced preloader, fade out instantly
    if ($percentEl.length === 0) {
      $loader.delay(50).fadeOut("slow");
      $overlayer.delay(50).fadeOut("slow");
      return;
    }

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hasBooted = false;
    try {
      hasBooted = window.sessionStorage.getItem('codeeye-boot-complete') === 'true';
    } catch (error) {
      hasBooted = false;
    }

    if (reduceMotion || hasBooted) {
      $loader.remove();
      $overlayer.remove();
      return;
    }

    var percent = 0;
    var duration = 900;
    var intervalTime = 30; // Milliseconds per update
    var startTime = Date.now();

    var $progressEl = $('#loader-progress-fill');
    var $statusEl = $('#loader-status-msg');
    var $logsListEl = $('#loader-logs-list');

    var logs = [
      { time: 120, text: '> GATEWAY SECURE_PORT_443... [ SUCCESS ]', type: 'success' },
      { time: 300, text: '> LOADING CORE_COCKPIT_OS... [ OK ]', type: 'info' },
      { time: 480, text: '> COORD LINK [ 6.9116° N, 79.8686° E ]', type: '' },
      { time: 650, text: '> BIOMETRICS & SHIELDS... [ ONLINE ]', type: 'success' },
      { time: 800, text: '> MEMORY BUFFER SYNCED... [ OK ]', type: 'info' }
    ];

    var logsTriggered = {};

    var bootInterval = setInterval(function() {
      var elapsed = Date.now() - startTime;
      percent = Math.min(100, Math.floor((elapsed / duration) * 100));

      // Update percent text with padded zeroes if < 10
      var percentStr = (percent < 10 ? '0' : '') + percent + '%';
      $percentEl.text(percentStr);

      // Update progress bar
      if ($progressEl.length) {
        $progressEl.css('width', percent + '%');
      }

      // Update status messages
      if ($statusEl.length) {
        if (percent < 15) {
          $statusEl.text('> DEPLOYING COCKPIT BOOT PROTOCOL...');
        } else if (percent < 35) {
          $statusEl.text('> COGNITIVE STACK LOAD: IN PROGRESS...');
        } else if (percent < 55) {
          $statusEl.text('> HANDSHAKE TRANSCEIVER NODE_443...');
        } else if (percent < 75) {
          $statusEl.text('> ESTABLISHED NODE LOCATION MAP...');
        } else if (percent < 90) {
          $statusEl.text('> OPTIMIZING CYBER GLOW MATRICES...');
        } else {
          $statusEl.text('> BOOT SEQUENCE COMPLETE. ONLINE.');
        }
      }

      // Trigger log messages based on elapsed time
      if ($logsListEl.length) {
        logs.forEach(function(log, idx) {
          if (elapsed >= log.time && !logsTriggered[idx]) {
            logsTriggered[idx] = true;
            var logClass = 'terminal-log-item';
            if (log.type === 'success') {
              logClass += ' success';
            } else if (log.type === 'info') {
              logClass += ' info';
            }
            var $logItem = $('<li class="' + logClass + '">' + log.text + '</li>');
            $logsListEl.append($logItem);
            
            // Auto-scroll logs container to bottom if full
            $logsListEl.animate({ scrollTop: $logsListEl[0].scrollHeight }, 100);
          }
        });
      }

      if (percent >= 100) {
        clearInterval(bootInterval);
        try {
          window.sessionStorage.setItem('codeeye-boot-complete', 'true');
        } catch (error) {
          // Storage is optional; the preloader still completes normally.
        }
        
        // Final fadeout delay for visual satisfaction
        setTimeout(function() {
          $loader.fadeOut(600, function() {
            $(this).remove(); // clean DOM
          });
          $overlayer.fadeOut(800, function() {
            $(this).remove(); // clean DOM
          });
        }, 100);
      }
    }, intervalTime);
  };

  startBootSequence();

  var siteMenuClone = function () {

    $('.js-clone-nav').each(function () {
      var $this = $(this);
      $this.clone().attr('class', 'site-nav-wrap').appendTo('.site-mobile-menu-body');
    });


    setTimeout(function () {

      var counter = 0;
      $('.site-mobile-menu .has-children').each(function () {
        var $this = $(this);

        $this.prepend('<span class="arrow-collapse collapsed">');

        $this.find('.arrow-collapse').attr({
          'data-toggle': 'collapse',
          'data-target': '#collapseItem' + counter,
        });

        $this.find('> ul').attr({
          'class': 'collapse',
          'id': 'collapseItem' + counter,
        });

        counter++;

      });

    }, 1000);

    $('body').on('click', '.arrow-collapse', function (e) {
      var $this = $(this);
      if ($this.closest('li').find('.collapse').hasClass('show')) {
        $this.removeClass('active');
      } else {
        $this.addClass('active');
      }
      e.preventDefault();

    });

    $(window).resize(function () {
      var $this = $(this),
        w = $this.width();

      if (w > 768) {
        if ($('body').hasClass('offcanvas-menu')) {
          $('body').removeClass('offcanvas-menu');
          $('.site-mobile-menu').attr('aria-hidden', 'true');
          $('.site-menu-toggle').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation menu' });
        }
      }
    })

    $('body').on('click', '.js-menu-toggle', function (e) {
      var $this = $(this);
      e.preventDefault();

      if ($('body').hasClass('offcanvas-menu')) {
        $('body').removeClass('offcanvas-menu');
        $('body').find('.js-menu-toggle').removeClass('active');
      } else {
        $('body').addClass('offcanvas-menu');
        $('body').find('.js-menu-toggle').addClass('active');
      }
      var isOpen = $('body').hasClass('offcanvas-menu');
      $('.site-mobile-menu').attr('aria-hidden', !isOpen);
      $('.site-menu-toggle').attr({
        'aria-expanded': isOpen,
        'aria-label': isOpen ? 'Close navigation menu' : 'Open navigation menu'
      });
    })

    $('body').on('click', '.site-mobile-menu .site-nav-wrap a', function () {
      $('body').removeClass('offcanvas-menu');
      $('.site-mobile-menu').attr('aria-hidden', 'true');
      $('.site-menu-toggle').removeClass('active').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation menu' });
    });
    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && $('body').hasClass('offcanvas-menu')) {
        $('body').removeClass('offcanvas-menu');
        $('.site-mobile-menu').attr('aria-hidden', 'true');
        $('.site-menu-toggle').removeClass('active').attr({ 'aria-expanded': 'false', 'aria-label': 'Open navigation menu' }).trigger('focus');
      }
    });

    // click outisde offcanvas
    $(document).mouseup(function (e) {
      var container = $(".site-mobile-menu");
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        if ($('body').hasClass('offcanvas-menu')) {
          $('body').removeClass('offcanvas-menu');
          $('.site-mobile-menu').attr('aria-hidden', 'true');
          $('body').find('.js-menu-toggle').removeClass('active');
        }
      }
    });
  };
  siteMenuClone();

  var owlPlugin = function () {
    if ($('.owl-3-slider').length > 0) {
      var owl3 = $('.owl-3-slider').owlCarousel({
        loop: true,
        autoHeight: true,
        margin: 20,
        autoplay: true,
        smartSpeed: 700,
        items: 1,
        stagePadding: 0,
        nav: true,
        lazyLoad: true,
        dots: true,
        dotsEach: true,
        navText: ['<span class="icon-keyboard_backspace"></span>', '<span class="icon-keyboard_backspace"></span>'],
        responsive: {
          0: {
            items: 1
          },
          600: {
            items: 1
          },
          800: {
            items: 2
          },
          1000: {
            items: 2
          },
          1100: {
            items: 3
          }
        }
      });
    }
    $('.js-custom-next-v2').click(function (e) {
      e.preventDefault();
      if (typeof owl3 !== 'undefined' && owl3.length) owl3.trigger('next.owl.carousel');
    })
    $('.js-custom-prev-v2').click(function (e) {
      e.preventDefault();
      if (typeof owl3 !== 'undefined' && owl3.length) owl3.trigger('prev.owl.carousel');
    })
    if ($('.owl-4-slider').length > 0) {
      var owl4 = $('.owl-4-slider').owlCarousel({
        loop: true,
        autoHeight: true,
        margin: 10,
        autoplay: true,
        smartSpeed: 700,
        items: 4,
        nav: false,
        lazyLoad: true,
        dots: true,
        dotsEach: true,
        navText: ['<span class="icon-keyboard_backspace"></span>', '<span class="icon-keyboard_backspace"></span>'],
        responsive: {
          0: {
            items: 1
          },
          600: {
            items: 2
          },
          800: {
            items: 2
          },
          1000: {
            items: 3
          },
          1100: {
            items: 4
          }
        }
      });
    }


    if ($('.owl-single-text').length > 0) {
      var owlText = $('.owl-single-text').owlCarousel({
        loop: true,
        autoHeight: true,
        margin: 0,
        mouseDrag: false,
        touchDrag: false,
        autoplay: true,
        smartSpeed: 1200,
        items: 1,
        nav: false,
        navText: ['<span class="icon-keyboard_backspace"></span>', '<span class="icon-keyboard_backspace"></span>']
      });
    }
    if ($('.owl-single').length > 0) {
      var owl = $('.owl-single').owlCarousel({
        loop: true,
        autoHeight: true,
        margin: 0,
        autoplay: true,
        smartSpeed: 800,
        mouseDrag: false,
        touchDrag: false,
        items: 1,
        nav: false,
        navText: ['<span class="icon-keyboard_backspace"></span>', '<span class="icon-keyboard_backspace"></span>'],
        onInitialized: counter
      });

      function counter(event) {
        $('.owl-total').text(event.item.count);
      }

      $('.js-custom-owl-next').click(function (e) {
        e.preventDefault();
        owl.trigger('next.owl.carousel');
        owlText.trigger('next.owl.carousel');
      })
      $('.js-custom-owl-prev').click(function (e) {
        e.preventDefault();
        owl.trigger('prev.owl.carousel');
        owlText.trigger('prev.owl.carousel');
      })

      $('.owl-dots .owl-dot').each(function (i) {
        $(this).attr('data-index', i - 3);
      });

      owl.on('changed.owl.carousel', function (event) {

        var i = event.item.index;
        if (i === 1) {
          i = event.item.count;
        } else {
          i = i - 1;
        }
        $('.owl-current').text(i);
        $('.owl-total').text(event.item.count);
      })
    }

  }
  owlPlugin();

  var counter = function () {

    $('.count-numbers').waypoint(function (direction) {

      if (direction === 'down' && !$(this.element).hasClass('ut-animated')) {

        var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
        $('.counter > .number').each(function () {
          var $this = $(this),
            num = $this.data('number');
          $this.animateNumber(
            {
              number: num,
              numberStep: comma_separator_number_step
            }, 7000
          );
        });

      }

    }, { offset: '95%' });

  }
  counter();

  // jarallax
  var jarallaxPlugin = function () {
    if ($('.jarallax').length > 0) {
      $('.jarallax').jarallax({
        speed: 0.2
      });
    }
  };
  jarallaxPlugin();



  var accordion = function () {
    $('.btn-link[aria-expanded="true"]').closest('.accordion-item').addClass('active');
    $('.collapse').on('show.bs.collapse', function () {
      $(this).closest('.accordion-item').addClass('active');
    });

    $('.collapse').on('hidden.bs.collapse', function () {
      $(this).closest('.accordion-item').removeClass('active');
    });
  }
  accordion();

  var links = $('.js-hover-focus-one .service-sm')
    .mouseenter(function () {
      links.addClass('unfocus');
      $(this).removeClass('unfocus');
    }).mouseleave(function () {
      $(this).removeClass('unfocus');
      links.removeClass('unfocus');
    })



  // $('.js-hover-focus-one a').each(function() {

  // 	$(this).mouseenter(function(){
  // 		console.log('enter');

  // 	}).mouseleave(function(){
  // 		console.log('leave');
  // 	})
  // })


  // var siteIstotope = function() {
  // 	/* activate jquery isotope */
  // 	var $container = $('#posts').isotope({
  // 		itemSelector : '.item',
  // 		isFitWidth: true
  // 	});

  // 	$(window).resize(function(){
  // 		$container.isotope({
  // 			columnWidth: '.col-sm-3'
  // 		});
  // 	});

  // 	$container.imagesLoaded().progress( function() {
  // 		$container.isotope('layout');
  // 	});  


  // 	$container.isotope({ filter: '*' });

  //     // filter items on button click
  //     $('#filters').on( 'click', 'button', function(e) {
  //     	e.preventDefault();
  //     	var filterValue = $(this).attr('data-filter');
  //     	$container.isotope({ filter: filterValue });
  //     	$('#filters button').removeClass('active');
  //     	$(this).addClass('active');
  //     });
  //   }

  //   siteIstotope();


  var siteIstotope = function () {
    var $container = $('#posts').isotope({
      itemSelector: '.item',
      isFitWidth: true
    });

    $(window).resize(function () {
      $container.isotope({
        columnWidth: '.col-sm-3'
      });
    });

    $container.isotope({ filter: '*' });

    $('#filters').on('click', 'a', function (e) {
      e.preventDefault();
      var filterValue = $(this).attr('data-filter');
      $container.isotope({ filter: filterValue });
      $('#filters a').removeClass('active');
      $(this).addClass('active');
    });

    $container.imagesLoaded()
      .progress(function () {
        $container.isotope('layout');
      })
      .done(function () {
        $('.gsap-reveal-img').each(function () {
          var html = $(this).html();
          $(this).html('<div class="reveal-wrap"><span class="cover"></span><div class="reveal-content">' + html + '</div></div>');
        });

        var controller = new ScrollMagic.Controller();

        var revealImg = $('.gsap-reveal-img');

        if (revealImg.length) {
          var i = 0;
          revealImg.each(function () {

            var cover = $(this).find('.cover'),
              revealContent = $(this).find('.reveal-content'),
              img = $(this).find('.reveal-content img');


            var tl2 = new TimelineMax();
            setTimeout(function () {
              tl2
              tl2.set(img, { scale: '1.2', autoAlpha: 1, })
                .to(cover, 1, {
                  marginLeft: '0', ease: Expo.easeInOut, onComplete() {
                    tl2.set(revealContent, { autoAlpha: 1 });
                    tl2.to(cover, 1, { marginLeft: '102%', ease: Expo.easeInOut });
                    tl2.to(img, 2, { scale: '1.0', ease: Linear.easeNone }, '-=2.5');
                  }
                })

            }, i * 200);



            var scene = new ScrollMagic.Scene({
              triggerElement: this,
              duration: "0%",
              reverse: false,
              offset: "-300%",
            })
              .setTween(tl2)
              .addTo(controller);

            i++;

          });
        }
      })

    $('.js-filter').on('click', function (e) {
      e.preventDefault();
      $('#filters').toggleClass('active');
    });

  }
  siteIstotope();


  var siteGSAPRevealHero = function () {
    var controller = new ScrollMagic.Controller();

    $('.gsap-reveal-hero').each(function () {
      var html = $(this).html();
      $(this).html('<span class="reveal-wrap"><span class="cover"></span><span class="reveal-content">' + html + '</span></span>');
    });
    var grevealhero = $('.gsap-reveal-hero');

    if (grevealhero.length) {
      var heroNum = 0;
      grevealhero.each(function () {

        var cover = $(this).find('.cover'),
          revealContent = $(this).find('.reveal-content');

        var tl2 = new TimelineMax();

        setTimeout(function () {

          tl2
            .to(cover, 1, {
              marginLeft: '0', ease: Expo.easeInOut, onComplete() {
                tl2.set(revealContent, { x: 0 });
                tl2.to(cover, 1, { marginLeft: '102%', ease: Expo.easeInOut });
              }
            })
        }, heroNum * 0);

        var scene = new ScrollMagic.Scene({
          triggerElement: this,
          duration: "0%",
          reverse: false,
          offset: "-300%",
        })
          .setTween(tl2)
          .addTo(controller);

        heroNum++;
      });
    }
  }
  siteGSAPRevealHero();

  var animateElementsScript = function () {
    function animateElements() {
      $('.progressbar').each(function () {
        var elementPos = $(this).offset().top;
        var topOfWindow = $(window).scrollTop();
        var percent = $(this).find('.circle').attr('data-percent');
        var percentage = parseInt(percent, 10) / parseInt(100, 10);
        var animate = $(this).data('animate');
        if (elementPos < topOfWindow + $(window).height() - 30 && !animate) {
          $(this).data('animate', true);
          $(this).find('.circle').circleProgress({
            startAngle: -Math.PI / 2,
            value: percent / 100,
            thickness: 4,
            fill: {
              color: '#C1FD17'
            }
          }).on('circle-animation-progress', function (event, progress, stepValue) {
            $(this).find('div').text((stepValue * 100).toFixed(0) + "%");
          }).stop();
        }
      });
    }

    // Show animated elements
    animateElements();
    $(window).scroll(animateElements);

  };
  animateElementsScript();



  var OnePageNavigation = function () {
    var navToggler = $('.site-menu-toggle');
    $("body").on("click", ".site-nav-wrap li a[href^='#'], .smoothscroll[href^='#'], .site-mobile-menu .site-nav-wrap li a[href^='#']", function (e) {
      e.preventDefault();
      var hash = this.hash;

      $('html, body').animate({

        scrollTop: $(hash).offset().top
      }, 400, 'easeInOutExpo', function () {
        window.location.hash = hash;
      });

    });


  };
  OnePageNavigation();


  // load ajax page
  var portfolioItemClick = function () {
    $('.ajax-load-page').on('click', function (e) {

      var id = $(this).data('id'),
        href = $(this).attr('href');

      if ($('#portfolio-single-holder > div').length) {
        $('#portfolio-single-holder > div').remove();
      }

      TweenMax.to('.loader-portfolio-wrap', 1, { top: '-50px', autoAlpha: 1, display: 'block', ease: Power4.easeOut });

      setTimeout(function () {
        $('html, body').animate({
          scrollTop: $('#portfolio-section').offset().top - 50

        }, 700, 'easeInOutExpo', function () {
        });
      }, 200);


      setTimeout(function () {
        loadPortfolioSinglePage(id, href);
      }, 100);

      e.preventDefault();

    });

    // Close
    $('body').on('click', '.js-close-portfolio', function () {

      setTimeout(function () {
        $('html, body').animate({
          scrollTop: $('#portfolio-section').offset().top - 50
        }, 700, 'easeInOutExpo');
      }, 200);

      TweenMax.set('.portfolio-wrapper', { visibility: 'visible', height: 'auto' });
      TweenMax.to('.portfolio-single-inner', 1, {
        marginTop: '50px', opacity: 0, display: 'none', onComplete() {
          TweenMax.to('.portfolio-wrapper', 1, { marginTop: '0px', autoAlpha: 1, position: 'relative' });

        }
      });

    });
  };

  $(document).ajaxStop(function () {
    setTimeout(function () {
      TweenMax.to('.loader-portfolio-wrap', 1, { top: '0px', autoAlpha: 0, ease: Power4.easeOut });
    }, 400);
  });

  var loadPortfolioSinglePage = function (id, href) {
    $.ajax({
      url: href,
      type: 'GET',
      success: function (html) {

        TweenMax.to('.portfolio-wrapper', 1, {
          marginTop: '50px', autoAlpha: 0, visibility: 'hidden', onComplete() {
            TweenMax.set('.portfolio-wrapper', { height: 0 });
          }
        })

        var pSingleHolder = $('#portfolio-single-holder');

        var getHTMLContent = $(html).find('.portfolio-single-wrap').html();

        pSingleHolder.append(
          '<div id="portfolio-single-' + id +
          '" class="portfolio-single-inner"><span class="unslate_co--close-portfolio js-close-portfolio d-flex align-items-center"><span class="icon-close2 wrap-icon-close"></span></span>' + getHTMLContent + '</div>'
        );

        setTimeout(function () {
          owlSingleSlider();
          $('html, body').animate({
            scrollTop: $('#portfolio-section').offset().top - 50

          }, 700, 'easeInOutExpo', function () {
          });
        }, 10);

        setTimeout(function () {
          TweenMax.set('.portfolio-single-inner', { marginTop: '100px', autoAlpha: 0, display: 'none' });
          TweenMax.to('.portfolio-single-inner', .5, {
            marginTop: '0px', autoAlpha: 1, display: 'block', onComplete() {

              TweenMax.to('.loader-portfolio-wrap', 1, { top: '0px', autoAlpha: 0, ease: Power4.easeOut });
            }
          });
        }, 700);
      }
    });

    return false;

  };

  portfolioItemClick();



  var owlSingleSlider = function () {
    if ($('.single-slider').length) {
      $('.single-slider').owlCarousel({
        center: false,
        items: 1,
        loop: true,
        stagePadding: 0,
        margin: 0,
        smartSpeed: 1500,
        autoplay: true,
        autoHeight: true,
        autoplayHoverPause: true,
        dots: true,
        nav: true,
        navText: ['<span class="icon-keyboard_backspace"></span>', '<span class="icon-keyboard_backspace"></span>'],

        responsive: {
          400: {
            stagePadding: 0,
            margin: 0,
          },
          600: {
            stagePadding: 0,
            margin: 0,
          }
        }
      });
    }
  }
  owlSingleSlider();

  // Scroll navbar transition
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $('.site-nav').addClass('scrolled');
    } else {
      $('.site-nav').removeClass('scrolled');
    }
  });

  // Service, Team, and Blog Card Spotlight Hover Effect
  $('.service, .team-member-card, .post-entry, .contact-form-card, .contact-map-card').mousemove(function (e) {
    var rect = this.getBoundingClientRect(),
        x = e.clientX - rect.left,
        y = e.clientY - rect.top;
    this.style.setProperty('--mouse-x', x + 'px');
    this.style.setProperty('--mouse-y', y + 'px');
  });

  // Interactive Particle Grid Mesh Canvas
  var initHeroCanvas = function () {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { canvas.hidden = true; return; }

    var ctx = canvas.getContext('2d');
    var particles = [];
    var maxParticles = window.innerWidth < 768 ? 28 : 55;
    var connectionDist = 120;
    var mouse = { x: null, y: null, radius: 150 };

    // Adjust scale for high DPI screens
    var resize = function () {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
      maxParticles = window.innerWidth < 768 ? 28 : 55;
      particles.length = 0;
      for (var i = 0; i < maxParticles; i++) particles.push(new Particle());
    };

    // Track mouse
    canvas.parentElement.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });

    // Particle constructor
    var Particle = function () {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
    };

    Particle.prototype.update = function () {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around screen
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      // Mouse interactive push/pull
      if (mouse.x !== null && mouse.y !== null) {
        var dx = this.x - mouse.x;
        var dy = this.y - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0 && dist < mouse.radius) {
          var force = (mouse.radius - dist) / mouse.radius;
          this.vx += (dx / dist) * force * 0.03;
          this.vy += (dy / dist) * force * 0.03;
        }
      }

      // Max speed limit
      var speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      if (speed > 1.2) {
        this.vx = (this.vx / speed) * 1.2;
        this.vy = (this.vy / speed) * 1.2;
      }
    };

    resize();
    $(window).resize(resize);

    Particle.prototype.draw = function () {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(193, 253, 23, 0.45)';
      ctx.fill();
    };

    // Animation Loop
    var animationFrame;
    var paused = document.hidden;
    var animate = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.update();
        p.draw();
      }

      // Draw connections
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var p1 = particles[i];
          var p2 = particles[j];
          var dx = p1.x - p2.x;
          var dy = p1.y - p2.y;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            var alpha = (connectionDist - dist) / connectionDist * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = 'rgba(193, 253, 23, ' + alpha + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw line to mouse
        if (mouse.x !== null && mouse.y !== null) {
          var p = particles[i];
          var dx = p.x - mouse.x;
          var dy = p.y - mouse.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            var alpha = (mouse.radius - dist) / mouse.radius * 0.25;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = 'rgba(193, 253, 23, ' + alpha + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!paused) animationFrame = requestAnimationFrame(animate);
    };

    document.addEventListener('visibilitychange', function () {
      paused = document.hidden;
      if (paused) cancelAnimationFrame(animationFrame);
      else animate();
    });
    if (!paused) animate();
  };
  
  // Live Typing Terminal Diagnostics
  var initTerminalDiagnostics = function () {
    var terminal = document.getElementById('cyber-terminal');
    if (!terminal) return;

    var lines = [
      'Initializing CodeEye Studio protocol v2.0...',
      'SYSTEM: ONLINE // ENCRYPTED_TUNNEL: SECURE',
      'Scanning digital assets... [OK]',
      'Deploying state-of-the-art frameworks... [DONE]',
      'Active Agents: [BUILD, ELEVATE, OPTIMIZE]',
      'We do it, so you don\'t have to.'
    ];

    var lineIndex = 0;
    var charIndex = 0;
    var displayLines = [];

    function typeChar() {
      if (lineIndex < lines.length) {
        var currentLine = lines[lineIndex];
        
        // Update the current line content
        var currentText = currentLine.substring(0, charIndex + 1);
        
        // Assemble the HTML for all fully typed lines + the typing line
        var html = '';
        for (var i = 0; i < displayLines.length; i++) {
          html += '<div class="terminal-line"><span class="terminal-prompt">></span> <span class="terminal-text">' + displayLines[i] + '</span></div>';
        }
        
        // Add the currently typing line with blinking cursor
        html += '<div class="terminal-line"><span class="terminal-prompt">></span> <span class="terminal-text">' + currentText + '</span><span class="terminal-cursor"></span></div>';
        
        terminal.innerHTML = html;
        charIndex++;
        
        if (charIndex < currentLine.length) {
          setTimeout(typeChar, 30 + Math.random() * 20);
        } else {
          // Line completed: push to displayLines and move to next
          displayLines.push(currentLine);
          lineIndex++;
          charIndex = 0;
          setTimeout(typeChar, 800);
        }
      } else {
        // Reset terminal and start over after a delay
        setTimeout(function() {
          displayLines = [];
          lineIndex = 0;
          charIndex = 0;
          terminal.innerHTML = '';
          typeChar();
        }, 5000);
      }
    }

    typeChar();
  };

  // Oscillating Core Telemetry Stats
  var initDashboardTelemetry = function () {
    var cpuVal = document.getElementById('cpu-telemetry');
    var cpuBar = document.getElementById('cpu-bar');
    var pingVal = document.getElementById('ping-telemetry');
    var pingBar = document.getElementById('ping-bar');
    
    var footerCpuVal = document.getElementById('footer-cpu-val');
    var footerCpuBar = document.getElementById('footer-cpu-bar');

    setInterval(function () {
      // Oscillate CPU between 1.2% and 6.8%
      var newCpu = (1.5 + Math.random() * 5).toFixed(1);
      if (cpuVal) cpuVal.textContent = newCpu + '%';
      if (cpuBar) cpuBar.style.width = (parseFloat(newCpu) * 10) + '%';
      
      if (footerCpuVal) footerCpuVal.textContent = newCpu + '%';
      if (footerCpuBar) footerCpuBar.style.width = (parseFloat(newCpu) * 10) + '%';

      // Oscillate Ping between 12ms and 24ms
      var newPing = Math.floor(12 + Math.random() * 12);
      if (pingVal) pingVal.textContent = newPing + 'ms';
      if (pingBar) pingBar.style.width = (newPing * 3) + '%';
    }, 2500);
  };

  // Smooth Scroll to Top & Scroll Visibility
  var initScrollToTop = function () {
    var $btnFloating = $('#scroll-to-top-btn');
    var $btnInline = $('#escape-inline-btn');

    $(window).scroll(function () {
      if ($(window).scrollTop() > 300) {
        if ($btnFloating.length) $btnFloating.addClass('visible');
      } else {
        if ($btnFloating.length) $btnFloating.removeClass('visible');
      }
    });

    $('#scroll-to-top-btn, #escape-inline-btn').click(function (e) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: 0
      }, 1000, 'easeInOutExpo');
    });
  };

  // Dynamic system time updater in the footer
  var initFooterClock = function () {
    var footerSysTimeVal = document.getElementById('footer-sys-time-val');
    if (!footerSysTimeVal) return;
    
    function updateClock() {
      var d = new Date();
      var year = d.getFullYear();
      var month = String(d.getMonth() + 1).padStart(2, '0');
      var day = String(d.getDate()).padStart(2, '0');
      var hours = String(d.getHours()).padStart(2, '0');
      var minutes = String(d.getMinutes()).padStart(2, '0');
      var seconds = String(d.getSeconds()).padStart(2, '0');
      footerSysTimeVal.textContent = year + '-' + month + '-' + day + ' T ' + hours + ':' + minutes + ':' + seconds;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
  };

  var initAccessibleContactForm = function () {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('contact-form-status');
    if (!form || !status) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        status.textContent = 'Please complete every required field before transmitting.';
        var invalidField = form.querySelector(':invalid');
        if (invalidField) invalidField.focus();
        return;
      }

      var data = new FormData(form);
      var sender = (data.get('firstName') + ' ' + data.get('lastName')).trim();
      var subject = encodeURIComponent('Project enquiry from ' + sender);
      var body = encodeURIComponent(
        'Name: ' + sender + '\n' +
        'Email: ' + data.get('email') + '\n\n' +
        data.get('message')
      );
      status.textContent = 'Opening your email app with the transmission prepared.';
      window.location.href = 'mailto:admin@codeeyestudio.site?subject=' + subject + '&body=' + body;
    });
  };

  initAccessibleContactForm();
  initHeroCanvas();
  initTerminalDiagnostics();
  initDashboardTelemetry();
  initScrollToTop();
  initFooterClock();
});

