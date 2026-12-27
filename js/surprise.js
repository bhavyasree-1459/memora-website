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
      return {
        themeId: urlTheme || DEFAULT_DATA.themeId,
        name: DEFAULT_DATA.name,
        mainMessage: DEFAULT_DATA.mainMessage,
        wishes: DEFAULT_DATA.wishes.slice(),
        wishPhotos: DEFAULT_DATA.wishPhotos.slice(),
        photoDataUrl: '',
      };
    }
    var rawTid = parsed.themeId === 'gift-surprise' ? 'gift-of-memories' : parsed.themeId;
    var resolvedTid = urlTheme || (THEME_CONFIG[rawTid] ? rawTid : DEFAULT_DATA.themeId);
    return {
      themeId: resolvedTid,
      name: (parsed.name || '').trim() || DEFAULT_DATA.name,
      mainMessage: (parsed.mainMessage || '').trim() || DEFAULT_DATA.mainMessage,
      wishes: Array.isArray(parsed.wishes) && parsed.wishes.length === 3 ? parsed.wishes : DEFAULT_DATA.wishes,
      wishPhotos: Array.isArray(parsed.wishPhotos) && parsed.wishPhotos.length === 3 ? parsed.wishPhotos : ['', '', ''],
      photoDataUrl: parsed.photoDataUrl || '',
    };
  }

  function startWithData(data) {
    var theme = THEME_CONFIG[data.themeId];
    var stageSection = document.getElementById('surprise-stage-section');
    var cardSection = document.getElementById('surprise-card-section');

    if (document.body) document.body.setAttribute('data-theme', data.themeId);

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
      for (var i = 0; i < 3; i++) {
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
      collected = [false, false, false];
      usedKeys = [false, false, false];
      selectedKeyIdx = -1;
      isUnlockingBox = false;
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

    var collected = [false, false, false];
    var usedKeys = [false, false, false];
    var selectedKeyIdx = -1;
    var isUnlockingBox = false;
    var activeIdx = -1;
    var lastBtn = null;
    var finaleTimer = null;
    var openTimer = null;
    var balloonRafId = null;
    var balloonActors = [];

    function stopBalloonLoop() {
      if (balloonRafId) {
        cancelAnimationFrame(balloonRafId);
        balloonRafId = null;
      }
    }

    function isReduced() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function updateSceneCounter() {
      var n = 0;
      for (var i = 0; i < collected.length; i++) {
        if (collected[i]) n++;
      }
      if (sceneCounter) sceneCounter.textContent = n + '/3';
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

    function buildSceneItems() {
      if (!sceneFlightArea) return;
      stopBalloonLoop();
      balloonActors = [];
      sceneFlightArea.innerHTML = '';
      sceneFlightArea.className = 'scene-flight-area scene-items-' + data.themeId;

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

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'scene-item scene-item-' + (idx + 1) + (data.themeId === 'balloon-of-wishes' ? ' balloon-flyer' : '');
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
              (data.themeId === 'treasure-of-memories' || data.themeId === 'gift-of-memories') &&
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
                    if (sceneWishModal) sceneWishModal.hidden = false;
                    if (sceneModalClose) sceneModalClose.focus();
                  }, 460);
                }, 420);
              } else {
                btn.classList.add('is-opened');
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
                if (sceneWishModal) sceneWishModal.hidden = false;
                if (sceneModalClose) sceneModalClose.focus();
              }, isReduced() ? 20 : 320);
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

          sceneFlightArea.appendChild(btn);
        })(i);
      }

      if (data.themeId === 'balloon-of-wishes') {
        startBalloonFlightLoop();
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
        itemBtn.classList.add('is-collected');
        itemBtn.disabled = true;
      }

      var total = updateSceneCounter();
      activeIdx = -1;

      if (total < 3 && data.themeId === 'treasure-of-memories' && scenePrompt) {
        scenePrompt.textContent = theme.instruction;
      }

      if (total === 3) {
        if (scenePrompt) scenePrompt.textContent = 'All wishes opened!';
        var delay = isReduced() ? 220 : 500;

        finaleTimer = setTimeout(function () {
          if (data.themeId === 'balloon-of-wishes') {
            stopBalloonLoop();
            launchCelebrationBalloons();
          }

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
          }, isReduced() ? 180 : (data.themeId === 'balloon-of-wishes' ? 1200 : 600));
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
      collected = [false, false, false];
      usedKeys = [false, false, false];
      selectedKeyIdx = -1;
      isUnlockingBox = false;
      activeIdx = -1;
      updateSceneCounter();
      if (scenePrompt) scenePrompt.textContent = theme.instruction;
      if (sceneTargetZone) sceneTargetZone.classList.remove('is-unlocked');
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
