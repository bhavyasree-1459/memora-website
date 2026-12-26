(function () {
  var BASE_W = 1050;
  var BASE_H = 700;
  var DESIGN_W = 1440;
  var MOBILE_BREAKPOINT = 900;

  function fitCardStage() {
    var wrap = document.getElementById('card-wrap');
    var scene = document.getElementById('card-scene');
    if (!wrap || !scene) return;

    var vw = document.documentElement.clientWidth;
    var vh = document.documentElement.clientHeight;
    var scale;

    if (vw <= MOBILE_BREAKPOINT) {
      var availableW = Math.max(260, vw - 24);
      scale = Math.min(availableW / BASE_W, 1);
      wrap.style.top = '';
    } else {
      scale = Math.min(vw / DESIGN_W, Math.max(vh / 800, 0.65));
      scale = Math.min(scale, 1.05);
      wrap.style.top = Math.round(90 * scale) + 'px';
    }

    wrap.style.width = Math.round(BASE_W * scale) + 'px';
    wrap.style.height = Math.round(BASE_H * scale) + 'px';
    scene.style.transform = 'scale(' + scale + ')';
  }

  function replayCardAnimation() {
    var wrap = document.getElementById('card-wrap');
    var scene = document.getElementById('card-scene');
    if (!wrap || !scene) return;

    wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });

    var animated = scene.querySelectorAll('.card-cover-back, .card-cover-front, .card-glow');
    for (var i = 0; i < animated.length; i++) {
      animated[i].style.animation = 'none';
    }
    void scene.offsetWidth;
    for (var j = 0; j < animated.length; j++) {
      animated[j].style.animation = '';
    }
  }

  var demoBtn = document.querySelector('.btn-secondary');
  if (demoBtn) {
    demoBtn.addEventListener('click', replayCardAnimation);
  }

  var menuToggle = document.querySelector('.menu-toggle');
  var primaryNav = document.getElementById('primary-nav');
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    var navLinks = primaryNav.querySelectorAll('a');
    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    }
  }

  var createBtns = document.querySelectorAll('.hero .btn-primary, .closing-cta .btn-primary');
  for (var b = 0; b < createBtns.length; b++) {
    createBtns[b].addEventListener('click', function () {
      window.location.href = 'create.html';
    });
  }

  var occasionRoutes = {
    Birthdays: 'birthday.html',
    Anniversaries: 'anniversary.html',
    Graduations: 'graduation.html',
    Friendships: 'friendship.html',
    Festivals: 'festival.html',
  };
  var homeOccasionCards = document.querySelectorAll('#occasions .occasion-card');
  for (var oc = 0; oc < homeOccasionCards.length; oc++) {
    (function (card) {
      var titleEl = card.querySelector('.occasion-title');
      var key = titleEl ? titleEl.textContent.trim() : '';
      var targetUrl = occasionRoutes[key];
      if (!targetUrl) return;

      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      card.addEventListener('click', function () {
        window.location.href = targetUrl;
      });
      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          window.location.href = targetUrl;
        }
      });
    })(homeOccasionCards[oc]);
  }

  var occasionCards = document.querySelectorAll('.occasion-select-card');
  var continueBtn = document.getElementById('continue-occasion-btn');
  var occasionStatus = document.getElementById('occasion-status');
  var selectedOccasion = '';

  if (occasionCards.length && continueBtn) {
    for (var c = 0; c < occasionCards.length; c++) {
      occasionCards[c].addEventListener('click', function () {
        for (var j = 0; j < occasionCards.length; j++) {
          occasionCards[j].classList.remove('is-selected');
          occasionCards[j].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-selected');
        this.setAttribute('aria-checked', 'true');
        selectedOccasion = this.getAttribute('data-occasion') || '';
        continueBtn.disabled = !selectedOccasion;
        if (occasionStatus) {
          occasionStatus.textContent = '';
        }
      });
    }

    continueBtn.addEventListener('click', function () {
      if (!selectedOccasion) return;
      try {
        localStorage.setItem('memoraSelectedOccasion', selectedOccasion);
        sessionStorage.setItem('memoraSelectedOccasion', selectedOccasion);
      } catch (err) {}
      if (occasionStatus) {
        occasionStatus.textContent = selectedOccasion + ' selected — ready for the Theme Selection step.';
      }
    });
  }

  window.addEventListener('resize', fitCardStage);
  fitCardStage();

  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      for (var r = 0; r < revealEls.length; r++) {
        revealEls[r].classList.add('is-visible');
      }
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var e = 0; e < entries.length; e++) {
            if (entries[e].isIntersecting) {
              entries[e].target.classList.add('is-visible');
              observer.unobserve(entries[e].target);
            }
          }
        },
        { threshold: 0.12 }
      );
      for (var idx = 0; idx < revealEls.length; idx++) {
        observer.observe(revealEls[idx]);
      }
    }
  }
})();
