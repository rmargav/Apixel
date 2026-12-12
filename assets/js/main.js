/**
 * Go Top
 * Infinite Slide
 * Update Clock
 * Cursor Trail
 * Counter
 * Scroll Link
 * Setting Color
 * Open Menu
 * Click Active
 * Selected Work Slider (High Performance)
 * Show Team Section
 */

(function ($) {
  "use strict";

  /* Go Top
    -------------------------------------------------------------------------*/
  var goTop = function () {
    var $goTop = $("#goTop");
    var $borderProgress = $(".border-progress");
    var $footer = $(".tf-footer");
    var ticking = false;

    function updateGoTop() {
      ticking = false;
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var winHeight = window.innerHeight;
      var docHeight = document.documentElement.scrollHeight - winHeight;
      var scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      var progressAngle = (scrollPercent / 100) * 360;

      $borderProgress.css("--progress-angle", progressAngle + "deg");

      var windowBottom = scrollTop + winHeight;
      var hasFooter = $footer.length > 0;
      var footerOffset = hasFooter ? $footer.offset().top : Infinity;

      if (scrollTop > 100 && windowBottom < footerOffset) {
        $goTop.addClass("show");
      } else {
        $goTop.removeClass("show");
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateGoTop);
        }
      },
      { passive: true },
    );

    $goTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 100);
    });
  };

  /* Infinite Slide 
    -------------------------------------------------------------------------*/
  var infiniteSlide = function () {
    if ($(".infiniteSlide").length > 0) {
      $(".infiniteSlide").each(function () {
        var $this = $(this);

        if (typeof $.fn.infiniteslide !== "function") {
          console.error("InfiniteSlide plugin not loaded");
          return;
        }

        $this.infiniteslide({
          speed: 50,
          direction: "left",
          clone: 3,
          pauseonhover: false,
        });
      });
    }
  };

  /* Update Clock
    -------------------------------------------------------------------------*/
  var updateClock = () => {
    function startClocks(selector = ".clock") {
      function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString("en-GB");
        document.querySelectorAll(selector).forEach((el) => {
          el.textContent = timeString;
        });
      }
      updateClock();
      setInterval(updateClock, 1000);
    }

    startClocks(".clock");
  };

  /* Cursor Trail (Mobile CPU Fix Applied)
    -------------------------------------------------------------------------*/
  var cursorTrail = () => {
    // ONLY RUN ON DESKTOP - Do not run heavy canvas on mobile touch devices
    if (window.innerWidth <= 1024 || "ontouchstart" in window) {
      return;
    }

    const canvas = document.getElementById("trail");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = window.innerWidth,
      h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    let points = [];
    let ripples = [];

    window.addEventListener("resize", () => {
      if (window.innerWidth <= 1024) return;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    });

    window.addEventListener("mousemove", (e) => {
      points.push({ x: e.clientX, y: e.clientY });
      if (points.length > 10) points.shift();
    });

    window.addEventListener("click", (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        alpha: 1,
      });
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);

      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        let last = points[points.length - 1];
        let grad = ctx.createLinearGradient(
          points[0].x,
          points[0].y,
          last.x,
          last.y,
        );
        grad.addColorStop(0, "black");
        grad.addColorStop(1, "white");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      ripples.forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${r.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        r.radius += 1;
        r.alpha -= 0.02;
      });
      ripples = ripples.filter((r) => r.alpha > 0);

      requestAnimationFrame(draw);
    }
    draw();
  };

  /* Counter Odo
    -------------------------------------------------------------------------*/
  var counterOdo = () => {
    function isElementInViewport($el) {
      var top = $el.offset().top;
      var bottom = top + $el.outerHeight();
      var viewportTop = $(window).scrollTop();
      var viewportBottom = viewportTop + $(window).height();
      return bottom > viewportTop && top < viewportBottom;
    }
    if ($(".counter-scroll").length > 0 && $(".wg-counter").length > 0) {
      $(window).on("scroll", function () {
        $(".wg-counter").each(function () {
          var $counter = $(this);
          if (isElementInViewport($counter) && !$counter.hasClass("counted")) {
            $counter.addClass("counted");
            var targetNumber = $counter.find(".odometer").data("number");
            setTimeout(function () {
              $counter.find(".odometer").text(targetNumber);
            }, 0);
          }
        });
      });
    }
  };

  /* Setting Color
    -------------------------------------------------------------------------*/
  const settingColor = () => {
    if (!$(".settings-color").length) return;

    const COLOR_KEY = "selectedColorIndex";

    const savedIndex = localStorage.getItem(COLOR_KEY);

    if (savedIndex !== null) {
      setColor(savedIndex);
      setActiveItem(savedIndex - 1);
    }

    $(".choose-item").on("click", function () {
      const index = $(this).index();
      setColor(index + 1);
      setActiveItem(index);
      localStorage.setItem(COLOR_KEY, index + 1);
    });

    function setColor(index) {
      $("body").attr("data-color-primary", "color-primary-" + index);
    }

    function setActiveItem(index) {
      $(".choose-item").removeClass("active").eq(index).addClass("active");
    }
  };

  /* Open Menu
    -------------------------------------------------------------------------*/
  var openMbMenu = () => {
    $(".open-mb-menu").on("click", function () {
      $(".offcanvas-menu").addClass("show");
      $("body").addClass("overflow-hidden");
    });

    $(".close-mb-menu").on("click", function () {
      $(".offcanvas-menu").removeClass("show");
      $("body").removeClass("overflow-hidden");
    });
  };

  /* Click Active
    -------------------------------------------------------------------------*/
  var clickActive = () => {
    $(".btn-active").on("mouseenter", function () {
      var $btn = $(this);
      if ($btn.hasClass("active")) {
      } else {
        $(".main-action-active .btn-active").removeClass("active");
        $btn.addClass("active");
      }
    });
  };

  /* Selected Work - Custom High-Performance Swapper with Mobile Swipe
    -------------------------------------------------------------------------*/
  var selectedWorkSlider = function () {
    // Array holding all 17 projects (optimized WebP assets)
    var projects = [
      {
        title: "Toxic",
        year: "2026",
        src: "assets/images/section/001 Toixc.webp",
      },
      {
        title: "Dhurandhar The Revange",
        year: "2026",
        src: "assets/images/section/002vDR2.webp",
      },
      {
        title: "Dhurandhar",
        year: "2025",
        src: "assets/images/section/003 DR.webp",
      },
      {
        title: "Kartavya",
        year: "2026",
        src: "assets/images/section/004 KTY.webp",
      },
      {
        title: "Pushpa 2",
        year: "2024",
        src: "assets/images/section/005 001 PUSHPA.webp",
      },
      {
        title: "Animal",
        year: "2023",
        src: "assets/images/section/005 ANImal.webp",
      },
      {
        title: "Bhola Shankar",
        year: "2023",
        src: "assets/images/section/006 Bhola shankar.webp",
      },
      {
        title: "AdiPurush",
        year: "2023",
        src: "assets/images/section/007 ADIpurush.webp",
      },
      {
        title: "Shiddat",
        year: "2021",
        src: "assets/images/section/008 001 SD.webp",
      },
      {
        title: "Abeer Gulaal",
        year: "2025",
        src: "assets/images/section/008 002 AG.webp",
      },
      {
        title: "An Action Hero",
        year: "2022",
        src: "assets/images/section/008 Action hero.webp",
      },
      {
        title: "Heropanti 2",
        year: "2022",
        src: "assets/images/section/009 001 HP2.webp",
      },
      {
        title: "Bajao",
        year: "2023",
        src: "assets/images/section/009 Bajao.webp",
      },
      {
        title: "Neeyat",
        year: "2023",
        src: "assets/images/section/010 Neeyat.webp",
      },
      {
        title: "Operation Mayfair",
        year: "2023",
        src: "assets/images/section/011 Opration may fair.webp",
      },
      {
        title: "Sergeant",
        year: "2023",
        src: "assets/images/section/012 Sergeant.webp",
      },
      {
        title: "Hustlers",
        year: "2024",
        src: "assets/images/section/013 Hustler.webp",
      },
    ];

    var currentIndex = 0;
    var $section = $("#workScroll");
    var $title = $("#dynamic-title");
    var $image = $("#dynamic-image");
    var $year = $("#dynamic-project-year");
    var $tags = $("#dynamic-tags li");
    var autoPlayTimer;
    var fadeTimer = null;
    var transitionToken = 0;
    var preloadedImages = {}; // Cache to hold preloaded images

    function preloadImage(index) {
      if (!preloadedImages[index]) {
        var img = new Image();
        img.decoding = "async";
        img.src = encodeURI(projects[index].src);
        if (typeof img.decode === "function") {
          img.decode().catch(function () {});
        }
        preloadedImages[index] = img;
      }
      return preloadedImages[index];
    }

    function updateDOM(index) {
      var project = projects[index];
      var token = ++transitionToken;
      var targetSrc = encodeURI(project.src);
      var cached = preloadImage(index);

      if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
      }

      // Brief opacity fade for a smooth switch without animation lag
      $title.css("opacity", 0);
      $image.css("opacity", 0);

      fadeTimer = setTimeout(function () {
        if (token !== transitionToken) return;

        // Update Text & Metadata
        $title.text(project.title);
        var firstHalf = project.year.substring(0, 2);
        var secondHalf = project.year.substring(2, 4);
        $year.html(
          firstHalf + '<span class="text-primary">' + secondHalf + "</span>",
        );

        $tags.removeClass("active");
        $tags.eq(index).addClass("active");
        $title.css("opacity", 1);

        var imgEl = $image[0];
        var revealImage = function () {
          if (token !== transitionToken) return;
          $image.css("opacity", 1);
        };

        // Swap src and reveal only once the target image is ready
        $image.attr("alt", project.title);
        if (cached && cached.complete && cached.naturalWidth > 0) {
          imgEl.src = targetSrc;
          revealImage();
        } else {
          imgEl.onload = function () {
            imgEl.onload = null;
            imgEl.onerror = null;
            revealImage();
          };
          imgEl.onerror = function () {
            imgEl.onload = null;
            imgEl.onerror = null;
            revealImage();
          };
          imgEl.src = targetSrc;
          if (imgEl.complete && imgEl.naturalWidth > 0) {
            imgEl.onload = null;
            imgEl.onerror = null;
            revealImage();
          }
        }
      }, 140);

      // Preload adjacent projects so both next and prev switch instantly
      var nextIndex = (index + 1) % projects.length;
      var prevIndex = (index - 1 + projects.length) % projects.length;
      preloadImage(nextIndex);
      preloadImage(prevIndex);
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % projects.length;
      updateDOM(currentIndex);
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + projects.length) % projects.length;
      updateDOM(currentIndex);
    }

    function startAutoPlay() {
      clearInterval(autoPlayTimer);
      autoPlayTimer = setInterval(function () {
        if (document.hidden || !$section.length) return;
        var rect = $section[0].getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          nextSlide();
        }
      }, 6000);
    }

    // Button Clicks
    $("#btn-next-work")
      .off("click")
      .on("click", function (e) {
        e.preventDefault();
        nextSlide();
        startAutoPlay();
      });

    $("#btn-prev-work")
      .off("click")
      .on("click", function (e) {
        e.preventDefault();
        prevSlide();
        startAutoPlay();
      });

    // Mobile Touch Swipe Support (swipe left = next, swipe right = prev)
    var swipeTarget = document.querySelector("#workScroll .content-wrap-1");
    if (swipeTarget && !swipeTarget.dataset.swipeBound) {
      swipeTarget.dataset.swipeBound = "1";
      var touchStartX = 0;
      var touchStartY = 0;

      swipeTarget.addEventListener(
        "touchstart",
        function (e) {
          if (!e.touches || e.touches.length !== 1) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true },
      );

      swipeTarget.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches || e.changedTouches.length !== 1) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          var dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) {
              nextSlide();
            } else {
              prevSlide();
            }
            startAutoPlay();
          }
        },
        { passive: true },
      );
    }

    // Init
    if ($title.length && $image.length) {
      preloadImage(0);
      preloadImage(1);
      preloadImage(projects.length - 1);
      startAutoPlay();
    }
  };

  /* Lightweight Services Slider (High Performance)
    -------------------------------------------------------------------------*/
  var lightweightServicesSlider = function () {
    if ($("#serviceScroll").length === 0) return;

    var servicesData = [
      {
        // 01
        title: "VFX & CGI",
        desc: "Seamless compositing, green screen removal, and clean-ups to 3D modelling, animation, CGI evironments, and realistic product visuals.",
        bg: "assets/images/section/Services_bg_001.webp",
        main: "assets/images/section/VFX  CGI.webp",
        next: "assets/images/section/Animation  Motion Design.webp",
        features: [
          "VFX",
          "Compositing",
          "Roto & Paint",
          "3D & CGI",
          "Matte Painting & FX",
        ],
      },
      {
        // 02
        title: "Animation & Motion Design",
        desc: "Turning ideas, messages, and visuals into movement that holds attention. From 2D and 3D animation to motion graphics, title sequences, and animated explainers.",
        bg: "assets/images/section/Services_bg_002.webp",
        main: "assets/images/section/Animation  Motion Design.webp",
        next: "assets/images/section/Film  Video Production.webp",
        features: [
          "2D / 3D Animation",
          "Motion Graphics",
          "Titles",
          "Explainers",
          "Brand Animation",
        ],
      },
      {
        // 03
        title: "Film & Video Production",
        desc: "From the first idea to the final shot, we help bring your vision to life on screen.",
        bg: "assets/images/section/Services_bg_003.webp",
        main: "assets/images/section/Film  Video Production.webp",
        next: "assets/images/section/Post-Production.webp",
        features: [
          "Film Production",
          "Ad Films",
          "Brand Films",
          "Music Videos",
          "AI Films",
        ],
      },
      {
        // 04
        title: "Post-Production",
        desc: "We bring footage together through editing, colour grading, sound design, visual effects, and finishing to create a seamless final film.",
        bg: "assets/images/section/Services_bg_001.webp",
        main: "assets/images/section/Post-Production.webp",
        next: "assets/images/section/AI Creative Studio.webp",
        features: ["Editing", "Colour", "VFX", "Finishing", "Mastering & QC"],
      },
      {
        // 05
        title: "AI Creative Studio",
        desc: "With the use of AI as a creative tool, we help brands and filmmakers explore new possibilities, speed up ideation, and create distinctive content while keeping the original vision at the centre.",
        bg: "assets/images/section/Services_bg_002.webp",
        main: "assets/images/section/AI Creative Studio.webp",
        next: "assets/images/section/DCP  Mastering.webp",
        features: [
          "AI Filmmaking",
          "AI Animation",
          "AI VFX",
          "Generative Content",
          "AI Commercials",
        ],
      },
      {
        // 06
        title: "DCP & Mastering",
        desc: "We provide Digital Cinema Package (DCP) creation, mastering, format conversion, and delivery preparation to help ensure your content meets the technical requirements of its intended platform.",
        bg: "assets/images/section/Services_bg_003.webp",
        main: "assets/images/section/DCP  Mastering.webp",
        next: "assets/images/section/Virtual Production.webp",
        features: ["DCP", "2K / 4K Masters", "OTT Delivery", "Broadcast", "QC"],
      },
      {
        // 07
        title: "Virtual Production",
        desc: "Whether you need a location that doesn’t exist or greater creative control over a shoot, we help bring the environment to you while making the most of your production time and resources.",
        bg: "assets/images/section/Services_bg_001.webp",
        main: "assets/images/section/Virtual Production.webp",
        next: "assets/images/section/Design  Branding.webp",
        features: ["Virtual Sets", "Green Screen", "XR", "Real-Time CGI"],
      },
      {
        // 08
        title: "Design & Branding",
        desc: "We create brand identities, logos, campaign visuals, key art, and digital designs that reflect your personality and communicate what sets you apart.",
        bg: "assets/images/section/Services_bg_003.webp",
        main: "assets/images/section/Design  Branding.webp",
        next: "assets/images/section/VFX  CGI.webp", // Loops back to the first one
        features: [
          "Graphic Design",
          "Posters",
          "Key Visuals",
          "Branding",
          "Digital Campaigns",
        ],
      },
    ];

    var currentIndex = 0;
    var timer;
    var srvFadeTimer = null;
    var srvToken = 0;
    var $section = $("#serviceScroll");
    var $bgContainer = $("#dyn-srv-bg-container");
    var $bgImg = $("#dyn-srv-bg");
    var $mainContainer = $("#dyn-srv-main-container");
    var $mainImg = $("#dyn-srv-main-img");
    var $thumbContainer = $("#dyn-srv-thumb-container");
    var $thumbImg = $("#dyn-srv-thumb");
    var $textContainer = $("#dyn-srv-text-container");
    var $title = $("#dyn-srv-title");
    var $desc = $("#dyn-srv-desc");
    var $features = $("#dyn-srv-features");

    function preload(index) {
      var item = servicesData[index];
      [item.main, item.next, item.bg].forEach(function (src) {
        var img = new Image();
        img.decoding = "async";
        img.src = encodeURI(src);
      });
    }

    function updateServiceDOM(index) {
      var data = servicesData[index];
      var token = ++srvToken;
      if (srvFadeTimer) {
        clearTimeout(srvFadeTimer);
        srvFadeTimer = null;
      }

      // Fade out
      $bgContainer.css("opacity", 0);
      $mainContainer.css("opacity", 0);
      $thumbContainer.css("opacity", 0);
      $textContainer.css("opacity", 0);

      srvFadeTimer = setTimeout(function () {
        if (token !== srvToken) return;

        // Update values
        $bgImg.attr("src", encodeURI(data.bg));
        $mainImg.attr("src", encodeURI(data.main));
        $thumbImg.attr("src", encodeURI(data.next));
        $title.text(data.title);
        $desc.text(data.desc);

        var featuresHtml = "";
        for (var i = 0; i < data.features.length; i++) {
          featuresHtml +=
            '<li class="letter-space--1"><span class="text-primary">//</span> ' +
            data.features[i] +
            "</li>";
        }
        $features.html(featuresHtml);

        // Fade back in
        $bgContainer.css("opacity", 1);
        $mainContainer.css("opacity", 1);
        $thumbContainer.css("opacity", 1);
        $textContainer.css("opacity", 1);
      }, 240);

      preload((index + 1) % servicesData.length);
      preload((index - 1 + servicesData.length) % servicesData.length);
    }

    function autoSlide() {
      if (document.hidden || !$section.length) return;
      var rect = $section[0].getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        currentIndex = (currentIndex + 1) % servicesData.length;
        updateServiceDOM(currentIndex);
      }
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(autoSlide, 8000); // 8 seconds
    }

    // Button Clicks (Now targeting both Desktop and Mobile buttons)
    $("#btn-srv-next, #btn-srv-next-mob")
      .off("click")
      .on("click", function (e) {
        e.preventDefault();
        currentIndex = (currentIndex + 1) % servicesData.length;
        updateServiceDOM(currentIndex);
        resetTimer();
      });

    $("#btn-srv-prev, #btn-srv-prev-mob")
      .off("click")
      .on("click", function (e) {
        e.preventDefault();
        currentIndex =
          (currentIndex - 1 + servicesData.length) % servicesData.length;
        updateServiceDOM(currentIndex);
        resetTimer();
      });

    // Touch swipe support on Services card
    var srvSwipeEl = document.getElementById("dyn-srv-main-container");
    if (srvSwipeEl && !srvSwipeEl.dataset.swipeBound) {
      srvSwipeEl.dataset.swipeBound = "1";
      var srvStartX = 0;
      var srvStartY = 0;
      srvSwipeEl.addEventListener(
        "touchstart",
        function (e) {
          if (!e.touches || e.touches.length !== 1) return;
          srvStartX = e.touches[0].clientX;
          srvStartY = e.touches[0].clientY;
        },
        { passive: true },
      );
      srvSwipeEl.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches || e.changedTouches.length !== 1) return;
          var dx = e.changedTouches[0].clientX - srvStartX;
          var dy = e.changedTouches[0].clientY - srvStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) {
              currentIndex = (currentIndex + 1) % servicesData.length;
            } else {
              currentIndex =
                (currentIndex - 1 + servicesData.length) % servicesData.length;
            }
            updateServiceDOM(currentIndex);
            resetTimer();
          }
        },
        { passive: true },
      );
    }

    preload(1);
    resetTimer();
  };

  /* Show Team Section
    -------------------------------------------------------------------------*/
  var showTeamSection = function () {
    $("#show-team-btn").on("click", function (e) {
      e.preventDefault();
      var $teamSection = $("#teamScroll");

      // Slide the section down over 600ms
      $teamSection.slideDown(600, function () {
        // Refresh GSAP ScrollTrigger so animations inside the team section work
        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.refresh();
        }

        // Smooth scroll down to the newly opened section
        $("html, body").animate(
          {
            scrollTop: $teamSection.offset().top - 80,
          },
          800,
        );
      });
    });
  };

  /* Deferred & Viewport-Aware Video Loading (Fixes Initial Load Speed)
    -------------------------------------------------------------------------*/
  var initLazyVideos = function () {
    var saveData = navigator.connection && navigator.connection.saveData;
    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saveData || reducedMotion) return;

    function loadAndPlay(videoEl, src, type) {
      if (!videoEl || videoEl.dataset.loaded) return;
      videoEl.dataset.loaded = "1";
      videoEl.innerHTML = '<source src="' + src + '" type="' + type + '">';
      videoEl.load();
      var playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }

    // 1. Load Hero Video after initial paint/load so it never blocks FCP/LCP
    var startHeroVideo = function () {
      var heroVid = document.getElementById("hero-video");
      loadAndPlay(heroVid, "assets/images/video/corridor.webm", "video/webm");
    };

    if (document.readyState === "complete") {
      setTimeout(startHeroVideo, 150);
    } else {
      $(window).on("load", function () {
        setTimeout(startHeroVideo, 150);
      });
    }

    // 2. Load About Us Video (12.45 MB) only when scrolled near #aboutScroll
    var aboutVid = document.getElementById("about-video");
    if (aboutVid) {
      if ("IntersectionObserver" in window) {
        var aboutObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                loadAndPlay(aboutVid, "assets/images/video/Video.mp4", "video/mp4");
                aboutObserver.disconnect();
              }
            });
          },
          { rootMargin: "500px 0px" },
        );
        aboutObserver.observe(aboutVid);
      } else {
        setTimeout(function () {
          loadAndPlay(aboutVid, "assets/images/video/Video.mp4", "video/mp4");
        }, 2000);
      }
    }
  };

  /* Prevent decorative "#" links from jumping scroll position on mobile taps
    -------------------------------------------------------------------------*/
  var preventDummyLinks = function () {
    $(document).on(
      "click",
      '#dynamic-tags a[href="#"], .infiniteSlide .app_icon[href="#"], .wg-process .title a[href="#"]',
      function (e) {
        e.preventDefault();
      },
    );
  };

  /* Dom Ready
    -------------------------------------------------------------------------*/
  $(function () {
    infiniteSlide();
    updateClock();
    cursorTrail();
    goTop();
    counterOdo();
    openMbMenu();
    clickActive();
    selectedWorkSlider();
    lightweightServicesSlider();
    showTeamSection();
    preventDummyLinks();
    initLazyVideos();
  });
})(jQuery);
