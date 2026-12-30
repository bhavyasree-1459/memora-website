(function () {
  var THEME_CONFIG = {
    'butterfly-garden': {
      label: 'Butterfly Garden',
      instruction: 'Click the butterflies to collect them',
      itemLabels: [
        'Orange Monarch butterfly',
        'Blue Morpho butterfly',
        'Yellow Swallowtail butterfly',
      ],
    },
    'balloon-of-wishes': {
      label: 'Balloon of Wishes',
      instruction: 'Pop the balloons to open your wishes',
      itemLabels: [
        'Rose gold balloon',
        'Champagne gold balloon',
        'Royal purple balloon',
      ],
    },
    'treasure-of-memories': {
      label: 'Treasure of Memories',
      instruction: 'Find the three keys to open the boxes',
      itemLabels: ['First gold treasure box', 'Second gold treasure box', 'Third gold treasure box'],
      keyLabels: [
        'Golden key hidden near the vase',
        'Golden key hidden under the books',
        'Golden key hidden beside the candle',
      ],
    },
    'gift-of-memories': {
      label: 'The Gift of Memories',
      instruction: 'Click each wrapped gift to open a memory',
      itemLabels: ['First wrapped gift box', 'Second wrapped gift box', 'Third wrapped gift box'],
    },
    'lanterns-of-love': {
      label: 'Lanterns of Love',
      occasion: 'Anniversary',
      backUrl: 'anniversary.html',
      pageTitle: 'An Anniversary Surprise — Memora',
      instruction: 'Tap each glowing lantern to release a wish',
      itemLabels: [
        'First glowing sky lantern',
        'Second glowing sky lantern',
        'Third glowing sky lantern',
      ],
      defaultWishes: [
        'Here is to every quiet morning and golden evening we have shared.',
        'May our love keep rising higher with every passing year.',
        'Grateful for today, and excited for every chapter still ahead.',
      ],
    },
    'messages-in-a-bottle': {
      label: 'Messages in a Bottle',
      occasion: 'Anniversary',
      backUrl: 'anniversary.html',
      pageTitle: 'An Anniversary Surprise — Memora',
      instruction: 'Tap each bottle bobbing in the waves',
      itemLabels: [
        'First message in a bottle',
        'Second message in a bottle',
        'Third message in a bottle',
      ],
      defaultWishes: [
        'Here is to every quiet morning and golden evening we have shared.',
        'May our love keep rising higher with every passing year.',
        'Grateful for today, and excited for every chapter still ahead.',
      ],
    },
    'pieces-of-us': {
      label: 'Pieces of Us',
      occasion: 'Anniversary',
      backUrl: 'anniversary.html',
      pageTitle: 'An Anniversary Surprise — Memora',
      instruction: 'Tap each puzzle piece on the table to complete your photo',
      itemLabels: [
        'First photo puzzle piece',
        'Second photo puzzle piece',
        'Third photo puzzle piece',
      ],
      defaultWishes: [
        'Here is to every quiet morning and golden evening we have shared.',
        'May our love keep rising higher with every passing year.',
        'Grateful for today, and excited for every chapter still ahead.',
      ],
    },
    'written-in-the-stars': {
      label: 'Written in the Stars',
      occasion: 'Anniversary',
      backUrl: 'anniversary.html',
      pageTitle: 'An Anniversary Surprise — Memora',
      totalItems: 2,
      instruction: 'Tap each glowing star to read a partner’s message',
      itemLabels: [
        'First partner star',
        'Second partner star',
      ],
      defaultWishes: [
        'Under every sky, my heart still finds its way to yours.',
        'Two souls, one constellation, forever written in the stars.',
      ],
    },
    'sands-of-success': {
      label: 'Sands of Success',
      occasion: 'Graduation',
      backUrl: 'graduation.html',
      pageTitle: 'A Graduation Surprise — Memora',
      instruction: 'Tap each hourglass on the desk — Past, Present, and Future',
      itemLabels: [
        'Past hourglass',
        'Present hourglass',
        'Future hourglass',
      ],
      hourglassLabels: ['Past', 'Present', 'Future'],
      defaultWishes: [
        'Every late night and quiet effort brought you to this moment.',
        'Stand proud today—you earned every bit of this celebration.',
        'May every road ahead open to bold dreams and bright horizons.',
      ],
    },
    'paper-planes-of-dreams': {
      label: 'Paper Planes of Dreams',
      occasion: 'Graduation',
      backUrl: 'graduation.html',
      pageTitle: 'A Graduation Surprise — Memora',
      instruction: 'Tap each paper plane gliding across the sky',
      itemLabels: [
        'First soaring paper plane',
        'Second soaring paper plane',
        'Third soaring paper plane',
      ],
      defaultWishes: [
        'Every late night and quiet effort brought you to this moment.',
        'Stand proud today—you earned every bit of this celebration.',
        'May every road ahead open to bold dreams and bright horizons.',
      ],
    },
    'sealed-with-pride': {
      label: 'Sealed with Pride',
      occasion: 'Graduation',
      backUrl: 'graduation.html',
      pageTitle: 'A Graduation Surprise — Memora',
      instruction: 'Tap each wax-sealed envelope on the desk',
      itemLabels: [
        'First sealed envelope',
        'Second sealed envelope',
        'Third sealed envelope',
      ],
      defaultWishes: [
        'Every late night and quiet effort brought you to this moment.',
        'Stand proud today—you earned every bit of this celebration.',
        'May every road ahead open to bold dreams and bright horizons.',
      ],
    },
    'moments-under-glass': {
      label: 'Moments Under Glass',
      occasion: 'Graduation',
      backUrl: 'graduation.html',
      pageTitle: 'A Graduation Surprise — Memora',
      instruction: 'Tap each glass dome to illuminate a keepsake memory',
      itemLabels: [
        'Graduation cap under glass dome',
        'Stack of books under glass dome',
        'Diploma scroll under glass dome',
      ],
      defaultWishes: [
        'Every late night and quiet effort brought you to this moment.',
        'Stand proud today—you earned every bit of this celebration.',
        'May every road ahead open to bold dreams and bright horizons.',
      ],
    },
    'two-peas-in-a-pod': {
      label: 'Two Peas in a Pod',
      occasion: 'Friendship',
      backUrl: 'friendship.html',
      pageTitle: 'A Friendship Surprise — Memora',
      totalItems: 2,
      instruction: 'Tap the pod to open it',
      itemLabels: ['First pea in the pod', 'Second pea in the pod'],
      defaultWishes: [
        'Every laugh we share turns an ordinary day into a favourite memory.',
        'No matter where life takes us, you will always feel like home.',
      ],
    },
    'pinky-promise': {
      label: 'Pinky Promise',
      occasion: 'Friendship',
      backUrl: 'friendship.html',
      pageTitle: 'A Friendship Surprise — Memora',
      totalItems: 3,
      instruction: 'Tap each charm on the branch to reveal a promise',
      itemLabels: ['Never leave', 'Always support', 'Forever friends'],
      defaultWishes: [
        'No matter how far life takes us, I will always be right here for you.',
        'Through every high and low, you will always have me in your corner.',
        'Some friendships are meant to last a lifetime — ours is one of them.',
      ],
    },
    'our-little-universe': {
      label: 'Our Little Universe',
      occasion: 'Friendship',
      backUrl: 'friendship.html',
      pageTitle: 'A Friendship Surprise — Memora',
      totalItems: 3,
      instruction: 'Tap each glowing charm on the tree to bring it into bloom',
      itemLabels: ['Laughter', 'Trust', 'Memories'],
      defaultWishes: [
        'For every inside joke and laugh that turned ordinary days into magic.',
        'For always being the safe place I can turn to without hesitation.',
        'For all the memories we have made — and the universe still ahead of us.',
      ],
    },
    'our-secret-language': {
      label: 'Our Secret Language',
      occasion: 'Friendship',
      backUrl: 'friendship.html',
      pageTitle: 'A Friendship Surprise — Memora',
      totalItems: 3,
      instruction: 'Tap Fist Bump to begin your secret handshake',
      itemLabels: ['Fist Bump', 'High Five', 'Pinky Lock'],
      defaultWishes: [
        'That unspoken look we share before we both burst out laughing.',
        'Celebrating every win together — big or ridiculously small.',
        'No matter how much time passes, our secret language never fades.',
      ],
    },
    'diya-glow': {
      label: 'Diya Glow',
      occasion: 'Festival',
      backUrl: 'festival.html',
      pageTitle: 'A Festival Surprise — Memora',
      totalItems: 3,
      instruction: 'Tap each diya on the courtyard floor to light it',
      itemLabels: ['First earthen diya', 'Second earthen diya', 'Third earthen diya'],
      defaultWishes: [
        'May every corner of your home glow with warmth, peace, and quiet joy.',
        'Wishing you bright moments, cherished laughter, and light that stays.',
        'May this festive season bring new hope and lasting happiness.',
      ],
    },
  };

  var DEFAULT_DATA = {
    themeId: 'butterfly-garden',
    name: 'Someone Special',
    mainMessage: 'Every photo holds a moment we never want to forget.',
    wishes: [
      'Wishing you a year filled with warmth and quiet joy.',
      'May every new chapter bring moments worth keeping.',
      'Here is to celebrating you today and always.',
    ],
    wishPhotos: ['', '', ''],
    photoDataUrl: '',
  };

  function getUrlTheme() {
    try {
      var params = new URLSearchParams(window.location.search);
      var t = params.get('theme') || '';
      return THEME_CONFIG[t] ? t : '';
    } catch (e) {
      return '';
    }
  }

  function normalizeData(parsed) {
    var urlTheme = getUrlTheme();
    if (!parsed) {
      var fallbackTid = urlTheme || DEFAULT_DATA.themeId;
      var fallbackCfg = THEME_CONFIG[fallbackTid];
      return {
        themeId: fallbackTid,
        name: DEFAULT_DATA.name,
        friendNames: ['Friend 1', 'Friend 2'],
        mainMessage: DEFAULT_DATA.mainMessage,
        wishes: (fallbackCfg && fallbackCfg.defaultWishes ? fallbackCfg.defaultWishes : DEFAULT_DATA.wishes).slice(),
        wishPhotos: DEFAULT_DATA.wishPhotos.slice(),
        photoDataUrl: '',
      };
    }
    var rawTid = parsed.themeId === 'gift-surprise' ? 'gift-of-memories' : parsed.themeId;
    var resolvedTid = urlTheme || (THEME_CONFIG[rawTid] ? rawTid : DEFAULT_DATA.themeId);
    var resolvedCfg = THEME_CONFIG[resolvedTid];
    var defaultWishes = (resolvedCfg && resolvedCfg.defaultWishes) || DEFAULT_DATA.wishes;
    var fNames = Array.isArray(parsed.friendNames) && parsed.friendNames.length >= 2
      ? [
          (parsed.friendNames[0] || '').trim() || 'Friend 1',
          (parsed.friendNames[1] || '').trim() || 'Friend 2',
        ]
      : ['Friend 1', 'Friend 2'];
    return {
      themeId: resolvedTid,
      name: (parsed.name || '').trim() || DEFAULT_DATA.name,
      friendNames: fNames,
      mainMessage: (parsed.mainMessage || '').trim() || DEFAULT_DATA.mainMessage,
      wishes: Array.isArray(parsed.wishes) && parsed.wishes.length === 3 ? parsed.wishes : defaultWishes,
      wishPhotos: Array.isArray(parsed.wishPhotos) && parsed.wishPhotos.length === 3 ? parsed.wishPhotos : ['', '', ''],
      photoDataUrl: parsed.photoDataUrl || '',
    };
  }

  function startWithData(data) {
    var theme = THEME_CONFIG[data.themeId];
    var stageSection = document.getElementById('surprise-stage-section');
    var cardSection = document.getElementById('surprise-card-section');

    if (document.body) document.body.setAttribute('data-theme', data.themeId);
    if (theme && theme.pageTitle) document.title = theme.pageTitle;
    var backLink = document.querySelector('.occasion-header .back-home-link');
    if (backLink && theme && theme.backUrl) backLink.setAttribute('href', theme.backUrl);

    if (data.themeId === 'butterfly-garden') {
      initButterflyGarden();
      return;
    }

    initCinematicSceneTheme();

  function initButterflyGarden() {
    var gardenExp = document.getElementById('butterfly-garden-experience');
    if (!gardenExp) return;
    if (stageSection) stageSection.hidden = true;
    if (cardSection) cardSection.hidden = true;
    gardenExp.hidden = false;

    var gardenCounter = document.getElementById('garden-counter');
    var gardenPrompt = document.getElementById('garden-prompt');
    var flightArea = document.getElementById('garden-flight-area');
    var jarWrap = document.getElementById('garden-jar-wrap');
    var jarButterflies = document.getElementById('jar-butterflies');
    var wishModal = document.getElementById('garden-wish-modal');
    var modalMessage = document.getElementById('garden-modal-message');
    var modalCloseBtn = document.getElementById('garden-modal-close');
    var gardenCardOverlay = document.getElementById('garden-card-overlay');
    var gardenCard3d = document.getElementById('garden-card-3d');
    var gardenCardName = document.getElementById('garden-card-name');
    var gardenCardMsg = document.getElementById('garden-card-message');
    var gardenPhotoImg = document.getElementById('garden-photo-img');
    var gardenPhotoPh = document.getElementById('garden-photo-placeholder');
    var gardenMonogram = document.getElementById('garden-monogram');
    var gardenReplayBtn = document.getElementById('garden-replay-btn');

    if (gardenCardName) gardenCardName.textContent = data.name;
    if (gardenCardMsg) gardenCardMsg.textContent = data.mainMessage;
    if (data.photoDataUrl && gardenPhotoImg && gardenPhotoPh) {
      gardenPhotoImg.src = data.photoDataUrl;
      gardenPhotoImg.hidden = false;
      gardenPhotoPh.hidden = true;
    } else if (gardenMonogram) {
      gardenMonogram.textContent = (data.name.charAt(0) || 'M').toUpperCase();
    }

    var itemCount = 3;
    var collected = [false, false, false];
    var activeIdx = -1;
    var lastTriggerBtn = null;
    var finaleTimer = null;
    var openTimer = null;

    function isReducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function updateGardenCounter() {
      var n = 0;
      for (var i = 0; i < collected.length; i++) {
        if (collected[i]) n++;
      }
      if (gardenCounter) gardenCounter.textContent = n + '/3 collected';
      return n;
    }

    function buildRealisticButterfly(idx) {
      var species = ['monarch', 'morpho', 'swallowtail'][idx] || 'monarch';
      return (
        '<span class="butterfly-3d butterfly-' + species + '" aria-hidden="true">' +
        '<span class="wing-half wing-left"></span>' +
        '<span class="wing-half wing-right"></span>' +
        '</span>'
      );
    }

    function buildGardenButterflies() {
      if (!flightArea) return;
      flightArea.innerHTML = '';
      for (var i = 0; i < itemCount; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'garden-butterfly garden-butterfly-' + (idx + 1);
          btn.setAttribute('aria-label', theme.itemLabels[idx]);
          btn.innerHTML = buildRealisticButterfly(idx);
          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastTriggerBtn = btn;
            if (modalMessage) modalMessage.textContent = data.wishes[idx] || DEFAULT_DATA.wishes[idx];
            if (wishModal) wishModal.hidden = false;
            if (modalCloseBtn) modalCloseBtn.focus();
          });
          flightArea.appendChild(btn);
        })(i);
      }
    }

    function addButterflyToJar(idx) {
      if (!jarButterflies) return;
      var mini = document.createElement('div');
      mini.className = 'jar-butterfly jar-butterfly-' + (idx + 1);
      mini.setAttribute('aria-hidden', 'true');
      mini.innerHTML = buildRealisticButterfly(idx);
      jarButterflies.appendChild(mini);
    }

    function closeWishModalAndCollect() {
      if (wishModal) wishModal.hidden = true;
      if (activeIdx < 0 || collected[activeIdx]) {
        if (lastTriggerBtn) lastTriggerBtn.focus();
        return;
      }

      var idx = activeIdx;
      collected[idx] = true;
      var flyingBtn = flightArea ? flightArea.querySelector('.garden-butterfly-' + (idx + 1)) : null;

      if (flyingBtn && jarWrap && !isReducedMotion()) {
        var bRect = flyingBtn.getBoundingClientRect();
        var jRect = jarWrap.getBoundingClientRect();
        var dx = jRect.left + jRect.width / 2 - (bRect.left + bRect.width / 2);
        var dy = jRect.top + jRect.height / 2 - (bRect.top + bRect.height / 2);
        flyingBtn.style.animation = 'none';
        flyingBtn.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease 0.2s';
        flyingBtn.style.transform = 'translate(' + Math.round(dx) + 'px, ' + Math.round(dy) + 'px) scale(0.45)';
        flyingBtn.style.opacity = '0';
        flyingBtn.disabled = true;
        setTimeout(function () {
          flyingBtn.hidden = true;
          addButterflyToJar(idx);
        }, 720);
      } else {
        if (flyingBtn) flyingBtn.hidden = true;
        addButterflyToJar(idx);
      }

      var total = updateGardenCounter();
      activeIdx = -1;

      if (total === 3) {
        if (gardenPrompt) gardenPrompt.textContent = 'All three wishes collected!';
        var delay = isReducedMotion() ? 300 : 850;
        finaleTimer = setTimeout(function () {
          if (jarWrap) jarWrap.classList.add('is-glowing');
          if (jarButterflies) jarButterflies.classList.add('is-rising');
          openTimer = setTimeout(function () {
            if (gardenCardOverlay) gardenCardOverlay.hidden = false;
            if (gardenCard3d) {
              gardenCard3d.classList.remove('is-open');
              setTimeout(function () {
                gardenCard3d.classList.add('is-open');
              }, 80);
            }
          }, isReducedMotion() ? 200 : 1200);
        }, delay);
      }
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeWishModalAndCollect);
    }

    if (wishModal) {
      wishModal.addEventListener('click', function (ev) {
        if (ev.target === wishModal) closeWishModalAndCollect();
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && wishModal && !wishModal.hidden) {
        closeWishModalAndCollect();
      }
    });

    function resetGardenExperience() {
      if (finaleTimer) {
        clearTimeout(finaleTimer);
        finaleTimer = null;
      }
      if (openTimer) {
        clearTimeout(openTimer);
        openTimer = null;
      }
      collected = [];
      for (var ri = 0; ri < itemCount; ri++) collected.push(false);
      activeIdx = -1;
      updateGardenCounter();
      if (gardenPrompt) gardenPrompt.textContent = 'Click the butterflies to collect them';
      if (jarButterflies) {
        jarButterflies.innerHTML = '';
        jarButterflies.classList.remove('is-rising');
      }
      if (jarWrap) jarWrap.classList.remove('is-glowing');
      if (gardenCard3d) gardenCard3d.classList.remove('is-open');
      if (gardenCardOverlay) gardenCardOverlay.hidden = true;
      if (wishModal) wishModal.hidden = true;
      buildGardenButterflies();
    }

    if (gardenReplayBtn) {
      gardenReplayBtn.addEventListener('click', resetGardenExperience);
    }

    resetGardenExperience();
    setTimeout(function () {
      gardenExp.classList.add('is-entered');
    }, 60);
  }

  function initCinematicSceneTheme() {
    var sceneExp = document.getElementById('scene-experience');
    if (!sceneExp) return;
    if (stageSection) stageSection.hidden = true;
    if (cardSection) cardSection.hidden = true;
    sceneExp.hidden = false;

    var sceneThemeLabel = document.getElementById('scene-theme-label');
    var sceneCounter = document.getElementById('scene-counter');
    var scenePrompt = document.getElementById('scene-prompt');
    var sceneFlightArea = document.getElementById('scene-flight-area');
    var sceneTargetZone = document.getElementById('scene-target-zone');
    var sceneWishModal = document.getElementById('scene-wish-modal');
    var sceneModalTitle = document.getElementById('scene-modal-title');
    var sceneModalPhotoWrap = document.getElementById('scene-modal-photo-wrap');
    var sceneModalPhoto = document.getElementById('scene-modal-photo');
    var sceneModalMsg = document.getElementById('scene-modal-message');
    var sceneModalClose = document.getElementById('scene-modal-close');
    var sceneCardOverlay = document.getElementById('scene-card-overlay');
    var sceneCard3d = document.getElementById('scene-card-3d');
    var sceneCardName = document.getElementById('scene-card-name');
    var sceneCardMsg = document.getElementById('scene-card-message');
    var sceneCoverSub = document.getElementById('scene-cover-sub');
    var scenePhotoImg = document.getElementById('scene-photo-img');
    var scenePhotoPh = document.getElementById('scene-photo-placeholder');
    var sceneMonogram = document.getElementById('scene-monogram');
    var sceneReplayBtn = document.getElementById('scene-replay-btn');

    if (sceneThemeLabel) sceneThemeLabel.textContent = theme.label;
    if (theme && theme.occasion) {
      sceneExp.setAttribute('aria-label', theme.occasion + ' surprise scene');
      if (scenePhotoImg) scenePhotoImg.alt = theme.occasion + ' keepsake photo';
    }
    if (sceneCoverSub) sceneCoverSub.textContent = theme.label.toUpperCase();
    if (sceneCardName) sceneCardName.textContent = data.name;
    if (sceneCardMsg) sceneCardMsg.textContent = data.mainMessage;
    if (data.photoDataUrl && scenePhotoImg && scenePhotoPh) {
      scenePhotoImg.src = data.photoDataUrl;
      scenePhotoImg.hidden = false;
      scenePhotoPh.hidden = true;
    } else if (sceneMonogram) {
      sceneMonogram.textContent = (data.name.charAt(0) || 'M').toUpperCase();
    }

    if (sceneTargetZone) {
      sceneTargetZone.hidden = true;
    }

    var itemCount = theme.totalItems || 3;
    var collected = [];
    for (var ci = 0; ci < itemCount; ci++) collected.push(false);
    var usedKeys = [false, false, false];
    var selectedKeyIdx = -1;
    var isUnlockingBox = false;
    var activeIdx = -1;
    var lastBtn = null;
    var finaleTimer = null;
    var openTimer = null;
    var balloonRafId = null;
    var starConstellationRafId = null;
    var planeRafId = null;
    var domeSparkleRafIds = [];
    var balloonActors = [];
    var planeActors = [];

    function stopBalloonLoop() {
      if (balloonRafId) {
        cancelAnimationFrame(balloonRafId);
        balloonRafId = null;
      }
      if (starConstellationRafId) {
        cancelAnimationFrame(starConstellationRafId);
        starConstellationRafId = null;
      }
      if (planeRafId) {
        cancelAnimationFrame(planeRafId);
        planeRafId = null;
      }
      for (var d = 0; d < domeSparkleRafIds.length; d++) {
        cancelAnimationFrame(domeSparkleRafIds[d]);
      }
      domeSparkleRafIds = [];
    }

    function isReduced() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function updateSceneCounter() {
      var n = 0;
      for (var i = 0; i < collected.length; i++) {
        if (collected[i]) n++;
      }
      if (sceneCounter) sceneCounter.textContent = n + '/' + itemCount;
      return n;
    }

    function buildSceneItemMarkup(idx) {
      if (data.themeId === 'balloon-of-wishes') {
        var imgs = [
          'images/themes/balloon-1.png',
          'images/themes/balloon-2.png',
          'images/themes/balloon-3.png',
        ];
        return '<img class="balloon-photo-img" src="' + imgs[idx] + '" alt="">';
      }
      if (data.themeId === 'lanterns-of-love') {
        return '<img class="lantern-photo-img" src="images/themes/love-lantern-clear.png" alt="">';
      }
      if (data.themeId === 'messages-in-a-bottle') {
        return '<img class="bottle-photo-img" src="images/themes/love-bottle-clear.png" alt="">';
      }
      if (data.themeId === 'written-in-the-stars') {
        return '<img class="wish-star-img" src="images/themes/wish-star-clear.png" alt="">';
      }
      if (data.themeId === 'sands-of-success') {
        var hgLabel = (theme.hourglassLabels && theme.hourglassLabels[idx]) || '';
        return (
          '<span class="hourglass-item-wrap">' +
          '<canvas class="hourglass-sparkles-canvas" width="180" height="240" aria-hidden="true"></canvas>' +
          '<img class="hourglass-photo-img" src="images/themes/hourglass-clear.png" alt="">' +
          '<span class="hourglass-label">' + hgLabel + '</span>' +
          '</span>'
        );
      }
      if (data.themeId === 'paper-planes-of-dreams') {
        return '<img class="plane-photo-img" src="images/themes/paper-plane-clear.png" alt="">';
      }
      if (data.themeId === 'sealed-with-pride') {
        return (
          '<span class="envelope-photo-wrap" aria-hidden="true">' +
          '<img class="envelope-img-sealed" src="images/themes/envelope-sealed-clear.png" alt="">' +
          '<img class="envelope-img-open" src="images/themes/envelope-open-clear.png" alt="">' +
          '</span>'
        );
      }
      return (
        '<span class="gift-photo-wrap" aria-hidden="true">' +
        '<span class="gift-golden-glow"></span>' +
        '<img class="gift-img-closed" src="images/themes/gift-closed-clear.png" alt="">' +
        '<img class="gift-img-open" src="images/themes/gift-open-clear.png" alt="">' +
        '</span>'
      );
    }

    function spawnBalloonPopBurst(btn, idx) {
      if (!sceneFlightArea || isReduced()) return;
      var areaRect = sceneFlightArea.getBoundingClientRect();
      var btnRect = btn.getBoundingClientRect();
      var cx = btnRect.left + btnRect.width / 2 - areaRect.left;
      var cy = btnRect.top + btnRect.height * 0.36 - areaRect.top;
      var colors = [
        ['#e69aa6', '#f2c57c', '#fff3da', '#8e3d4d'],
        ['#f2d59a', '#fff6dc', '#c99442', '#e8b86b'],
        ['#a464cc', '#f2c57c', '#e6c8ff', '#4b1e6e'],
      ][idx] || ['#f2c57c', '#fff3da'];

      for (var p = 0; p < 18; p++) {
        var piece = document.createElement('span');
        var isRubber = p < 6;
        piece.className = isRubber ? 'pop-fragment' : 'pop-confetti';
        var angle = (Math.PI * 2 * p) / 18 + (Math.random() - 0.5) * 0.35;
        var dist = (isRubber ? 55 : 70) + Math.random() * 75;
        piece.style.left = Math.round(cx) + 'px';
        piece.style.top = Math.round(cy) + 'px';
        piece.style.background = colors[p % colors.length];
        piece.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
        piece.style.setProperty('--dy', Math.round(Math.sin(angle) * dist + 22) + 'px');
        piece.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 320) + 'deg');
        sceneFlightArea.appendChild(piece);
        (function (el) {
          setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, 800);
        })(piece);
      }
    }

    function startBalloonFlightLoop() {
      stopBalloonLoop();
      if (data.themeId !== 'balloon-of-wishes' || !sceneFlightArea) return;

      var rect = sceneFlightArea.getBoundingClientRect();
      var bw = Math.max(280, rect.width || window.innerWidth);
      var bh = Math.max(260, rect.height || window.innerHeight * 0.68);

      if (isReduced()) {
        for (var r = 0; r < balloonActors.length; r++) {
          var cx = bw * (0.2 + r * 0.3);
          var cy = bh * (r === 1 ? 0.38 : 0.46);
          balloonActors[r].x = cx;
          balloonActors[r].y = cy;
          balloonActors[r].el.style.transform =
            'translate3d(' + Math.round(cx - 56) + 'px, ' + Math.round(cy - 110) + 'px, 0)';
        }
        return;
      }

      var lastTime = performance.now();

      function tick(now) {
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        var box = sceneFlightArea.getBoundingClientRect();
        var w = Math.max(280, box.width);
        var h = Math.max(260, box.height);
        var padX = w < 520 ? 60 : 76;
        var minY = 120;
        var maxY = Math.max(minY + 40, h - 140);

        for (var i = 0; i < balloonActors.length; i++) {
          var a = balloonActors[i];
          if (a.popped) continue;

          var speedMult = a.slowed ? 0.25 : 1;
          a.elapsed += dt * speedMult;
          a.rise = Math.min(1, a.elapsed / 1.85);
          var easeRise = 1 - Math.pow(1 - a.rise, 3);

          var nx = 0.5 + 0.42 * Math.sin(a.elapsed * a.fx + a.px) * Math.cos(a.elapsed * 0.31 + a.py);
          var ny = 0.5 + 0.4 * Math.sin(a.elapsed * a.fy + a.py) * Math.cos(a.elapsed * 0.37 + a.px);
          var targetX = padX + nx * (w - padX * 2);
          var targetY = minY + ny * (maxY - minY);

          var startY = h + 40;
          a.x = targetX;
          a.y = startY + (targetY - startY) * easeRise;

          var depth = 0.5 + 0.5 * Math.sin(a.elapsed * 0.65 + a.pz);
          var scale = 0.72 + depth * 0.46;
          var sway = Math.sin(a.elapsed * 1.45 + a.px) * 6.5;

          a.el.style.transform =
            'translate3d(' +
            Math.round(a.x - 56) +
            'px, ' +
            Math.round(a.y - 110) +
            'px, 0) scale(' +
            scale.toFixed(3) +
            ') rotate(' +
            sway.toFixed(2) +
            'deg)';
        }

        balloonRafId = requestAnimationFrame(tick);
      }

      balloonRafId = requestAnimationFrame(tick);
    }

    function launchCelebrationBalloons() {
      if (!sceneFlightArea || isReduced()) return;
      var imgs = [
        'images/themes/balloon-1.png',
        'images/themes/balloon-2.png',
        'images/themes/balloon-3.png',
      ];
      for (var m = 0; m < 18; m++) {
        var mini = document.createElement('img');
        mini.className = 'mini-fly-balloon';
        mini.src = imgs[m % 3];
        mini.alt = '';
        mini.setAttribute('aria-hidden', 'true');
        mini.style.left = Math.round(4 + Math.random() * 90) + '%';
        mini.style.width = Math.round(40 + Math.random() * 26) + 'px';
        mini.style.animationDuration = (2.4 + Math.random() * 1.6).toFixed(2) + 's';
        mini.style.animationDelay = (Math.random() * 0.55).toFixed(2) + 's';
        sceneFlightArea.appendChild(mini);
        (function (el) {
          setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, 4600);
        })(mini);
      }
    }

    function buildPuzzleScene() {
      var BW = 480;
      var BH = 320;
      var THIRD = BW / 3;
      var PAD = 24;
      var TAB_W = 32;
      var TAB_R = 25;
      var NECK = 19;

      var board = document.createElement('div');
      board.className = 'puzzle-board-stage';

      var heartCanvas = document.createElement('canvas');
      heartCanvas.className = 'puzzle-heart-glow-canvas';
      heartCanvas.width = 680;
      heartCanvas.height = 500;
      heartCanvas.setAttribute('aria-hidden', 'true');
      drawHeartGlowCanvas(heartCanvas);
      board.appendChild(heartCanvas);

      var piecesSpec = [
        { idx: 0, boxX: -PAD, boxW: THIRD + TAB_W + PAD * 2 },
        { idx: 1, boxX: THIRD - PAD, boxW: THIRD + TAB_W + PAD * 2 },
        { idx: 2, boxX: THIRD * 2 - PAD, boxW: THIRD + PAD * 2 },
      ];

      var pieceCanvases = [];
      for (var p = 0; p < 3; p++) {
        (function (spec) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item puzzle-piece-btn puzzle-piece-' + (spec.idx + 1) + ' scene-item-' + (spec.idx + 1);
          btn.setAttribute('aria-label', theme.itemLabels[spec.idx]);
          btn.style.left = ((spec.boxX / BW) * 100).toFixed(4) + '%';
          btn.style.top = ((-PAD / BH) * 100).toFixed(4) + '%';
          btn.style.width = ((spec.boxW / BW) * 100).toFixed(4) + '%';
          btn.style.height = (((BH + PAD * 2) / BH) * 100).toFixed(4) + '%';

          var cvs = document.createElement('canvas');
          cvs.className = 'puzzle-piece-canvas';
          cvs.width = spec.boxW;
          cvs.height = BH + PAD * 2;
          btn.appendChild(cvs);
          pieceCanvases.push({ cvs: cvs, spec: spec });

          btn.addEventListener('click', function () {
            if (collected[spec.idx]) return;
            activeIdx = spec.idx;
            lastBtn = btn;
            if (sceneModalMsg) {
              sceneModalMsg.textContent = data.wishes[spec.idx] || DEFAULT_DATA.wishes[spec.idx];
            }
            if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;
            if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
            if (sceneModalClose) sceneModalClose.focus();
          });

          board.appendChild(btn);
        })(piecesSpec[p]);
      }

      sceneFlightArea.appendChild(board);

      function traceVerticalSeam(ctx, sx, yStart, yEnd, dir) {
        var cy = BH / 2;
        var down = yEnd > yStart;
        if (down) {
          ctx.lineTo(sx, cy - NECK);
          ctx.bezierCurveTo(
            sx + dir * (TAB_W * 0.25), cy - NECK,
            sx + dir * TAB_W, cy - TAB_R * 1.15,
            sx + dir * TAB_W, cy
          );
          ctx.bezierCurveTo(
            sx + dir * TAB_W, cy + TAB_R * 1.15,
            sx + dir * (TAB_W * 0.25), cy + NECK,
            sx, cy + NECK
          );
          ctx.lineTo(sx, yEnd);
        } else {
          ctx.lineTo(sx, cy + NECK);
          ctx.bezierCurveTo(
            sx + dir * (TAB_W * 0.25), cy + NECK,
            sx + dir * TAB_W, cy + TAB_R * 1.15,
            sx + dir * TAB_W, cy
          );
          ctx.bezierCurveTo(
            sx + dir * TAB_W, cy - TAB_R * 1.15,
            sx + dir * (TAB_W * 0.25), cy - NECK,
            sx, cy - NECK
          );
          ctx.lineTo(sx, yEnd);
        }
      }

      function tracePiecePath(ctx, idx, ox, oy) {
        ctx.beginPath();
        if (idx === 0) {
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox + THIRD, oy);
          traceVerticalSeam(ctx, ox + THIRD, oy, oy + BH, 1);
          ctx.lineTo(ox, oy + BH);
          ctx.closePath();
        } else if (idx === 1) {
          ctx.moveTo(ox + THIRD, oy);
          ctx.lineTo(ox + THIRD * 2, oy);
          traceVerticalSeam(ctx, ox + THIRD * 2, oy, oy + BH, 1);
          ctx.lineTo(ox + THIRD, oy + BH);
          traceVerticalSeam(ctx, ox + THIRD, oy + BH, oy, 1);
          ctx.closePath();
        } else {
          ctx.moveTo(ox + THIRD * 2, oy);
          ctx.lineTo(ox + BW, oy);
          ctx.lineTo(ox + BW, oy + BH);
          ctx.lineTo(ox + THIRD * 2, oy + BH);
          traceVerticalSeam(ctx, ox + THIRD * 2, oy + BH, oy, 1);
          ctx.closePath();
        }
      }

      function drawHeartGlowCanvas(cvs) {
        var c = cvs.getContext('2d');
        if (!c) return;
        var cw = cvs.width;
        var ch = cvs.height;
        var cx = cw / 2;
        var cy = ch / 2 + 12;
        c.clearRect(0, 0, cw, ch);

        function traceHeart(scale) {
          c.beginPath();
          c.moveTo(cx, cy + 125 * scale);
          c.bezierCurveTo(
            cx - 210 * scale, cy + 15 * scale,
            cx - 235 * scale, cy - 135 * scale,
            cx - 105 * scale, cy - 155 * scale
          );
          c.bezierCurveTo(
            cx - 35 * scale, cy - 165 * scale,
            cx, cy - 110 * scale,
            cx, cy - 88 * scale
          );
          c.bezierCurveTo(
            cx, cy - 110 * scale,
            cx + 35 * scale, cy - 165 * scale,
            cx + 105 * scale, cy - 155 * scale
          );
          c.bezierCurveTo(
            cx + 235 * scale, cy - 135 * scale,
            cx + 210 * scale, cy + 15 * scale,
            cx, cy + 125 * scale
          );
          c.closePath();
        }

        c.save();
        var rad = c.createRadialGradient(cx, cy - 20, 40, cx, cy - 10, 310);
        rad.addColorStop(0, 'rgba(255, 206, 128, 0.55)');
        rad.addColorStop(0.55, 'rgba(244, 152, 124, 0.25)');
        rad.addColorStop(1, 'rgba(244, 152, 124, 0)');
        c.fillStyle = rad;
        c.fillRect(0, 0, cw, ch);

        c.shadowColor = 'rgba(255, 208, 124, 0.95)';
        c.shadowBlur = 42;
        c.strokeStyle = 'rgba(255, 224, 165, 0.85)';
        c.lineWidth = 6;
        traceHeart(1.22);
        c.stroke();

        c.shadowBlur = 24;
        c.strokeStyle = 'rgba(255, 244, 214, 0.72)';
        c.lineWidth = 2.5;
        traceHeart(1.16);
        c.stroke();
        c.restore();
      }

      function renderPuzzlePieces(photoImg) {
        for (var i = 0; i < pieceCanvases.length; i++) {
          var item = pieceCanvases[i];
          var cvs = item.cvs;
          var spec = item.spec;
          var c = cvs.getContext('2d');
          if (!c) continue;

          var ox = -spec.boxX;
          var oy = PAD;
          c.clearRect(0, 0, cvs.width, cvs.height);

          // Soft table shadow
          c.save();
          c.shadowColor = 'rgba(6, 3, 1, 0.65)';
          c.shadowBlur = 16;
          c.shadowOffsetX = 3;
          c.shadowOffsetY = 9;
          tracePiecePath(c, spec.idx, ox, oy);
          c.fillStyle = 'rgba(20, 10, 5, 0.7)';
          c.fill();
          c.restore();

          // Slight cardboard/wood thickness edge
          c.save();
          tracePiecePath(c, spec.idx, ox + 1.5, oy + 5);
          c.fillStyle = '#4e3322';
          c.fill();
          c.restore();

          // Clipped photo face
          c.save();
          tracePiecePath(c, spec.idx, ox, oy);
          c.clip();

          var iw = photoImg.naturalWidth || photoImg.width;
          var ih = photoImg.naturalHeight || photoImg.height;
          var scale = Math.max(BW / iw, BH / ih);
          var dw = iw * scale;
          var dh = ih * scale;
          var dx = ox + (BW - dw) / 2;
          var dy = oy + (BH - dh) / 2;
          c.drawImage(photoImg, dx, dy, dw, dh);

          // Subtle inner highlight bevel
          tracePiecePath(c, spec.idx, ox, oy);
          c.strokeStyle = 'rgba(255, 244, 224, 0.42)';
          c.lineWidth = 2;
          c.stroke();
          c.restore();

          // Crisp outer edge definition
          c.save();
          tracePiecePath(c, spec.idx, ox, oy);
          c.strokeStyle = 'rgba(30, 16, 8, 0.48)';
          c.lineWidth = 1;
          c.stroke();
          c.restore();
        }
      }

      var img = new Image();
      img.onload = function () {
        renderPuzzlePieces(img);
      };
      img.onerror = function () {
        if (img.src.indexOf('anniversary-beach.jpg') === -1) {
          img.src = 'images/themes/anniversary-beach.jpg';
        }
      };
      img.src = data.photoDataUrl || 'images/themes/anniversary-beach.jpg';
    }

    function drawHeartConstellation() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.star-constellation-canvas') : null;
      if (!cvs) return;
      var ctx = cvs.getContext('2d');
      if (!ctx) return;

      // Constellation vertices forming a clean heart in 640x460 canvas
      var pts = [
        [320, 148],
        [258, 92],
        [176, 98],
        [124, 162],
        [136, 246],
        [218, 330],
        [320, 412],
        [422, 330],
        [504, 246],
        [516, 162],
        [464, 98],
        [382, 92],
        [320, 148],
      ];

      var totalSegs = pts.length - 1;
      var duration = isReduced() ? 10 : 1500;
      var start = performance.now();

      function renderProgress(progress) {
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        var exact = progress * totalSegs;
        var fullSegs = Math.floor(exact);
        var frac = exact - fullSegs;

        ctx.save();
        ctx.strokeStyle = 'rgba(255, 228, 168, 0.78)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(255, 210, 130, 0.85)';
        ctx.shadowBlur = 10;

        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (var i = 0; i < fullSegs && i < totalSegs; i++) {
          ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
        }
        if (fullSegs < totalSegs) {
          var p0 = pts[fullSegs];
          var p1 = pts[fullSegs + 1];
          ctx.lineTo(p0[0] + (p1[0] - p0[0]) * frac, p0[1] + (p1[1] - p0[1]) * frac);
        }
        ctx.stroke();

        // Subtle star nodes at each reached vertex
        var nodesCount = Math.min(pts.length, fullSegs + 1);
        ctx.fillStyle = 'rgba(255, 246, 220, 0.92)';
        for (var n = 0; n < nodesCount; n++) {
          ctx.beginPath();
          ctx.arc(pts[n][0], pts[n][1], 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function step(now) {
        var t = Math.min(1, (now - start) / duration);
        renderProgress(t);
        if (t < 1) {
          starConstellationRafId = requestAnimationFrame(step);
        }
      }
      starConstellationRafId = requestAnimationFrame(step);
    }

    function getLanternHeartLayout() {
      var areaRect = sceneFlightArea
        ? sceneFlightArea.getBoundingClientRect()
        : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
      var hudEl = sceneExp ? sceneExp.querySelector('.garden-hud') : null;
      var hudBottom = hudEl ? hudEl.getBoundingClientRect().bottom : 0;
      var seaY = window.innerHeight * 0.64;

      var skyTop = Math.max(10, hudBottom - areaRect.top + 14);
      var skyBottom = Math.max(skyTop + 90, Math.min(areaRect.height - 14, seaY - areaRect.top - 10));
      var availH = skyBottom - skyTop;
      var availW = Math.max(160, areaRect.width - 28);

      var s = Math.min((availW * 0.72) / 32, (availH * 0.76) / 29, 10.5);
      var cx = areaRect.width / 2;
      var cy = skyTop + availH * 0.44;

      function heartPt(t) {
        return {
          x: cx + 16 * s * Math.pow(Math.sin(t), 3),
          y: cy - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
        };
      }

      return {
        areaRect: areaRect,
        s: s,
        cx: cx,
        cy: cy,
        heartPt: heartPt,
        targets: [heartPt(-0.95), heartPt(Math.PI), heartPt(0.95)],
      };
    }

    function moveLanternToHeart(btn, idx) {
      if (!btn) return;
      var layout = getLanternHeartLayout();
      var btnRect = btn.getBoundingClientRect();
      var curCx = btnRect.left + btnRect.width / 2 - layout.areaRect.left;
      var curCy = btnRect.top + btnRect.height / 2 - layout.areaRect.top;
      var target = layout.targets[idx] || layout.targets[0];
      var dx = target.x - curCx;
      var dy = target.y - curCy;
      var targetScale = Math.max(0.42, Math.min(0.66, (layout.s * 6.5) / (btnRect.width || 80)));

      btn.style.transform =
        'translate3d(' + Math.round(dx) + 'px, ' + Math.round(dy) + 'px, 0) scale(' + targetScale.toFixed(3) + ')';
    }

    function drawLanternHeart() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.lantern-heart-canvas') : null;
      if (!cvs) return;
      var layout = getLanternHeartLayout();
      cvs.width = Math.max(1, Math.round(layout.areaRect.width));
      cvs.height = Math.max(1, Math.round(layout.areaRect.height));
      var c = cvs.getContext('2d');
      if (!c) return;

      var totalSteps = 120;
      var duration = isReduced() ? 10 : 1250;
      var start = performance.now();

      function render(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 2);
        var maxStep = Math.max(1, Math.floor(eased * totalSteps));

        c.clearRect(0, 0, cvs.width, cvs.height);
        c.save();
        c.lineCap = 'round';
        c.lineJoin = 'round';

        function traceHeart() {
          c.beginPath();
          var p0 = layout.heartPt(0);
          c.moveTo(p0.x, p0.y);
          for (var i = 1; i <= maxStep; i++) {
            var t = (Math.PI * 2 * i) / totalSteps;
            var pt = layout.heartPt(t);
            c.lineTo(pt.x, pt.y);
          }
        }

        // Soft golden glow halo
        c.strokeStyle = 'rgba(255, 196, 100, 0.32)';
        c.lineWidth = 5;
        c.shadowColor = 'rgba(255, 198, 96, 0.95)';
        c.shadowBlur = 16;
        traceHeart();
        c.stroke();

        // Thin glowing golden heart outline
        c.strokeStyle = 'rgba(255, 226, 152, 0.94)';
        c.lineWidth = 1.8;
        c.shadowBlur = 10;
        traceHeart();
        c.stroke();
        c.restore();

        if (progress < 1) {
          domeSparkleRafIds.push(requestAnimationFrame(render));
        }
      }

      domeSparkleRafIds.push(requestAnimationFrame(render));
    }

    function triggerHourglassSparkles(btn) {
      if (isReduced()) return;
      var cvs = btn ? btn.querySelector('.hourglass-sparkles-canvas') : null;
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var particles = [];
      for (var p = 0; p < 26; p++) {
        particles.push({
          x: 78 + (Math.random() - 0.5) * 26,
          y: 92 + Math.random() * 24,
          vx: (Math.random() - 0.5) * 0.65,
          vy: 1.0 + Math.random() * 1.4,
          r: 1.1 + Math.random() * 1.8,
          life: 1.0,
          decay: 0.018 + Math.random() * 0.014,
        });
      }
      function tick() {
        c.clearRect(0, 0, cvs.width, cvs.height);
        var alive = false;
        for (var i = 0; i < particles.length; i++) {
          var pt = particles[i];
          if (pt.life <= 0) continue;
          alive = true;
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.life -= pt.decay;
          c.save();
          c.globalAlpha = Math.max(0, pt.life);
          c.fillStyle = '#ffe29a';
          c.shadowColor = 'rgba(255, 204, 102, 0.95)';
          c.shadowBlur = 8;
          c.beginPath();
          c.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (alive) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function startPlaneFlightLoop() {
      if (data.themeId !== 'paper-planes-of-dreams' || !sceneFlightArea) return;
      if (planeRafId) cancelAnimationFrame(planeRafId);

      function planePos(a, t, w, h) {
        var padX = w < 520 ? 64 : 110;
        var minY = 120;
        var maxY = Math.max(minY + 80, h * 0.62);
        var nx = 0.5 + 0.44 * Math.sin(t * a.fx + a.px);
        var ny = 0.5 + 0.42 * Math.sin(t * a.fy + a.py) * Math.cos(t * 0.35 + a.px);
        return {
          x: padX + nx * (w - padX * 2),
          y: minY + ny * (maxY - minY),
        };
      }

      if (isReduced()) {
        var boxR = sceneFlightArea.getBoundingClientRect();
        var bwR = Math.max(280, boxR.width || window.innerWidth);
        var bhR = Math.max(260, boxR.height || window.innerHeight * 0.68);
        for (var r = 0; r < planeActors.length; r++) {
          var cx = bwR * (0.2 + r * 0.3);
          var cy = bhR * (r === 1 ? 0.3 : 0.42);
          planeActors[r].x = cx;
          planeActors[r].y = cy;
          planeActors[r].el.style.transform =
            'translate3d(' + Math.round(cx - 72) + 'px, ' + Math.round(cy - 30) + 'px, 0)';
        }
        return;
      }

      var lastTime = performance.now();

      function tick(now) {
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        var box = sceneFlightArea.getBoundingClientRect();
        var w = Math.max(280, box.width);
        var h = Math.max(260, box.height);

        for (var i = 0; i < planeActors.length; i++) {
          var a = planeActors[i];
          if (a.flown) continue;

          a.elapsed += dt * (a.slowed ? 0.22 : 1);
          var p0 = planePos(a, a.elapsed, w, h);
          var p1 = planePos(a, a.elapsed + 0.03, w, h);
          a.x = p0.x;
          a.y = p0.y;
          a.vx = p1.x - p0.x;
          a.vy = p1.y - p0.y;

          var right = a.vx >= 0;
          if (a.img) a.img.classList.toggle('is-flipped', right);
          var rawDeg = (Math.atan2(a.vy, a.vx) * 180) / Math.PI;
          var tiltDeg = rawDeg - (right ? 16 : 164);
          var depthScale = 0.88 + 0.18 * Math.sin(a.elapsed * 0.7 + a.pz);

          a.el.style.transform =
            'translate3d(' +
            Math.round(a.x - 72) +
            'px, ' +
            Math.round(a.y - 30) +
            'px, 0) scale(' +
            depthScale.toFixed(3) +
            ') rotate(' +
            tiltDeg.toFixed(1) +
            'deg)';
        }

        planeRafId = requestAnimationFrame(tick);
      }

      planeRafId = requestAnimationFrame(tick);
    }

    function startDomeSparkles(btn) {
      if (isReduced()) return;
      var cvs = btn ? btn.querySelector('.dome-sparkles-canvas') : null;
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var pts = [];
      for (var i = 0; i < 20; i++) {
        pts.push({
          x: 45 + Math.random() * 130,
          y: 120 + Math.random() * 140,
          vy: -(0.35 + Math.random() * 0.55),
          vx: (Math.random() - 0.5) * 0.3,
          r: 1.4 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
      function tick(now) {
        c.clearRect(0, 0, cvs.width, cvs.height);
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          p.y += p.vy;
          p.x += p.vx + Math.sin(now * 0.002 + p.phase) * 0.18;
          if (p.y < 60) {
            p.y = 250;
            p.x = 45 + Math.random() * 130;
          }
          var alpha = 0.45 + 0.5 * Math.sin(now * 0.004 + p.phase);
          c.save();
          c.globalAlpha = Math.max(0.15, alpha);
          c.fillStyle = '#ffe6a8';
          c.shadowColor = 'rgba(255, 206, 110, 0.95)';
          c.shadowBlur = 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        var id = requestAnimationFrame(tick);
        domeSparkleRafIds.push(id);
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function buildDomesScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'domes-stage-box';

      var bgImg = document.createElement('img');
      bgImg.className = 'domes-stage-img';
      bgImg.src = 'images/themes/glass-domes.jpg';
      bgImg.alt = '';
      bgImg.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(bgImg);

      var layer = document.createElement('div');
      layer.className = 'domes-hotspots-layer';

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item dome-hotspot dome-hotspot-' + (idx + 1) + ' scene-item-' + (idx + 1);
          btn.setAttribute('aria-label', theme.itemLabels[idx]);
          btn.innerHTML =
            '<span class="dome-inner-glow" aria-hidden="true"></span>' +
            '<canvas class="dome-sparkles-canvas" width="220" height="320" aria-hidden="true"></canvas>';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-glowing');
            startDomeSparkles(btn);

            if (sceneModalMsg) {
              sceneModalMsg.textContent = data.wishes[idx] || DEFAULT_DATA.wishes[idx];
            }
            var itemPhoto = data.wishPhotos && data.wishPhotos[idx];
            if (sceneModalPhotoWrap && sceneModalPhoto && itemPhoto) {
              sceneModalPhoto.src = itemPhoto;
              sceneModalPhotoWrap.hidden = false;
            } else if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          layer.appendChild(btn);
        })(i);
      }

      stageBox.appendChild(layer);
      sceneFlightArea.appendChild(stageBox);
    }

    function triggerSecretSpark(cvs, isBurst) {
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var w = cvs.width;
      var h = cvs.height;
      var cx = w * 0.5;
      var cy = h * 0.5;
      var count = isBurst ? 46 : 22;
      var pts = [];
      for (var i = 0; i < count; i++) {
        var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        var spd = (isBurst ? 3.5 : 2.2) + Math.random() * (isBurst ? 7.5 : 4.2);
        pts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: (isBurst ? 2.4 : 1.8) + Math.random() * (isBurst ? 3.6 : 2.4),
          life: 1,
          decay: isBurst ? 0.016 + Math.random() * 0.014 : 0.028 + Math.random() * 0.018,
        });
      }
      var start = performance.now();
      function tick(now) {
        c.clearRect(0, 0, w, h);
        var alive = false;
        if (isBurst) {
          var elapsed = (now - start) / 700;
          if (elapsed < 1) {
            var rad = 60 + elapsed * (w * 0.42);
            var grad = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, 'rgba(255, 245, 206, ' + (0.68 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(0.5, 'rgba(255, 210, 118, ' + (0.36 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(1, 'rgba(255, 210, 118, 0)');
            c.fillStyle = grad;
            c.fillRect(0, 0, w, h);
          }
        }
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = '#fff1c4';
          c.shadowColor = 'rgba(255, 206, 108, 0.98)';
          c.shadowBlur = isBurst ? 16 : 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (alive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        } else {
          c.clearRect(0, 0, w, h);
        }
      }
      if (!isReduced()) {
        domeSparkleRafIds.push(requestAnimationFrame(tick));
      }
    }

    function buildSecretLanguageScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'secret-stage-box';

      var photoPaths = [
        'images/themes/shake-1.jpg',
        'images/themes/shake-2.jpg',
        'images/themes/shake-3.jpg',
      ];
      var photoEls = [];
      for (var p = 0; p < 3; p++) {
        var img = document.createElement('img');
        img.className = 'secret-stage-img' + (p === 0 ? ' is-visible' : '');
        img.src = photoPaths[p];
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        stageBox.appendChild(img);
        photoEls.push(img);
      }

      var sparkCvs = document.createElement('canvas');
      sparkCvs.className = 'secret-spark-canvas';
      sparkCvs.width = 1280;
      sparkCvs.height = 720;
      sparkCvs.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(sparkCvs);

      var stepsBar = document.createElement('div');
      stepsBar.className = 'secret-steps-bar';

      var stepBtns = [];
      var currentStep = 0;

      function activateStep(idx) {
        if (idx !== currentStep || collected[idx]) return;
        activeIdx = idx;
        lastBtn = stepBtns[idx];

        for (var j = 0; j < photoEls.length; j++) {
          photoEls[j].classList.toggle('is-visible', j === idx);
        }
        triggerSecretSpark(sparkCvs, false);

        var stepTitle = theme.itemLabels[idx] || ('Step ' + (idx + 1));
        if (sceneModalTitle) sceneModalTitle.textContent = stepTitle;
        if (sceneModalMsg) {
          sceneModalMsg.textContent =
            data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
        }
        if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

        setTimeout(function () {
          if (sceneWishModal) sceneWishModal.hidden = false;
          if (sceneModalClose) sceneModalClose.focus();
        }, isReduced() ? 20 : 420);
      }

      var tapArea = document.createElement('button');
      tapArea.type = 'button';
      tapArea.className = 'secret-tap-area';
      tapArea.setAttribute('aria-label', 'Tap to perform current handshake step');
      tapArea.addEventListener('click', function () {
        activateStep(currentStep);
      });
      stageBox.appendChild(tapArea);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var label = theme.itemLabels[idx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'scene-item secret-step-btn scene-item-' + (idx + 1) + (idx === 0 ? ' is-current' : '');
          btn.disabled = idx !== 0;
          btn.innerHTML = '<span class="secret-step-num">' + (idx + 1) + '</span><span>' + label + '</span>';
          btn.addEventListener('click', function () {
            activateStep(idx);
          });
          stepsBar.appendChild(btn);
          stepBtns.push(btn);
        })(i);
      }

      stageBox._advanceSecretStep = function (completedIdx) {
        var next = completedIdx + 1;
        currentStep = next;
        if (next < 3) {
          for (var j = 0; j < photoEls.length; j++) {
            photoEls[j].classList.toggle('is-visible', j === next);
          }
          if (stepBtns[next]) {
            stepBtns[next].disabled = false;
            stepBtns[next].classList.add('is-current');
          }
          if (scenePrompt) {
            scenePrompt.textContent = 'Tap ' + theme.itemLabels[next] + ' next';
          }
        } else {
          tapArea.disabled = true;
        }
      };

      stageBox._triggerFinalBurst = function () {
        stageBox.classList.add('is-golden-burst');
        triggerSecretSpark(sparkCvs, true);
      };

      stageBox.appendChild(stepsBar);
      sceneFlightArea.appendChild(stageBox);
    }

    function launchDiyaFireworks() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.diya-fireworks-canvas') : null;
      if (!cvs || isReduced()) return;
      var box = sceneFlightArea.getBoundingClientRect();
      cvs.width = Math.max(1, Math.round(box.width));
      cvs.height = Math.max(1, Math.round(box.height));
      var c = cvs.getContext('2d');
      if (!c) return;

      var w = cvs.width;
      var h = cvs.height;
      var bursts = [
        { cx: w * 0.28, cy: h * 0.22, delay: 0, colors: ['#ffd87a', '#ff9d3b', '#fff3cc'] },
        { cx: w * 0.68, cy: h * 0.18, delay: 280, colors: ['#ffca62', '#ff6e7f', '#fff4d4'] },
        { cx: w * 0.48, cy: h * 0.15, delay: 560, colors: ['#ffe596', '#ffaa48', '#ffffff'] },
      ];
      var particles = [];
      for (var b = 0; b < bursts.length; b++) {
        var br = bursts[b];
        for (var i = 0; i < 34; i++) {
          var ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.2;
          var spd = 1.6 + Math.random() * 3.4;
          particles.push({
            x: br.cx,
            y: br.cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.6 + Math.random() * 2.2,
            color: br.colors[i % br.colors.length],
            delay: br.delay,
            life: 1,
            decay: 0.014 + Math.random() * 0.01,
          });
        }
      }

      var start = performance.now();
      function tick(now) {
        var elapsed = now - start;
        c.clearRect(0, 0, w, h);
        var anyAlive = false;
        for (var j = 0; j < particles.length; j++) {
          var p = particles[j];
          if (elapsed < p.delay) {
            anyAlive = true;
            continue;
          }
          if (p.life <= 0) continue;
          anyAlive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035;
          p.vx *= 0.985;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = p.color;
          c.shadowColor = p.color;
          c.shadowBlur = 12;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (anyAlive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        }
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function buildDiyaGlowScene() {
      var fwCvs = document.createElement('canvas');
      fwCvs.className = 'diya-fireworks-canvas';
      fwCvs.setAttribute('aria-hidden', 'true');
      sceneFlightArea.appendChild(fwCvs);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item scene-item-' + (idx + 1) + ' diya-btn';
          btn.setAttribute('aria-label', theme.itemLabels[idx] + ' — tap to light');
          btn.innerHTML =
            '<span class="diya-warm-glow" aria-hidden="true"></span>' +
            '<img class="diya-img-off" src="images/themes/diya-off-clear.png" alt="">' +
            '<img class="diya-img-on" src="images/themes/diya-on-clear.png" alt="">';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-lit');

            if (sceneModalTitle) sceneModalTitle.textContent = 'Festive Wish';
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          sceneFlightArea.appendChild(btn);
        })(i);
      }
    }

    function buildUniverseScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'universe-stage-box';

      var bgImg = document.createElement('img');
      bgImg.className = 'universe-stage-img';
      bgImg.src = 'images/themes/friend-tree.jpg';
      bgImg.alt = '';
      bgImg.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(bgImg);

      var bloomImg = document.createElement('img');
      bloomImg.className = 'universe-bloom-img';
      bloomImg.src = 'images/themes/friend-tree-bloom.jpg';
      bloomImg.alt = '';
      bloomImg.setAttribute('aria-hidden', 'true');
      bloomImg.style.opacity = '0';
      stageBox.appendChild(bloomImg);

      var layer = document.createElement('div');
      layer.className = 'universe-hotspots-layer';

      var tappedCount = 0;

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var charmTitle = theme.itemLabels[idx] || ('Charm ' + (idx + 1));
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item universe-hotspot universe-hotspot-' + (idx + 1) + ' scene-item-' + (idx + 1);
          btn.setAttribute('aria-label', charmTitle + ' — tap to reveal memory');
          btn.innerHTML =
            '<span class="universe-charm-glow" aria-hidden="true"></span>' +
            '<canvas class="charm-sparkles-canvas" width="220" height="220" aria-hidden="true"></canvas>';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            if (!btn.classList.contains('is-glowing')) {
              tappedCount = Math.min(3, tappedCount + 1);
              bloomImg.style.opacity = (tappedCount / 3).toFixed(3);
            }
            btn.classList.add('is-glowing');
            startCharmSparkles(btn);

            if (sceneModalTitle) {
              sceneModalTitle.textContent = charmTitle;
            }
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            var itemPhoto = data.wishPhotos && data.wishPhotos[idx];
            if (sceneModalPhotoWrap && sceneModalPhoto && itemPhoto) {
              sceneModalPhoto.src = itemPhoto;
              sceneModalPhotoWrap.hidden = false;
            } else if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          layer.appendChild(btn);
        })(i);
      }

      stageBox.appendChild(layer);
      sceneFlightArea.appendChild(stageBox);
    }

    function triggerSecretSpark(cvs, isBurst) {
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var w = cvs.width;
      var h = cvs.height;
      var cx = w * 0.5;
      var cy = h * 0.5;
      var count = isBurst ? 46 : 22;
      var pts = [];
      for (var i = 0; i < count; i++) {
        var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        var spd = (isBurst ? 3.5 : 2.2) + Math.random() * (isBurst ? 7.5 : 4.2);
        pts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: (isBurst ? 2.4 : 1.8) + Math.random() * (isBurst ? 3.6 : 2.4),
          life: 1,
          decay: isBurst ? 0.016 + Math.random() * 0.014 : 0.028 + Math.random() * 0.018,
        });
      }
      var start = performance.now();
      function tick(now) {
        c.clearRect(0, 0, w, h);
        var alive = false;
        if (isBurst) {
          var elapsed = (now - start) / 700;
          if (elapsed < 1) {
            var rad = 60 + elapsed * (w * 0.42);
            var grad = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, 'rgba(255, 245, 206, ' + (0.68 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(0.5, 'rgba(255, 210, 118, ' + (0.36 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(1, 'rgba(255, 210, 118, 0)');
            c.fillStyle = grad;
            c.fillRect(0, 0, w, h);
          }
        }
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = '#fff1c4';
          c.shadowColor = 'rgba(255, 206, 108, 0.98)';
          c.shadowBlur = isBurst ? 16 : 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (alive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        } else {
          c.clearRect(0, 0, w, h);
        }
      }
      if (!isReduced()) {
        domeSparkleRafIds.push(requestAnimationFrame(tick));
      }
    }

    function buildSecretLanguageScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'secret-stage-box';

      var photoPaths = [
        'images/themes/shake-1.jpg',
        'images/themes/shake-2.jpg',
        'images/themes/shake-3.jpg',
      ];
      var photoEls = [];
      for (var p = 0; p < 3; p++) {
        var img = document.createElement('img');
        img.className = 'secret-stage-img' + (p === 0 ? ' is-visible' : '');
        img.src = photoPaths[p];
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        stageBox.appendChild(img);
        photoEls.push(img);
      }

      var sparkCvs = document.createElement('canvas');
      sparkCvs.className = 'secret-spark-canvas';
      sparkCvs.width = 1280;
      sparkCvs.height = 720;
      sparkCvs.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(sparkCvs);

      var stepsBar = document.createElement('div');
      stepsBar.className = 'secret-steps-bar';

      var stepBtns = [];
      var currentStep = 0;

      function activateStep(idx) {
        if (idx !== currentStep || collected[idx]) return;
        activeIdx = idx;
        lastBtn = stepBtns[idx];

        for (var j = 0; j < photoEls.length; j++) {
          photoEls[j].classList.toggle('is-visible', j === idx);
        }
        triggerSecretSpark(sparkCvs, false);

        var stepTitle = theme.itemLabels[idx] || ('Step ' + (idx + 1));
        if (sceneModalTitle) sceneModalTitle.textContent = stepTitle;
        if (sceneModalMsg) {
          sceneModalMsg.textContent =
            data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
        }
        if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

        setTimeout(function () {
          if (sceneWishModal) sceneWishModal.hidden = false;
          if (sceneModalClose) sceneModalClose.focus();
        }, isReduced() ? 20 : 420);
      }

      var tapArea = document.createElement('button');
      tapArea.type = 'button';
      tapArea.className = 'secret-tap-area';
      tapArea.setAttribute('aria-label', 'Tap to perform current handshake step');
      tapArea.addEventListener('click', function () {
        activateStep(currentStep);
      });
      stageBox.appendChild(tapArea);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var label = theme.itemLabels[idx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'scene-item secret-step-btn scene-item-' + (idx + 1) + (idx === 0 ? ' is-current' : '');
          btn.disabled = idx !== 0;
          btn.innerHTML = '<span class="secret-step-num">' + (idx + 1) + '</span><span>' + label + '</span>';
          btn.addEventListener('click', function () {
            activateStep(idx);
          });
          stepsBar.appendChild(btn);
          stepBtns.push(btn);
        })(i);
      }

      stageBox._advanceSecretStep = function (completedIdx) {
        var next = completedIdx + 1;
        currentStep = next;
        if (next < 3) {
          for (var j = 0; j < photoEls.length; j++) {
            photoEls[j].classList.toggle('is-visible', j === next);
          }
          if (stepBtns[next]) {
            stepBtns[next].disabled = false;
            stepBtns[next].classList.add('is-current');
          }
          if (scenePrompt) {
            scenePrompt.textContent = 'Tap ' + theme.itemLabels[next] + ' next';
          }
        } else {
          tapArea.disabled = true;
        }
      };

      stageBox._triggerFinalBurst = function () {
        stageBox.classList.add('is-golden-burst');
        triggerSecretSpark(sparkCvs, true);
      };

      stageBox.appendChild(stepsBar);
      sceneFlightArea.appendChild(stageBox);
    }

    function launchDiyaFireworks() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.diya-fireworks-canvas') : null;
      if (!cvs || isReduced()) return;
      var box = sceneFlightArea.getBoundingClientRect();
      cvs.width = Math.max(1, Math.round(box.width));
      cvs.height = Math.max(1, Math.round(box.height));
      var c = cvs.getContext('2d');
      if (!c) return;

      var w = cvs.width;
      var h = cvs.height;
      var bursts = [
        { cx: w * 0.28, cy: h * 0.22, delay: 0, colors: ['#ffd87a', '#ff9d3b', '#fff3cc'] },
        { cx: w * 0.68, cy: h * 0.18, delay: 280, colors: ['#ffca62', '#ff6e7f', '#fff4d4'] },
        { cx: w * 0.48, cy: h * 0.15, delay: 560, colors: ['#ffe596', '#ffaa48', '#ffffff'] },
      ];
      var particles = [];
      for (var b = 0; b < bursts.length; b++) {
        var br = bursts[b];
        for (var i = 0; i < 34; i++) {
          var ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.2;
          var spd = 1.6 + Math.random() * 3.4;
          particles.push({
            x: br.cx,
            y: br.cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.6 + Math.random() * 2.2,
            color: br.colors[i % br.colors.length],
            delay: br.delay,
            life: 1,
            decay: 0.014 + Math.random() * 0.01,
          });
        }
      }

      var start = performance.now();
      function tick(now) {
        var elapsed = now - start;
        c.clearRect(0, 0, w, h);
        var anyAlive = false;
        for (var j = 0; j < particles.length; j++) {
          var p = particles[j];
          if (elapsed < p.delay) {
            anyAlive = true;
            continue;
          }
          if (p.life <= 0) continue;
          anyAlive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035;
          p.vx *= 0.985;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = p.color;
          c.shadowColor = p.color;
          c.shadowBlur = 12;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (anyAlive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        }
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function buildDiyaGlowScene() {
      var fwCvs = document.createElement('canvas');
      fwCvs.className = 'diya-fireworks-canvas';
      fwCvs.setAttribute('aria-hidden', 'true');
      sceneFlightArea.appendChild(fwCvs);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item scene-item-' + (idx + 1) + ' diya-btn';
          btn.setAttribute('aria-label', theme.itemLabels[idx] + ' — tap to light');
          btn.innerHTML =
            '<span class="diya-warm-glow" aria-hidden="true"></span>' +
            '<img class="diya-img-off" src="images/themes/diya-off-clear.png" alt="">' +
            '<img class="diya-img-on" src="images/themes/diya-on-clear.png" alt="">';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-lit');

            if (sceneModalTitle) sceneModalTitle.textContent = 'Festive Wish';
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          sceneFlightArea.appendChild(btn);
        })(i);
      }
    }

    function buildPeaPodScene() {
      var stage = document.createElement('div');
      stage.className = 'pea-pod-stage';

      var shell = document.createElement('div');
      shell.className = 'pea-pod-shell';

      var closedImg = document.createElement('img');
      closedImg.className = 'pod-img-closed';
      closedImg.src = 'images/themes/pod-closed-clear.png';
      closedImg.alt = '';
      closedImg.setAttribute('aria-hidden', 'true');

      var openImg = document.createElement('img');
      openImg.className = 'pod-img-open';
      openImg.src = 'images/themes/pod-open-clear.png';
      openImg.alt = '';
      openImg.setAttribute('aria-hidden', 'true');

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'pod-closed-trigger';
      trigger.setAttribute('aria-label', 'Tap the closed pea pod to open it');

      trigger.addEventListener('click', function () {
        if (stage.classList.contains('is-pod-open')) return;
        stage.classList.add('is-pod-open');
        trigger.disabled = true;
        if (scenePrompt) {
          scenePrompt.textContent = 'Tap each pea to read their memory';
        }
      });

      shell.appendChild(closedImg);
      shell.appendChild(openImg);
      shell.appendChild(trigger);

      var fNames = data.friendNames || ['Friend 1', 'Friend 2'];
      for (var p = 0; p < 2; p++) {
        (function (idx) {
          var friendName = fNames[idx] || ('Friend ' + (idx + 1));
          var peaBtn = document.createElement('button');
          peaBtn.type = 'button';
          peaBtn.className = 'scene-item scene-item-' + (idx + 1) + ' pea-btn';
          peaBtn.setAttribute('aria-label', friendName + ' — tap to open memory');

          var frame = document.createElement('span');
          frame.className = 'pea-avatar-frame';
          var photoUrl = data.wishPhotos && data.wishPhotos[idx];
          if (photoUrl) {
            var img = document.createElement('img');
            img.className = 'pea-avatar-img';
            img.src = photoUrl;
            img.alt = friendName;
            frame.appendChild(img);
          } else {
            var mono = document.createElement('span');
            mono.className = 'pea-avatar-monogram';
            mono.textContent = (friendName.charAt(0) || 'F').toUpperCase();
            frame.appendChild(mono);
          }

          var nameSpan = document.createElement('span');
          nameSpan.className = 'pea-friend-name';
          nameSpan.textContent = friendName;

          peaBtn.appendChild(frame);
          peaBtn.appendChild(nameSpan);

          peaBtn.addEventListener('click', function () {
            if (!stage.classList.contains('is-pod-open') || collected[idx]) return;
            activeIdx = idx;
            lastBtn = peaBtn;
            if (sceneModalTitle) {
              sceneModalTitle.textContent = friendName + '\u2019s Memory';
            }
            if (sceneModalMsg) {
              sceneModalMsg.textContent = data.wishes[idx] || theme.defaultWishes[idx] || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap && sceneModalPhoto && photoUrl) {
              sceneModalPhoto.src = photoUrl;
              sceneModalPhotoWrap.hidden = false;
            } else if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }
            if (sceneWishModal) sceneWishModal.hidden = false;
            if (sceneModalClose) sceneModalClose.focus();
          });

          shell.appendChild(peaBtn);
        })(p);
      }

      stage.appendChild(shell);
      sceneFlightArea.appendChild(stage);
    }

    function startCharmSparkles(btn) {
      if (isReduced()) return;
      var cvs = btn ? btn.querySelector('.charm-sparkles-canvas') : null;
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var pts = [];
      for (var i = 0; i < 16; i++) {
        var angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
        var dist = 24 + Math.random() * 68;
        pts.push({
          x: 110 + Math.cos(angle) * dist,
          y: 110 + Math.sin(angle) * dist,
          vy: -0.22 - Math.random() * 0.38,
          vx: (Math.random() - 0.5) * 0.25,
          r: 1.5 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
        });
      }
      function tick(now) {
        c.clearRect(0, 0, cvs.width, cvs.height);
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          p.y += p.vy;
          p.x += p.vx + Math.sin(now * 0.0025 + p.phase) * 0.2;
          if (p.y < 18) {
            p.y = 185;
            p.x = 35 + Math.random() * 150;
          }
          var alpha = 0.42 + 0.52 * Math.sin(now * 0.005 + p.phase);
          c.save();
          c.globalAlpha = Math.max(0.15, alpha);
          c.fillStyle = '#ffebb8';
          c.shadowColor = 'rgba(255, 206, 110, 0.96)';
          c.shadowBlur = 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        var id = requestAnimationFrame(tick);
        domeSparkleRafIds.push(id);
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function drawGoldenPromiseThread() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.charms-thread-canvas') : null;
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;

      // Charm centers on 1280x720 16:9 canvas: (32%, 80.5%), (50%, 78.2%), (69%, 72.5%)
      var p0 = { x: 410, y: 580 };
      var p1 = { x: 640, y: 563 };
      var p2 = { x: 883, y: 522 };
      var c1 = { x: 525, y: 545 };
      var c2 = { x: 762, y: 516 };

      function quadPt(a, ctrl, b, t) {
        var u = 1 - t;
        return {
          x: u * u * a.x + 2 * u * t * ctrl.x + t * t * b.x,
          y: u * u * a.y + 2 * u * t * ctrl.y + t * t * b.y,
        };
      }

      var duration = isReduced() ? 10 : 1350;
      var start = performance.now();

      function drawNode(pt, alpha) {
        c.save();
        c.globalAlpha = alpha;
        c.fillStyle = '#fff5d6';
        c.shadowColor = 'rgba(255, 212, 118, 0.98)';
        c.shadowBlur = 18;
        c.beginPath();
        c.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      function render(now) {
        var elapsed = now - start;
        var progress = Math.min(1, elapsed / duration);
        var eased = 1 - Math.pow(1 - progress, 2.2);

        c.clearRect(0, 0, cvs.width, cvs.height);
        c.save();
        c.lineCap = 'round';
        c.lineJoin = 'round';

        // Outer soft golden aura
        c.strokeStyle = 'rgba(255, 210, 120, 0.45)';
        c.lineWidth = 10;
        c.shadowColor = 'rgba(255, 204, 102, 0.95)';
        c.shadowBlur = 22;

        function tracePath(tMax) {
          c.beginPath();
          c.moveTo(p0.x, p0.y);
          var steps = 48;
          var seg1Limit = Math.min(1, tMax * 2);
          for (var i = 1; i <= Math.floor(steps * seg1Limit); i++) {
            var pt = quadPt(p0, c1, p1, i / steps);
            c.lineTo(pt.x, pt.y);
          }
          if (seg1Limit > 0) {
            var end1 = quadPt(p0, c1, p1, seg1Limit);
            c.lineTo(end1.x, end1.y);
          }
          if (tMax > 0.5) {
            var seg2Limit = Math.min(1, (tMax - 0.5) * 2);
            for (var j = 1; j <= Math.floor(steps * seg2Limit); j++) {
              var pt2 = quadPt(p1, c2, p2, j / steps);
              c.lineTo(pt2.x, pt2.y);
            }
            var end2 = quadPt(p1, c2, p2, seg2Limit);
            c.lineTo(end2.x, end2.y);
          }
        }

        tracePath(eased);
        c.stroke();

        // Bright golden thread core
        c.strokeStyle = 'rgba(255, 244, 206, 0.96)';
        c.lineWidth = 3;
        c.shadowBlur = 10;
        tracePath(eased);
        c.stroke();
        c.restore();

        drawNode(p0, 0.95);
        if (eased >= 0.5) drawNode(p1, Math.min(1, (eased - 0.5) * 4 + 0.35));
        if (eased >= 0.98) drawNode(p2, 1);

        if (eased > 0 && eased < 1) {
          var tip = eased <= 0.5 ? quadPt(p0, c1, p1, eased * 2) : quadPt(p1, c2, p2, (eased - 0.5) * 2);
          drawNode(tip, 1);
        }

        if (progress < 1) {
          domeSparkleRafIds.push(requestAnimationFrame(render));
        }
      }

      domeSparkleRafIds.push(requestAnimationFrame(render));
    }

    function buildPinkyPromiseScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'charms-stage-box';

      var bgImg = document.createElement('img');
      bgImg.className = 'charms-stage-img';
      bgImg.src = 'images/themes/promise-charms.jpg';
      bgImg.alt = '';
      bgImg.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(bgImg);

      var threadCvs = document.createElement('canvas');
      threadCvs.className = 'charms-thread-canvas';
      threadCvs.width = 1280;
      threadCvs.height = 720;
      threadCvs.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(threadCvs);

      var layer = document.createElement('div');
      layer.className = 'charms-hotspots-layer';

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var promiseTitle = theme.itemLabels[idx] || ('Promise ' + (idx + 1));
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item charm-hotspot charm-hotspot-' + (idx + 1) + ' scene-item-' + (idx + 1);
          btn.setAttribute('aria-label', promiseTitle + ' — tap to reveal promise');
          btn.innerHTML =
            '<span class="charm-inner-glow" aria-hidden="true"></span>' +
            '<canvas class="charm-sparkles-canvas" width="220" height="220" aria-hidden="true"></canvas>';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-glowing');
            startCharmSparkles(btn);

            if (sceneModalTitle) {
              sceneModalTitle.textContent = promiseTitle;
            }
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          layer.appendChild(btn);
        })(i);
      }

      stageBox.appendChild(layer);
      sceneFlightArea.appendChild(stageBox);
    }

    function triggerSecretSpark(cvs, isBurst) {
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var w = cvs.width;
      var h = cvs.height;
      var cx = w * 0.5;
      var cy = h * 0.5;
      var count = isBurst ? 46 : 22;
      var pts = [];
      for (var i = 0; i < count; i++) {
        var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        var spd = (isBurst ? 3.5 : 2.2) + Math.random() * (isBurst ? 7.5 : 4.2);
        pts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: (isBurst ? 2.4 : 1.8) + Math.random() * (isBurst ? 3.6 : 2.4),
          life: 1,
          decay: isBurst ? 0.016 + Math.random() * 0.014 : 0.028 + Math.random() * 0.018,
        });
      }
      var start = performance.now();
      function tick(now) {
        c.clearRect(0, 0, w, h);
        var alive = false;
        if (isBurst) {
          var elapsed = (now - start) / 700;
          if (elapsed < 1) {
            var rad = 60 + elapsed * (w * 0.42);
            var grad = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, 'rgba(255, 245, 206, ' + (0.68 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(0.5, 'rgba(255, 210, 118, ' + (0.36 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(1, 'rgba(255, 210, 118, 0)');
            c.fillStyle = grad;
            c.fillRect(0, 0, w, h);
          }
        }
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = '#fff1c4';
          c.shadowColor = 'rgba(255, 206, 108, 0.98)';
          c.shadowBlur = isBurst ? 16 : 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (alive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        } else {
          c.clearRect(0, 0, w, h);
        }
      }
      if (!isReduced()) {
        domeSparkleRafIds.push(requestAnimationFrame(tick));
      }
    }

    function buildSecretLanguageScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'secret-stage-box';

      var photoPaths = [
        'images/themes/shake-1.jpg',
        'images/themes/shake-2.jpg',
        'images/themes/shake-3.jpg',
      ];
      var photoEls = [];
      for (var p = 0; p < 3; p++) {
        var img = document.createElement('img');
        img.className = 'secret-stage-img' + (p === 0 ? ' is-visible' : '');
        img.src = photoPaths[p];
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        stageBox.appendChild(img);
        photoEls.push(img);
      }

      var sparkCvs = document.createElement('canvas');
      sparkCvs.className = 'secret-spark-canvas';
      sparkCvs.width = 1280;
      sparkCvs.height = 720;
      sparkCvs.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(sparkCvs);

      var stepsBar = document.createElement('div');
      stepsBar.className = 'secret-steps-bar';

      var stepBtns = [];
      var currentStep = 0;

      function activateStep(idx) {
        if (idx !== currentStep || collected[idx]) return;
        activeIdx = idx;
        lastBtn = stepBtns[idx];

        for (var j = 0; j < photoEls.length; j++) {
          photoEls[j].classList.toggle('is-visible', j === idx);
        }
        triggerSecretSpark(sparkCvs, false);

        var stepTitle = theme.itemLabels[idx] || ('Step ' + (idx + 1));
        if (sceneModalTitle) sceneModalTitle.textContent = stepTitle;
        if (sceneModalMsg) {
          sceneModalMsg.textContent =
            data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
        }
        if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

        setTimeout(function () {
          if (sceneWishModal) sceneWishModal.hidden = false;
          if (sceneModalClose) sceneModalClose.focus();
        }, isReduced() ? 20 : 420);
      }

      var tapArea = document.createElement('button');
      tapArea.type = 'button';
      tapArea.className = 'secret-tap-area';
      tapArea.setAttribute('aria-label', 'Tap to perform current handshake step');
      tapArea.addEventListener('click', function () {
        activateStep(currentStep);
      });
      stageBox.appendChild(tapArea);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var label = theme.itemLabels[idx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'scene-item secret-step-btn scene-item-' + (idx + 1) + (idx === 0 ? ' is-current' : '');
          btn.disabled = idx !== 0;
          btn.innerHTML = '<span class="secret-step-num">' + (idx + 1) + '</span><span>' + label + '</span>';
          btn.addEventListener('click', function () {
            activateStep(idx);
          });
          stepsBar.appendChild(btn);
          stepBtns.push(btn);
        })(i);
      }

      stageBox._advanceSecretStep = function (completedIdx) {
        var next = completedIdx + 1;
        currentStep = next;
        if (next < 3) {
          for (var j = 0; j < photoEls.length; j++) {
            photoEls[j].classList.toggle('is-visible', j === next);
          }
          if (stepBtns[next]) {
            stepBtns[next].disabled = false;
            stepBtns[next].classList.add('is-current');
          }
          if (scenePrompt) {
            scenePrompt.textContent = 'Tap ' + theme.itemLabels[next] + ' next';
          }
        } else {
          tapArea.disabled = true;
        }
      };

      stageBox._triggerFinalBurst = function () {
        stageBox.classList.add('is-golden-burst');
        triggerSecretSpark(sparkCvs, true);
      };

      stageBox.appendChild(stepsBar);
      sceneFlightArea.appendChild(stageBox);
    }

    function launchDiyaFireworks() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.diya-fireworks-canvas') : null;
      if (!cvs || isReduced()) return;
      var box = sceneFlightArea.getBoundingClientRect();
      cvs.width = Math.max(1, Math.round(box.width));
      cvs.height = Math.max(1, Math.round(box.height));
      var c = cvs.getContext('2d');
      if (!c) return;

      var w = cvs.width;
      var h = cvs.height;
      var bursts = [
        { cx: w * 0.28, cy: h * 0.22, delay: 0, colors: ['#ffd87a', '#ff9d3b', '#fff3cc'] },
        { cx: w * 0.68, cy: h * 0.18, delay: 280, colors: ['#ffca62', '#ff6e7f', '#fff4d4'] },
        { cx: w * 0.48, cy: h * 0.15, delay: 560, colors: ['#ffe596', '#ffaa48', '#ffffff'] },
      ];
      var particles = [];
      for (var b = 0; b < bursts.length; b++) {
        var br = bursts[b];
        for (var i = 0; i < 34; i++) {
          var ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.2;
          var spd = 1.6 + Math.random() * 3.4;
          particles.push({
            x: br.cx,
            y: br.cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.6 + Math.random() * 2.2,
            color: br.colors[i % br.colors.length],
            delay: br.delay,
            life: 1,
            decay: 0.014 + Math.random() * 0.01,
          });
        }
      }

      var start = performance.now();
      function tick(now) {
        var elapsed = now - start;
        c.clearRect(0, 0, w, h);
        var anyAlive = false;
        for (var j = 0; j < particles.length; j++) {
          var p = particles[j];
          if (elapsed < p.delay) {
            anyAlive = true;
            continue;
          }
          if (p.life <= 0) continue;
          anyAlive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035;
          p.vx *= 0.985;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = p.color;
          c.shadowColor = p.color;
          c.shadowBlur = 12;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (anyAlive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        }
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function buildDiyaGlowScene() {
      var fwCvs = document.createElement('canvas');
      fwCvs.className = 'diya-fireworks-canvas';
      fwCvs.setAttribute('aria-hidden', 'true');
      sceneFlightArea.appendChild(fwCvs);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item scene-item-' + (idx + 1) + ' diya-btn';
          btn.setAttribute('aria-label', theme.itemLabels[idx] + ' — tap to light');
          btn.innerHTML =
            '<span class="diya-warm-glow" aria-hidden="true"></span>' +
            '<img class="diya-img-off" src="images/themes/diya-off-clear.png" alt="">' +
            '<img class="diya-img-on" src="images/themes/diya-on-clear.png" alt="">';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-lit');

            if (sceneModalTitle) sceneModalTitle.textContent = 'Festive Wish';
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          sceneFlightArea.appendChild(btn);
        })(i);
      }
    }

    function buildUniverseScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'universe-stage-box';

      var bgImg = document.createElement('img');
      bgImg.className = 'universe-stage-img';
      bgImg.src = 'images/themes/friend-tree.jpg';
      bgImg.alt = '';
      bgImg.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(bgImg);

      var bloomImg = document.createElement('img');
      bloomImg.className = 'universe-bloom-img';
      bloomImg.src = 'images/themes/friend-tree-bloom.jpg';
      bloomImg.alt = '';
      bloomImg.setAttribute('aria-hidden', 'true');
      bloomImg.style.opacity = '0';
      stageBox.appendChild(bloomImg);

      var layer = document.createElement('div');
      layer.className = 'universe-hotspots-layer';

      var tappedCount = 0;

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var charmTitle = theme.itemLabels[idx] || ('Charm ' + (idx + 1));
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item universe-hotspot universe-hotspot-' + (idx + 1) + ' scene-item-' + (idx + 1);
          btn.setAttribute('aria-label', charmTitle + ' — tap to reveal memory');
          btn.innerHTML =
            '<span class="universe-charm-glow" aria-hidden="true"></span>' +
            '<canvas class="charm-sparkles-canvas" width="220" height="220" aria-hidden="true"></canvas>';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            if (!btn.classList.contains('is-glowing')) {
              tappedCount = Math.min(3, tappedCount + 1);
              bloomImg.style.opacity = (tappedCount / 3).toFixed(3);
            }
            btn.classList.add('is-glowing');
            startCharmSparkles(btn);

            if (sceneModalTitle) {
              sceneModalTitle.textContent = charmTitle;
            }
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            var itemPhoto = data.wishPhotos && data.wishPhotos[idx];
            if (sceneModalPhotoWrap && sceneModalPhoto && itemPhoto) {
              sceneModalPhoto.src = itemPhoto;
              sceneModalPhotoWrap.hidden = false;
            } else if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          layer.appendChild(btn);
        })(i);
      }

      stageBox.appendChild(layer);
      sceneFlightArea.appendChild(stageBox);
    }

    function triggerSecretSpark(cvs, isBurst) {
      if (!cvs) return;
      var c = cvs.getContext('2d');
      if (!c) return;
      var w = cvs.width;
      var h = cvs.height;
      var cx = w * 0.5;
      var cy = h * 0.5;
      var count = isBurst ? 46 : 22;
      var pts = [];
      for (var i = 0; i < count; i++) {
        var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        var spd = (isBurst ? 3.5 : 2.2) + Math.random() * (isBurst ? 7.5 : 4.2);
        pts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: (isBurst ? 2.4 : 1.8) + Math.random() * (isBurst ? 3.6 : 2.4),
          life: 1,
          decay: isBurst ? 0.016 + Math.random() * 0.014 : 0.028 + Math.random() * 0.018,
        });
      }
      var start = performance.now();
      function tick(now) {
        c.clearRect(0, 0, w, h);
        var alive = false;
        if (isBurst) {
          var elapsed = (now - start) / 700;
          if (elapsed < 1) {
            var rad = 60 + elapsed * (w * 0.42);
            var grad = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, 'rgba(255, 245, 206, ' + (0.68 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(0.5, 'rgba(255, 210, 118, ' + (0.36 * (1 - elapsed)).toFixed(3) + ')');
            grad.addColorStop(1, 'rgba(255, 210, 118, 0)');
            c.fillStyle = grad;
            c.fillRect(0, 0, w, h);
          }
        }
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = '#fff1c4';
          c.shadowColor = 'rgba(255, 206, 108, 0.98)';
          c.shadowBlur = isBurst ? 16 : 10;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (alive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        } else {
          c.clearRect(0, 0, w, h);
        }
      }
      if (!isReduced()) {
        domeSparkleRafIds.push(requestAnimationFrame(tick));
      }
    }

    function buildSecretLanguageScene() {
      var stageBox = document.createElement('div');
      stageBox.className = 'secret-stage-box';

      var photoPaths = [
        'images/themes/shake-1.jpg',
        'images/themes/shake-2.jpg',
        'images/themes/shake-3.jpg',
      ];
      var photoEls = [];
      for (var p = 0; p < 3; p++) {
        var img = document.createElement('img');
        img.className = 'secret-stage-img' + (p === 0 ? ' is-visible' : '');
        img.src = photoPaths[p];
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        stageBox.appendChild(img);
        photoEls.push(img);
      }

      var sparkCvs = document.createElement('canvas');
      sparkCvs.className = 'secret-spark-canvas';
      sparkCvs.width = 1280;
      sparkCvs.height = 720;
      sparkCvs.setAttribute('aria-hidden', 'true');
      stageBox.appendChild(sparkCvs);

      var stepsBar = document.createElement('div');
      stepsBar.className = 'secret-steps-bar';

      var stepBtns = [];
      var currentStep = 0;

      function activateStep(idx) {
        if (idx !== currentStep || collected[idx]) return;
        activeIdx = idx;
        lastBtn = stepBtns[idx];

        for (var j = 0; j < photoEls.length; j++) {
          photoEls[j].classList.toggle('is-visible', j === idx);
        }
        triggerSecretSpark(sparkCvs, false);

        var stepTitle = theme.itemLabels[idx] || ('Step ' + (idx + 1));
        if (sceneModalTitle) sceneModalTitle.textContent = stepTitle;
        if (sceneModalMsg) {
          sceneModalMsg.textContent =
            data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
        }
        if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

        setTimeout(function () {
          if (sceneWishModal) sceneWishModal.hidden = false;
          if (sceneModalClose) sceneModalClose.focus();
        }, isReduced() ? 20 : 420);
      }

      var tapArea = document.createElement('button');
      tapArea.type = 'button';
      tapArea.className = 'secret-tap-area';
      tapArea.setAttribute('aria-label', 'Tap to perform current handshake step');
      tapArea.addEventListener('click', function () {
        activateStep(currentStep);
      });
      stageBox.appendChild(tapArea);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var label = theme.itemLabels[idx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'scene-item secret-step-btn scene-item-' + (idx + 1) + (idx === 0 ? ' is-current' : '');
          btn.disabled = idx !== 0;
          btn.innerHTML = '<span class="secret-step-num">' + (idx + 1) + '</span><span>' + label + '</span>';
          btn.addEventListener('click', function () {
            activateStep(idx);
          });
          stepsBar.appendChild(btn);
          stepBtns.push(btn);
        })(i);
      }

      stageBox._advanceSecretStep = function (completedIdx) {
        var next = completedIdx + 1;
        currentStep = next;
        if (next < 3) {
          for (var j = 0; j < photoEls.length; j++) {
            photoEls[j].classList.toggle('is-visible', j === next);
          }
          if (stepBtns[next]) {
            stepBtns[next].disabled = false;
            stepBtns[next].classList.add('is-current');
          }
          if (scenePrompt) {
            scenePrompt.textContent = 'Tap ' + theme.itemLabels[next] + ' next';
          }
        } else {
          tapArea.disabled = true;
        }
      };

      stageBox._triggerFinalBurst = function () {
        stageBox.classList.add('is-golden-burst');
        triggerSecretSpark(sparkCvs, true);
      };

      stageBox.appendChild(stepsBar);
      sceneFlightArea.appendChild(stageBox);
    }

    function launchDiyaFireworks() {
      var cvs = sceneFlightArea ? sceneFlightArea.querySelector('.diya-fireworks-canvas') : null;
      if (!cvs || isReduced()) return;
      var box = sceneFlightArea.getBoundingClientRect();
      cvs.width = Math.max(1, Math.round(box.width));
      cvs.height = Math.max(1, Math.round(box.height));
      var c = cvs.getContext('2d');
      if (!c) return;

      var w = cvs.width;
      var h = cvs.height;
      var bursts = [
        { cx: w * 0.28, cy: h * 0.22, delay: 0, colors: ['#ffd87a', '#ff9d3b', '#fff3cc'] },
        { cx: w * 0.68, cy: h * 0.18, delay: 280, colors: ['#ffca62', '#ff6e7f', '#fff4d4'] },
        { cx: w * 0.48, cy: h * 0.15, delay: 560, colors: ['#ffe596', '#ffaa48', '#ffffff'] },
      ];
      var particles = [];
      for (var b = 0; b < bursts.length; b++) {
        var br = bursts[b];
        for (var i = 0; i < 34; i++) {
          var ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.2;
          var spd = 1.6 + Math.random() * 3.4;
          particles.push({
            x: br.cx,
            y: br.cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.6 + Math.random() * 2.2,
            color: br.colors[i % br.colors.length],
            delay: br.delay,
            life: 1,
            decay: 0.014 + Math.random() * 0.01,
          });
        }
      }

      var start = performance.now();
      function tick(now) {
        var elapsed = now - start;
        c.clearRect(0, 0, w, h);
        var anyAlive = false;
        for (var j = 0; j < particles.length; j++) {
          var p = particles[j];
          if (elapsed < p.delay) {
            anyAlive = true;
            continue;
          }
          if (p.life <= 0) continue;
          anyAlive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035;
          p.vx *= 0.985;
          p.life -= p.decay;
          if (p.life <= 0) continue;
          c.save();
          c.globalAlpha = Math.max(0, p.life);
          c.fillStyle = p.color;
          c.shadowColor = p.color;
          c.shadowBlur = 12;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        if (anyAlive) {
          domeSparkleRafIds.push(requestAnimationFrame(tick));
        }
      }
      domeSparkleRafIds.push(requestAnimationFrame(tick));
    }

    function buildDiyaGlowScene() {
      var fwCvs = document.createElement('canvas');
      fwCvs.className = 'diya-fireworks-canvas';
      fwCvs.setAttribute('aria-hidden', 'true');
      sceneFlightArea.appendChild(fwCvs);

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item scene-item-' + (idx + 1) + ' diya-btn';
          btn.setAttribute('aria-label', theme.itemLabels[idx] + ' — tap to light');
          btn.innerHTML =
            '<span class="diya-warm-glow" aria-hidden="true"></span>' +
            '<img class="diya-img-off" src="images/themes/diya-off-clear.png" alt="">' +
            '<img class="diya-img-on" src="images/themes/diya-on-clear.png" alt="">';

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;
            btn.classList.add('is-lit');

            if (sceneModalTitle) sceneModalTitle.textContent = 'Festive Wish';
            if (sceneModalMsg) {
              sceneModalMsg.textContent =
                data.wishes[idx] || (theme.defaultWishes && theme.defaultWishes[idx]) || DEFAULT_DATA.wishes[idx];
            }
            if (sceneModalPhotoWrap) sceneModalPhotoWrap.hidden = true;

            setTimeout(function () {
              if (sceneWishModal) sceneWishModal.hidden = false;
              if (sceneModalClose) sceneModalClose.focus();
            }, isReduced() ? 20 : 480);
          });

          sceneFlightArea.appendChild(btn);
        })(i);
      }
    }

    function buildSceneItems() {
      if (!sceneFlightArea) return;
      stopBalloonLoop();
      balloonActors = [];
      planeActors = [];
      sceneFlightArea.innerHTML = '';
      sceneFlightArea.className = 'scene-flight-area scene-items-' + data.themeId;

      if (data.themeId === 'pieces-of-us') {
        buildPuzzleScene();
        return;
      }

      if (data.themeId === 'moments-under-glass') {
        buildDomesScene();
        return;
      }

      if (data.themeId === 'two-peas-in-a-pod') {
        buildPeaPodScene();
        return;
      }

      if (data.themeId === 'pinky-promise') {
        buildPinkyPromiseScene();
        return;
      }

      if (data.themeId === 'our-little-universe') {
        buildUniverseScene();
        return;
      }

      if (data.themeId === 'our-secret-language') {
        buildSecretLanguageScene();
        return;
      }

      if (data.themeId === 'diya-glow') {
        buildDiyaGlowScene();
        return;
      }

      if (data.themeId === 'written-in-the-stars') {
        var constellationCvs = document.createElement('canvas');
        constellationCvs.className = 'star-constellation-canvas';
        constellationCvs.width = 640;
        constellationCvs.height = 460;
        constellationCvs.setAttribute('aria-hidden', 'true');
        sceneFlightArea.appendChild(constellationCvs);
      }

      if (data.themeId === 'lanterns-of-love') {
        var heartCvs = document.createElement('canvas');
        heartCvs.className = 'lantern-heart-canvas';
        heartCvs.setAttribute('aria-hidden', 'true');
        sceneFlightArea.appendChild(heartCvs);
      }

      if (data.themeId === 'treasure-of-memories') {
        var stageBox = document.createElement('div');
        stageBox.className = 'treasure-stage-box';

        var bgImg = document.createElement('img');
        bgImg.className = 'treasure-room-img';
        bgImg.src = 'images/themes/treasure-room.jpg';
        bgImg.alt = '';
        bgImg.setAttribute('aria-hidden', 'true');
        stageBox.appendChild(bgImg);

        var keysLayer = document.createElement('div');
        keysLayer.className = 'treasure-keys-layer';
        for (var k = 0; k < 3; k++) {
          (function (keyIdx) {
            var kBtn = document.createElement('button');
            kBtn.type = 'button';
            kBtn.className = 'treasure-key-btn treasure-key-' + (keyIdx + 1);
            kBtn.setAttribute('aria-label', theme.keyLabels[keyIdx]);
            kBtn.innerHTML = '<img class="treasure-key-img" src="images/themes/key-clear.png" alt="">';
            kBtn.addEventListener('click', function () {
              if (usedKeys[keyIdx] || isUnlockingBox) return;
              selectedKeyIdx = keyIdx;
              var allKeys = keysLayer.querySelectorAll('.treasure-key-btn');
              for (var ak = 0; ak < allKeys.length; ak++) {
                allKeys[ak].classList.remove('is-selected');
              }
              kBtn.classList.add('is-selected');
              if (scenePrompt) scenePrompt.textContent = 'Key found — click a gold box to open it';
            });
            keysLayer.appendChild(kBtn);
          })(k);
        }

        var boxesLayer = document.createElement('div');
        boxesLayer.className = 'treasure-boxes-layer';
        for (var b = 0; b < 3; b++) {
          (function (boxIdx) {
            var bBtn = document.createElement('button');
            bBtn.type = 'button';
            bBtn.className = 'scene-item treasure-box-hotspot treasure-box-' + (boxIdx + 1) + ' scene-item-' + (boxIdx + 1);
            bBtn.setAttribute('aria-label', theme.itemLabels[boxIdx]);
            bBtn.innerHTML = '<span class="box-open-glow" aria-hidden="true"></span>';

            bBtn.addEventListener('click', function () {
              if (collected[boxIdx] || isUnlockingBox) return;
              if (selectedKeyIdx < 0) {
                if (scenePrompt) scenePrompt.textContent = 'Find a golden key first';
                return;
              }

              isUnlockingBox = true;
              var keyIdx = selectedKeyIdx;
              usedKeys[keyIdx] = true;
              selectedKeyIdx = -1;
              activeIdx = boxIdx;
              lastBtn = bBtn;

              var kEl = keysLayer.querySelector('.treasure-key-' + (keyIdx + 1));
              var openDelay = isReduced() ? 40 : 800;

              if (kEl && !isReduced()) {
                var kRect = kEl.getBoundingClientRect();
                var bRect = bBtn.getBoundingClientRect();
                var dx = bRect.left + bRect.width / 2 - (kRect.left + kRect.width / 2);
                var dy = bRect.top + bRect.height * 0.52 - (kRect.top + kRect.height / 2);
                kEl.classList.remove('is-selected');
                kEl.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease 0.45s';
                kEl.style.transform = 'translate(' + Math.round(dx) + 'px, ' + Math.round(dy) + 'px) rotate(90deg) scale(0.75)';
                kEl.style.opacity = '0';
                kEl.disabled = true;
              } else if (kEl) {
                kEl.hidden = true;
                kEl.disabled = true;
              }

              setTimeout(function () {
                bBtn.classList.add('is-opened');
                if (sceneModalMsg) {
                  sceneModalMsg.textContent = data.wishes[boxIdx] || DEFAULT_DATA.wishes[boxIdx];
                }
                var itemPhoto = data.wishPhotos && data.wishPhotos[boxIdx];
                if (sceneModalPhotoWrap && sceneModalPhoto && itemPhoto) {
                  sceneModalPhoto.src = itemPhoto;
                  sceneModalPhotoWrap.hidden = false;
                } else if (sceneModalPhotoWrap) {
                  sceneModalPhotoWrap.hidden = true;
                }
                setTimeout(function () {
                  isUnlockingBox = false;
                  if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                  if (sceneModalClose) sceneModalClose.focus();
                }, isReduced() ? 20 : 480);
              }, openDelay);
            });

            boxesLayer.appendChild(bBtn);
          })(b);
        }

        stageBox.appendChild(keysLayer);
        stageBox.appendChild(boxesLayer);
        sceneFlightArea.appendChild(stageBox);
        return;
      }

      for (var i = 0; i < itemCount; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'scene-item scene-item-' +
            (idx + 1) +
            (data.themeId === 'balloon-of-wishes' ? ' balloon-flyer' : '') +
            (data.themeId === 'paper-planes-of-dreams' ? ' plane-flyer' : '');
          btn.setAttribute('aria-label', theme.itemLabels[idx]);
          btn.innerHTML = buildSceneItemMarkup(idx);

          btn.addEventListener('click', function () {
            if (collected[idx]) return;
            activeIdx = idx;
            lastBtn = btn;

            if (sceneModalMsg) {
              sceneModalMsg.textContent = data.wishes[idx] || DEFAULT_DATA.wishes[idx];
            }

            var itemPhoto = data.wishPhotos && data.wishPhotos[idx];
            if (
              sceneModalPhotoWrap &&
              sceneModalPhoto &&
              (data.themeId === 'treasure-of-memories' ||
                data.themeId === 'gift-of-memories' ||
                data.themeId === 'sealed-with-pride') &&
              itemPhoto
            ) {
              sceneModalPhoto.src = itemPhoto;
              sceneModalPhotoWrap.hidden = false;
            } else if (sceneModalPhotoWrap) {
              sceneModalPhotoWrap.hidden = true;
            }

            if (data.themeId === 'gift-of-memories') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-shaking');
                setTimeout(function () {
                  btn.classList.remove('is-shaking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 460);
                }, 420);
              } else {
                btn.classList.add('is-opened');
                if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (data.themeId === 'balloon-of-wishes') {
              if (balloonActors[idx]) balloonActors[idx].popped = true;
              btn.classList.add('is-popped');
              btn.disabled = true;
              spawnBalloonPopBurst(btn, idx);
              setTimeout(function () {
                if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 320);
              return;
            }

            if (data.themeId === 'lanterns-of-love') {
              btn.disabled = true;
              btn.classList.add('is-rising');
              moveLanternToHeart(btn, idx);
              setTimeout(function () {
                if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 450);
              return;
            }

            if (data.themeId === 'messages-in-a-bottle') {
              btn.disabled = true;
              btn.classList.add('is-washing-ashore');
              var shoreDelay = isReduced() ? 20 : 520;
              var unrollDelay = isReduced() ? 20 : 340;
              setTimeout(function () {
                btn.classList.add('is-cork-popped');
                setTimeout(function () {
                  if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
                  if (sceneModalClose) sceneModalClose.focus();
                }, unrollDelay);
              }, shoreDelay);
              return;
            }

            if (data.themeId === 'written-in-the-stars') {
              // handled by default modal below
            }

            if (data.themeId === 'sands-of-success') {
              btn.disabled = true;
              btn.classList.add('is-turning');
              triggerHourglassSparkles(btn);
              setTimeout(function () {
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 650);
              return;
            }

            if (data.themeId === 'sealed-with-pride') {
              btn.disabled = true;
              if (!isReduced()) {
                btn.classList.add('is-cracking');
                setTimeout(function () {
                  btn.classList.remove('is-cracking');
                  btn.classList.add('is-opened');
                  setTimeout(function () {
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 420);
                }, 320);
              } else {
                btn.classList.add('is-opened');
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }
              return;
            }

            if (sceneWishModal) sceneWishModal.hidden = false;
            if (sceneModalClose) sceneModalClose.focus();
          });

          if (data.themeId === 'balloon-of-wishes') {
            var actor = {
              el: btn,
              x: 0,
              y: 0,
              elapsed: idx * 0.35,
              rise: 0,
              fx: 0.42 + idx * 0.11,
              fy: 0.54 - idx * 0.08,
              px: idx * 2.1 + Math.random() * 0.8,
              py: idx * 1.4 + Math.random() * 0.8,
              pz: idx * 1.9,
              slowed: false,
              popped: false,
            };
            btn.addEventListener('pointerenter', function () {
              actor.slowed = true;
            });
            btn.addEventListener('pointerleave', function () {
              actor.slowed = false;
            });
            btn.addEventListener('touchstart', function () {
              actor.slowed = true;
            }, { passive: true });
            btn.addEventListener('focus', function () {
              actor.slowed = true;
            });
            btn.addEventListener('blur', function () {
              actor.slowed = false;
            });
            balloonActors.push(actor);
          }

          if (data.themeId === 'paper-planes-of-dreams') {
            var pActor = {
              el: btn,
              img: btn.querySelector('.plane-photo-img'),
              x: 0,
              y: 0,
              vx: 1,
              vy: 0,
              elapsed: idx * 1.35,
              fx: 0.48 + idx * 0.09,
              fy: 0.62 - idx * 0.07,
              px: idx * 2.1,
              py: idx * 1.5,
              pz: idx * 1.8,
              slowed: false,
              flown: false,
            };
            btn.addEventListener('pointerenter', function () {
              pActor.slowed = true;
            });
            btn.addEventListener('pointerleave', function () {
              pActor.slowed = false;
            });
            btn.addEventListener('touchstart', function () {
              pActor.slowed = true;
            }, { passive: true });
            btn.addEventListener('focus', function () {
              pActor.slowed = true;
            });
            btn.addEventListener('blur', function () {
              pActor.slowed = false;
            });
            planeActors.push(pActor);
          }

          sceneFlightArea.appendChild(btn);
        })(i);
      }

      if (data.themeId === 'balloon-of-wishes') {
        startBalloonFlightLoop();
      } else if (data.themeId === 'paper-planes-of-dreams') {
        startPlaneFlightLoop();
      }
    }

    function closeSceneModal() {
      if (sceneWishModal) sceneWishModal.hidden = true;
      if (activeIdx < 0 || collected[activeIdx]) {
        if (lastBtn) lastBtn.focus();
        return;
      }

      var idx = activeIdx;
      collected[idx] = true;
      var itemBtn = sceneFlightArea ? sceneFlightArea.querySelector('.scene-item-' + (idx + 1)) : null;

      if (itemBtn) {
        if (data.themeId === 'pieces-of-us') {
          itemBtn.classList.add('is-placed');
        } else if (
          data.themeId === 'moments-under-glass' ||
          data.themeId === 'pinky-promise' ||
          data.themeId === 'our-little-universe'
        ) {
          itemBtn.classList.add('is-glowing');
        } else if (data.themeId === 'diya-glow') {
          itemBtn.classList.add('is-lit');
        } else if (data.themeId === 'our-secret-language') {
          itemBtn.classList.remove('is-current');
          itemBtn.classList.add('is-collected');
          var secretBox = sceneFlightArea ? sceneFlightArea.querySelector('.secret-stage-box') : null;
          if (secretBox && secretBox._advanceSecretStep) {
            secretBox._advanceSecretStep(idx);
          }
        } else if (data.themeId !== 'paper-planes-of-dreams') {
          itemBtn.classList.add('is-collected');
        }
        itemBtn.disabled = true;
      }

      var total = updateSceneCounter();
      activeIdx = -1;

      if (data.themeId === 'paper-planes-of-dreams' && planeActors[idx]) {
        var pa = planeActors[idx];
        pa.flown = true;
        if (total < itemCount) {
          var dirX = pa.vx >= 0 ? 520 : -520;
          var dirY = -160;
          itemBtn.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease 0.2s';
          itemBtn.style.transform =
            'translate3d(' + Math.round(pa.x - 72 + dirX) + 'px, ' + Math.round(pa.y - 30 + dirY) + 'px, 0) scale(0.55)';
          itemBtn.style.opacity = '0';
        } else {
          var box = sceneFlightArea ? sceneFlightArea.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
          var cx = Math.round(box.width / 2 - 72);
          var cy = Math.round(box.height / 2 - 30);
          if (pa.img) pa.img.classList.remove('is-flipped');
          itemBtn.style.zIndex = '5';
          itemBtn.style.transition = 'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease 0.65s';
          itemBtn.style.transform = 'translate3d(' + cx + 'px, ' + cy + 'px, 0) scale(2.4) rotate(0deg)';
          itemBtn.style.opacity = '0';
        }
      }

      if (total < itemCount && data.themeId === 'treasure-of-memories' && scenePrompt) {
        scenePrompt.textContent = theme.instruction;
      }

      if (total === itemCount) {
        if (scenePrompt) {
          if (data.themeId === 'lanterns-of-love') {
            scenePrompt.textContent = 'All three lanterns released!';
          } else if (data.themeId === 'messages-in-a-bottle') {
            scenePrompt.textContent = 'All three messages washed ashore!';
          } else if (data.themeId === 'pieces-of-us') {
            scenePrompt.textContent = 'All three pieces joined!';
          } else if (data.themeId === 'written-in-the-stars') {
            scenePrompt.textContent = 'Two stars joined in one sky!';
          } else if (data.themeId === 'paper-planes-of-dreams') {
            scenePrompt.textContent = 'Your dream is unfolding!';
          } else if (data.themeId === 'two-peas-in-a-pod') {
            scenePrompt.textContent = 'Two peas in a pod — forever friends!';
          } else if (data.themeId === 'pinky-promise') {
            scenePrompt.textContent = 'Three promises bound in golden light!';
          } else if (data.themeId === 'our-little-universe') {
            scenePrompt.textContent = 'Our little universe is in full bloom!';
          } else if (data.themeId === 'our-secret-language') {
            scenePrompt.textContent = 'Secret handshake complete!';
          } else if (data.themeId === 'diya-glow') {
            scenePrompt.textContent = 'All three diyas lit — happy festivities!';
          } else {
            scenePrompt.textContent = 'All wishes opened!';
          }
        }
        var delay = isReduced() ? 220 : 500;

        finaleTimer = setTimeout(function () {
          if (data.themeId === 'balloon-of-wishes') {
            stopBalloonLoop();
            launchCelebrationBalloons();
          } else if (data.themeId === 'lanterns-of-love') {
            drawLanternHeart();
          } else if (data.themeId === 'pieces-of-us') {
            var board = sceneFlightArea ? sceneFlightArea.querySelector('.puzzle-board-stage') : null;
            if (board) board.classList.add('is-complete');
          } else if (data.themeId === 'written-in-the-stars') {
            var stars = sceneFlightArea ? sceneFlightArea.querySelectorAll('.scene-item') : [];
            for (var st = 0; st < stars.length; st++) {
              stars[st].classList.add('is-gliding-together');
            }
            drawHeartConstellation();
          } else if (data.themeId === 'sands-of-success') {
            if (scenePrompt) scenePrompt.textContent = 'Past, Present, and Future aligned!';
            sceneExp.classList.add('is-room-golden');
          } else if (data.themeId === 'paper-planes-of-dreams') {
            stopBalloonLoop();
          } else if (data.themeId === 'two-peas-in-a-pod') {
            var podStage = sceneFlightArea ? sceneFlightArea.querySelector('.pea-pod-stage') : null;
            if (podStage) podStage.classList.add('is-peas-glowing');
          } else if (data.themeId === 'pinky-promise') {
            drawGoldenPromiseThread();
          } else if (data.themeId === 'our-secret-language') {
            var secretStage = sceneFlightArea ? sceneFlightArea.querySelector('.secret-stage-box') : null;
            if (secretStage && secretStage._triggerFinalBurst) {
              secretStage._triggerFinalBurst();
            }
          } else if (data.themeId === 'diya-glow') {
            launchDiyaFireworks();
          }

          var cardDelay = isReduced()
            ? 180
            : data.themeId === 'lanterns-of-love'
              ? 1750
              : data.themeId === 'balloon-of-wishes'
              ? 1200
              : data.themeId === 'pieces-of-us'
                ? 1500
                : data.themeId === 'written-in-the-stars'
                  ? 1900
                  : data.themeId === 'sands-of-success'
                    ? 1350
                    : data.themeId === 'two-peas-in-a-pod'
                      ? 1400
                      : data.themeId === 'pinky-promise'
                        ? 1600
                        : data.themeId === 'our-little-universe'
                          ? 1400
                          : data.themeId === 'our-secret-language'
                            ? 1400
                            : data.themeId === 'diya-glow'
                              ? 1700
                          : data.themeId === 'paper-planes-of-dreams'
                          ? 650
                          : 600;

          openTimer = setTimeout(function () {
            if (sceneCardOverlay) {
              sceneCardOverlay.hidden = false;
            }
            if (sceneCard3d) {
              sceneCard3d.classList.remove('is-open');
              setTimeout(function () {
                sceneCard3d.classList.add('is-open');
              }, 80);
            }
          }, cardDelay);
        }, delay);
      }
    }

    if (sceneModalClose) {
      sceneModalClose.addEventListener('click', closeSceneModal);
    }

    if (sceneWishModal) {
      sceneWishModal.addEventListener('click', function (ev) {
        if (ev.target === sceneWishModal) closeSceneModal();
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && sceneWishModal && !sceneWishModal.hidden) {
        closeSceneModal();
      }
    });

    function resetScene() {
      if (finaleTimer) {
        clearTimeout(finaleTimer);
        finaleTimer = null;
      }
      if (openTimer) {
        clearTimeout(openTimer);
        openTimer = null;
      }
      collected = [];
      for (var ri = 0; ri < itemCount; ri++) collected.push(false);
      activeIdx = -1;
      updateSceneCounter();
      if (scenePrompt) scenePrompt.textContent = theme.instruction;
      if (sceneTargetZone) sceneTargetZone.classList.remove('is-unlocked');
      sceneExp.classList.remove('is-room-golden');
      if (sceneCard3d) sceneCard3d.classList.remove('is-open');
      if (sceneCardOverlay) {
        sceneCardOverlay.hidden = true;
        sceneCardOverlay.classList.remove('is-rising-out');
      }
      if (sceneWishModal) sceneWishModal.hidden = true;
      buildSceneItems();
    }

    if (sceneReplayBtn) {
      sceneReplayBtn.addEventListener('click', resetScene);
    }

    resetScene();
    setTimeout(function () {
      sceneExp.classList.add('is-entered');
    }, 60);
  }
  }

  if (window.MemoraStorage && window.MemoraStorage.loadBirthdaySurprise) {
    window.MemoraStorage.loadBirthdaySurprise()
      .then(function (record) {
        startWithData(normalizeData(record));
      })
      .catch(function () {
        startWithData(normalizeData(null));
      });
  } else {
    startWithData(normalizeData(null));
  }
})();
