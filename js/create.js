(function () {
  var THEMES_BY_OCCASION = {
    Birthday: [
      {
        id: 'butterfly-garden',
        name: 'Butterfly Garden',
        subtitle: 'Three glowing butterflies · Deep plum & gold',
        bgTop: '#2d1436',
        bgMid: '#180a1f',
        bgBottom: '#0b040f',
        glow: 'rgba(242, 197, 124, 0.34)',
        accent: '#f2c57c',
        accentSoft: 'rgba(242, 197, 124, 0.44)',
        textPrimary: '#f9effa',
        textMuted: 'rgba(249, 239, 250, 0.84)',
        pattern: 'petals',
      },
      {
        id: 'balloon-of-wishes',
        name: 'Balloon of Wishes',
        subtitle: 'Golden-hour meadow · Three glossy balloons',
        bgTop: '#3d2418',
        bgMid: '#241410',
        bgBottom: '#100807',
        glow: 'rgba(244, 198, 128, 0.36)',
        accent: '#f2c57c',
        accentSoft: 'rgba(242, 197, 124, 0.44)',
        textPrimary: '#fbf2e6',
        textMuted: 'rgba(251, 242, 230, 0.84)',
        pattern: 'halo',
      },
      {
        id: 'treasure-of-memories',
        name: 'Treasure of Memories',
        subtitle: 'Candlelit chest · Three golden keys',
        bgTop: '#362110',
        bgMid: '#1e1108',
        bgBottom: '#0c0603',
        glow: 'rgba(245, 192, 96, 0.36)',
        accent: '#f5c060',
        accentSoft: 'rgba(245, 192, 96, 0.44)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'embers',
      },
      {
        id: 'gift-of-memories',
        name: 'The Gift of Memories',
        subtitle: 'Warm table · Three wrapped gift boxes',
        bgTop: '#381622',
        bgMid: '#200b13',
        bgBottom: '#0e0408',
        glow: 'rgba(243, 201, 132, 0.32)',
        accent: '#f3c984',
        accentSoft: 'rgba(243, 201, 132, 0.44)',
        textPrimary: '#fdf2f4',
        textMuted: 'rgba(253, 242, 244, 0.84)',
        pattern: 'halo',
      },
    ],
    Anniversary: [
      {
        id: 'lanterns-of-love',
        name: 'Lanterns of Love',
        subtitle: 'Night beach · Three glowing sky lanterns',
        bgTop: '#162136',
        bgMid: '#0d1424',
        bgBottom: '#060911',
        glow: 'rgba(244, 188, 108, 0.34)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.42)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'stars',
      },
      {
        id: 'messages-in-a-bottle',
        name: 'Messages in a Bottle',
        subtitle: 'Sunset shore · Three drifting glass bottles',
        bgTop: '#3a2518',
        bgMid: '#21150f',
        bgBottom: '#0d0806',
        glow: 'rgba(246, 196, 120, 0.34)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.42)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'halo',
      },
      {
        id: 'pieces-of-us',
        name: 'Pieces of Us',
        subtitle: 'Wooden table · Three photo jigsaw pieces',
        bgTop: '#332016',
        bgMid: '#1e120c',
        bgBottom: '#0d0704',
        glow: 'rgba(244, 192, 118, 0.34)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.42)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'embers',
      },
      {
        id: 'written-in-the-stars',
        name: 'Written in the Stars',
        subtitle: 'Milky Way · Two partner stars',
        bgTop: '#131d32',
        bgMid: '#0b1120',
        bgBottom: '#05070e',
        glow: 'rgba(244, 212, 142, 0.34)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.42)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'stars',
      },
    ],
    Graduation: [
      {
        id: 'sands-of-success',
        name: 'Sands of Success',
        subtitle: 'Sunlit library · Three golden hourglasses',
        bgTop: '#2c1f14',
        bgMid: '#19110b',
        bgBottom: '#0a0704',
        glow: 'rgba(242, 194, 112, 0.36)',
        accent: '#f0c472',
        accentSoft: 'rgba(240, 196, 114, 0.44)',
        textPrimary: '#faf4e8',
        textMuted: 'rgba(250, 244, 232, 0.84)',
        pattern: 'rays',
      },
      {
        id: 'paper-planes-of-dreams',
        name: 'Paper Planes of Dreams',
        subtitle: 'Campus sky · Three soaring paper planes',
        bgTop: '#2c2538',
        bgMid: '#181422',
        bgBottom: '#0a0810',
        glow: 'rgba(242, 196, 122, 0.36)',
        accent: '#f0c472',
        accentSoft: 'rgba(240, 196, 114, 0.44)',
        textPrimary: '#faf4e8',
        textMuted: 'rgba(250, 244, 232, 0.84)',
        pattern: 'halo',
      },
      {
        id: 'sealed-with-pride',
        name: 'Sealed with Pride',
        subtitle: 'Study desk · Three wax-sealed letters',
        bgTop: '#321c14',
        bgMid: '#1c0f0b',
        bgBottom: '#0b0604',
        glow: 'rgba(236, 186, 112, 0.34)',
        accent: '#f0c472',
        accentSoft: 'rgba(240, 196, 114, 0.44)',
        textPrimary: '#faf4e8',
        textMuted: 'rgba(250, 244, 232, 0.84)',
        pattern: 'embers',
      },
      {
        id: 'moments-under-glass',
        name: 'Moments Under Glass',
        subtitle: 'Warm bokeh · Three keepsake glass domes',
        bgTop: '#2a1d12',
        bgMid: '#160f09',
        bgBottom: '#080503',
        glow: 'rgba(245, 198, 118, 0.36)',
        accent: '#f0c472',
        accentSoft: 'rgba(240, 196, 114, 0.44)',
        textPrimary: '#faf4e8',
        textMuted: 'rgba(250, 244, 232, 0.84)',
        pattern: 'halo',
      },
    ],
    Friendship: [
      {
        id: 'two-peas-in-a-pod',
        name: 'Two Peas in a Pod',
        subtitle: 'Sunlit pea garden · Two friends inside',
        bgTop: '#1d2d1a',
        bgMid: '#121d10',
        bgBottom: '#080e07',
        glow: 'rgba(196, 224, 134, 0.34)',
        accent: '#dce7a0',
        accentSoft: 'rgba(220, 231, 160, 0.44)',
        textPrimary: '#f6f8ef',
        textMuted: 'rgba(246, 248, 239, 0.84)',
        pattern: 'petals',
      },
      {
        id: 'pinky-promise',
        name: 'Pinky Promise',
        subtitle: 'Blossom branch · Three promise charms',
        bgTop: '#261a29',
        bgMid: '#160f1a',
        bgBottom: '#09060c',
        glow: 'rgba(245, 206, 132, 0.36)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.44)',
        textPrimary: '#fbf3f6',
        textMuted: 'rgba(251, 243, 246, 0.84)',
        pattern: 'stars',
      },
      {
        id: 'our-little-universe',
        name: 'Our Little Universe',
        subtitle: 'Starlit tree · Three blooming charms',
        bgTop: '#161b2e',
        bgMid: '#0d111f',
        bgBottom: '#060810',
        glow: 'rgba(246, 208, 134, 0.36)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.44)',
        textPrimary: '#f9f3fa',
        textMuted: 'rgba(249, 243, 250, 0.84)',
        pattern: 'stars',
      },
      {
        id: 'our-secret-language',
        name: 'Our Secret Language',
        subtitle: 'Golden hour · Three handshake steps',
        bgTop: '#332215',
        bgMid: '#1f140c',
        bgBottom: '#0d0805',
        glow: 'rgba(248, 204, 126, 0.38)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.44)',
        textPrimary: '#fdf4ea',
        textMuted: 'rgba(253, 244, 234, 0.84)',
        pattern: 'halo',
      },
    ],
    Festival: [
      {
        id: 'diya-glow',
        name: 'Diya Glow',
        subtitle: 'Festive courtyard · Three glowing diyas',
        bgTop: '#3a1e0c',
        bgMid: '#201006',
        bgBottom: '#0d0602',
        glow: 'rgba(255, 184, 78, 0.38)',
        accent: '#f7c56e',
        accentSoft: 'rgba(247, 197, 110, 0.46)',
        textPrimary: '#fdf1df',
        textMuted: 'rgba(253, 241, 223, 0.84)',
        pattern: 'embers',
      },
    ],
  };

  var OCCASION_HEADLINES = {
    Birthday: 'Wishing you a luminous year ahead',
    Anniversary: 'Here is to every chapter together',
    Graduation: 'Celebrating your remarkable milestone',
    Friendship: 'Grateful for every moment shared',
    Festival: 'May light and warmth fill your home',
  };

  var pageOccasion = document.body ? document.body.getAttribute('data-occasion') : '';
  var initialOccasion = pageOccasion && THEMES_BY_OCCASION[pageOccasion] ? pageOccasion : 'Birthday';
  var initialThemes = THEMES_BY_OCCASION[initialOccasion];

  var state = {
    occasion: initialOccasion,
    themeId: initialThemes[0].id,
    name: '',
    message: '',
    photo: null,
    photoDataUrl: '',
    wishPhotos: ['', '', ''],
  };

  var canvas = document.getElementById('greeting-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var occasionPills = document.getElementById('occasion-pills');
  var themeGrid = document.getElementById('theme-grid');
  var nameInput = document.getElementById('recipient-name');
  var photoInput = document.getElementById('photo-upload');
  var photoFileName = document.getElementById('photo-file-name');
  var clearPhotoBtn = document.getElementById('clear-photo-btn');
  var messageInput = document.getElementById('greeting-message');
  var previewMeta = document.getElementById('preview-meta');
  var previewSurpriseBtn = document.getElementById('preview-surprise-btn');
  var sendBtn = document.getElementById('send-surprise-btn');
  var downloadBtn = document.getElementById('download-png-btn');
  var shareStatus = document.getElementById('share-status');
  var wish1Input = document.getElementById('wish-1');
  var wish2Input = document.getElementById('wish-2');
  var wish3Input = document.getElementById('wish-3');
  var friendName1Input = document.getElementById('friend-name-1');
  var friendName2Input = document.getElementById('friend-name-2');
  var wishPhotoRows = document.querySelectorAll('.wish-photo-row');
  var wishPhotoInputs = [
    document.getElementById('wish-photo-1'),
    document.getElementById('wish-photo-2'),
    document.getElementById('wish-photo-3'),
  ];
  var wishPhotoNames = [
    document.getElementById('wish-photo-name-1'),
    document.getElementById('wish-photo-name-2'),
    document.getElementById('wish-photo-name-3'),
  ];

  function updateWishPhotoVisibility() {
    var show =
      state.themeId === 'treasure-of-memories' ||
      state.themeId === 'gift-of-memories' ||
      state.themeId === 'sealed-with-pride' ||
      state.themeId === 'moments-under-glass' ||
      state.themeId === 'two-peas-in-a-pod' ||
      state.themeId === 'our-little-universe';
    for (var i = 0; i < wishPhotoRows.length; i++) {
      wishPhotoRows[i].hidden = !show;
    }
    var isTwoStars = state.themeId === 'written-in-the-stars';
    if (state.occasion === 'Friendship') {
      var isPeas = state.themeId === 'two-peas-in-a-pod';
      var isPinky = state.themeId === 'pinky-promise';
      var isUniverse = state.themeId === 'our-little-universe';
      var isSecret = state.themeId === 'our-secret-language';
      var pinkyOnlyFields = document.querySelectorAll('.pinky-only-field');
      var peaOnlyFields = document.querySelectorAll('.pea-only-field');
      for (var pi = 0; pi < pinkyOnlyFields.length; pi++) {
        pinkyOnlyFields[pi].hidden = isPeas;
      }
      for (var pe = 0; pe < peaOnlyFields.length; pe++) {
        peaOnlyFields[pe].hidden = !isPeas;
      }
      var detailsHeading = document.getElementById('step-details-heading');
      if (detailsHeading) {
        detailsHeading.textContent = isSecret
          ? '2. Personalise Your Secret Language'
          : isUniverse
            ? '2. Personalise Your Universe'
            : isPinky
              ? '2. Personalise Your Promises'
              : '2. Personalise Your Pod';
      }
      var wishLabel1 = document.getElementById('wish-label-1');
      var wishLabel2 = document.getElementById('wish-label-2');
      var wishLabel3 = document.getElementById('wish-label-3');
      if (wishLabel1) {
        wishLabel1.textContent = isSecret
          ? 'Step 1 — Fist Bump'
          : isUniverse
            ? 'Charm 1 — Laughter'
            : isPinky
              ? 'Promise 1 — Never leave'
              : 'First Pea (Friend 1)';
      }
      if (wishLabel2) {
        wishLabel2.textContent = isSecret
          ? 'Step 2 — High Five'
          : isUniverse
            ? 'Charm 2 — Trust'
            : isPinky
              ? 'Promise 2 — Always support'
              : 'Second Pea (Friend 2)';
      }
      if (wishLabel3) {
        wishLabel3.textContent = isSecret
          ? 'Step 3 — Pinky Lock'
          : isUniverse
            ? 'Charm 3 — Memories'
            : 'Promise 3 — Forever friends';
      }
      var photoLbl1 = document.getElementById('wish-photo-label-1');
      var photoLbl2 = document.getElementById('wish-photo-label-2');
      var photoLbl3 = document.getElementById('wish-photo-label-3');
      if (photoLbl1) photoLbl1.textContent = isUniverse ? 'Laughter Photo (optional)' : 'Friend 1 Photo (optional)';
      if (photoLbl2) photoLbl2.textContent = isUniverse ? 'Trust Photo (optional)' : 'Friend 2 Photo (optional)';
      if (photoLbl3) photoLbl3.textContent = 'Memories Photo (optional)';
      if (wish1Input) {
        wish1Input.placeholder = isSecret
          ? 'Write an inside joke, memory or message for Fist Bump...'
          : isUniverse
            ? 'Write your Laughter message...'
            : isPinky
              ? 'Write your Never leave promise message...'
              : "Friend 1's memory or message...";
      }
      if (wish2Input) {
        wish2Input.placeholder = isSecret
          ? 'Write an inside joke, memory or message for High Five...'
          : isUniverse
            ? 'Write your Trust message...'
            : isPinky
              ? 'Write your Always support promise message...'
              : "Friend 2's memory or message...";
      }
      if (wish3Input) {
        wish3Input.placeholder = isSecret
          ? 'Write an inside joke, memory or message for Pinky Lock...'
          : isUniverse
            ? 'Write your Memories message...'
            : 'Write your Forever friends promise message...';
      }
      if (!isPeas && nameInput) {
        state.name = nameInput.value;
      } else if (isPeas) {
        var fn1 = friendName1Input ? friendName1Input.value.trim() : '';
        var fn2 = friendName2Input ? friendName2Input.value.trim() : '';
        state.name = fn1 && fn2 ? fn1 + ' & ' + fn2 : fn1 || fn2;
      }
      return;
    }

    if (wish3Input) {
      var wish3Group = wish3Input.closest('.wish-item-group');
      if (wish3Group) wish3Group.hidden = isTwoStars;
      var wishGroupParent = wish3Input.closest('.field-group');
      var wishHeading = wishGroupParent ? wishGroupParent.querySelector('.field-label') : null;
      if (wishHeading) {
        wishHeading.innerHTML = isTwoStars
          ? 'Two Partner Wishes <span class="field-hint">(optional — defaults used if empty)</span>'
          : 'Three Surprise Wishes <span class="field-hint">(optional — defaults used if empty)</span>';
      }
    }
  }

  for (var wp = 0; wp < wishPhotoInputs.length; wp++) {
    (function (idx) {
      var inputEl = wishPhotoInputs[idx];
      if (!inputEl) return;
      inputEl.addEventListener('change', function () {
        var file = inputEl.files && inputEl.files[0];
        if (!file) return;
        if (wishPhotoNames[idx]) wishPhotoNames[idx].textContent = file.name;
        var reader = new FileReader();
        reader.onload = function (ev) {
          var img = new Image();
          img.onload = function () {
            state.wishPhotos[idx] = compressPhotoForStorage(img);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    })(wp);
  }

  function getSelectedTheme() {
    var list = THEMES_BY_OCCASION[state.occasion] || THEMES_BY_OCCASION.Birthday;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.themeId) return list[i];
    }
    return list[0];
  }

  var bgImageCache = {};

  function getThemeBgImage(themeId) {
    if (bgImageCache[themeId]) return bgImageCache[themeId];
    var bdayMap = window.MEMORA_BIRTHDAY_BGS || {};
    var occMap = window.MEMORA_OCCASION_BGS || {};
    var src = bdayMap[themeId] || occMap[themeId];
    if (!src) return null;

    var img = new Image();
    img.onload = function () {
      renderMainGreeting();
    };
    img.src = src;
    bgImageCache[themeId] = img;
    return img;
  }

  function drawThemeBackdrop(targetCtx, w, h, theme) {
    var bgImg = w >= 600 ? getThemeBgImage(theme.id) : null;

    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      var iw = bgImg.naturalWidth;
      var ih = bgImg.naturalHeight;
      var scale = Math.max(w / iw, h / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      var dx = (w - dw) / 2;
      var dy = (h - dh) / 2;
      targetCtx.drawImage(bgImg, dx, dy, dw, dh);

      var overlayGrad = targetCtx.createLinearGradient(0, 0, 0, h);
      overlayGrad.addColorStop(0, 'rgba(13, 8, 7, 0.56)');
      overlayGrad.addColorStop(0.45, 'rgba(13, 8, 7, 0.42)');
      overlayGrad.addColorStop(1, 'rgba(13, 8, 7, 0.72)');
      targetCtx.fillStyle = overlayGrad;
      targetCtx.fillRect(0, 0, w, h);
    } else {
      var bgGrad = targetCtx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, theme.bgTop);
      bgGrad.addColorStop(0.5, theme.bgMid);
      bgGrad.addColorStop(1, theme.bgBottom);
      targetCtx.fillStyle = bgGrad;
      targetCtx.fillRect(0, 0, w, h);

      var radial = targetCtx.createRadialGradient(w * 0.5, h * 0.34, w * 0.04, w * 0.5, h * 0.34, w * 0.62);
      radial.addColorStop(0, theme.glow);
      radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = radial;
      targetCtx.fillRect(0, 0, w, h);
    }

    targetCtx.save();
    if (theme.pattern === 'embers' || theme.pattern === 'stars') {
      var count = theme.pattern === 'stars' ? 44 : 28;
      for (var i = 0; i < count; i++) {
        var px = ((i * 197 + 43) % 100) / 100 * w;
        var py = ((i * 313 + 71) % 100) / 100 * h;
        var r = (i % 3 === 0 ? 2.6 : 1.4) * (w / 1200);
        targetCtx.globalAlpha = 0.25 + ((i * 17) % 55) / 100;
        targetCtx.fillStyle = theme.accent;
        targetCtx.beginPath();
        targetCtx.arc(px, py, Math.max(0.8, r), 0, Math.PI * 2);
        targetCtx.fill();
      }
    } else if (theme.pattern === 'halo' || theme.pattern === 'rays') {
      targetCtx.strokeStyle = theme.accentSoft;
      targetCtx.lineWidth = Math.max(1, 1.4 * (w / 1200));
      targetCtx.globalAlpha = 0.22;
      targetCtx.beginPath();
      targetCtx.arc(w * 0.5, h * 0.34, w * 0.34, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.globalAlpha = 0.12;
      targetCtx.beginPath();
      targetCtx.arc(w * 0.5, h * 0.34, w * 0.42, 0, Math.PI * 2);
      targetCtx.stroke();
    } else if (theme.pattern === 'petals') {
      for (var p = 0; p < 18; p++) {
        var sx = ((p * 223 + 31) % 100) / 100 * w;
        var sy = ((p * 271 + 19) % 100) / 100 * h;
        targetCtx.save();
        targetCtx.translate(sx, sy);
        targetCtx.rotate((p * 0.7) % Math.PI);
        targetCtx.globalAlpha = 0.14;
        targetCtx.fillStyle = theme.accent;
        targetCtx.beginPath();
        targetCtx.ellipse(0, 0, 8 * (w / 1200), 3 * (w / 1200), 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
      }
    }
    targetCtx.restore();

    // Fine double gold border
    var inset = Math.round(36 * (w / 1200));
    targetCtx.save();
    targetCtx.strokeStyle = theme.accentSoft;
    targetCtx.lineWidth = Math.max(1, 2 * (w / 1200));
    roundRectPath(targetCtx, inset, inset, w - inset * 2, h - inset * 2, 24 * (w / 1200));
    targetCtx.stroke();

    var innerInset = inset + Math.round(12 * (w / 1200));
    targetCtx.globalAlpha = 0.45;
    targetCtx.lineWidth = Math.max(0.75, 1 * (w / 1200));
    roundRectPath(targetCtx, innerInset, innerInset, w - innerInset * 2, h - innerInset * 2, 18 * (w / 1200));
    targetCtx.stroke();
    targetCtx.restore();
  }

  function roundRectPath(targetCtx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    targetCtx.beginPath();
    targetCtx.moveTo(x + radius, y);
    targetCtx.lineTo(x + w - radius, y);
    targetCtx.quadraticCurveTo(x + w, y, x + w, y + radius);
    targetCtx.lineTo(x + w, y + h - radius);
    targetCtx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    targetCtx.lineTo(x + radius, y + h);
    targetCtx.quadraticCurveTo(x, y + h, x, y + h - radius);
    targetCtx.lineTo(x, y + radius);
    targetCtx.quadraticCurveTo(x, y, x + radius, y);
    targetCtx.closePath();
  }

  function wrapLines(targetCtx, text, maxWidth) {
    var clean = (text || '').replace(/\r/g, '');
    if (!clean.trim()) return [];
    var paragraphs = clean.split('\n');
    var lines = [];

    for (var p = 0; p < paragraphs.length; p++) {
      var words = paragraphs[p].split(/\s+/);
      var current = '';

      for (var w = 0; w < words.length; w++) {
        var word = words[w];
        if (!word) continue;

        if (targetCtx.measureText(word).width > maxWidth) {
          if (current) {
            lines.push(current);
            current = '';
          }
          var chunk = '';
          for (var ch = 0; ch < word.length; ch++) {
            var nextChunk = chunk + word[ch];
            if (targetCtx.measureText(nextChunk).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = word[ch];
            } else {
              chunk = nextChunk;
            }
          }
          current = chunk;
          continue;
        }

        var testLine = current ? current + ' ' + word : word;
        if (targetCtx.measureText(testLine).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = testLine;
        }
      }
      if (current) lines.push(current);
    }
    return lines;
  }

  function renderMainGreeting() {
    if (!ctx || !canvas) return;
    var w = canvas.width;
    var h = canvas.height;
    var theme = getSelectedTheme();

    drawThemeBackdrop(ctx, w, h, theme);

    // Top brand & occasion label
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = '500 26px "Playfair Display", Georgia, serif';
    ctx.fillText('M E M O R A', w / 2, 114);

    ctx.fillStyle = theme.textMuted;
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText(state.occasion.toUpperCase(), w / 2, 158);
    ctx.restore();

    if (state.photo) {
      // Photo frame
      var frameW = 540;
      var frameH = 540;
      var frameX = (w - frameW) / 2;
      var frameY = 200;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 18;
      roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
      ctx.fillStyle = 'rgba(13, 8, 7, 0.65)';
      ctx.fill();
      ctx.restore();

      ctx.save();
      roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
      ctx.clip();

      var imgRatio = state.photo.width / state.photo.height;
      var frameRatio = frameW / frameH;
      var drawW, drawH, drawX, drawY;
      if (imgRatio > frameRatio) {
        drawH = frameH;
        drawW = frameH * imgRatio;
        drawX = frameX - (drawW - frameW) / 2;
        drawY = frameY;
      } else {
        drawW = frameW;
        drawH = frameW / imgRatio;
        drawX = frameX;
        drawY = frameY - (drawH - frameH) / 2;
      }
      ctx.drawImage(state.photo, drawX, drawY, drawW, drawH);
      ctx.restore();

      // Photo border
      ctx.save();
      roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // Recipient name (auto-wraps and scales cleanly if very long)
    var displayName = state.name.trim() || 'Someone Special';
    var maxTextW = 920;
    var nameFontSize = 68;
    var nameLines = [];
    ctx.save();
    while (nameFontSize >= 42) {
      ctx.font = 'italic 500 ' + nameFontSize + 'px "Playfair Display", Georgia, serif';
      nameLines = wrapLines(ctx, displayName, maxTextW);
      if (nameLines.length <= 2) break;
      nameFontSize -= 6;
    }
    if (nameLines.length > 3) nameLines = nameLines.slice(0, 3);
    ctx.restore();

    var nameLineH = Math.round(nameFontSize * 1.18);
    var displayMsg = state.message.trim() || 'Every photo holds a moment we never want to forget.';
    var maxMsgBottom = h - 108;
    var msgFontSize = 32;
    var msgLines = [];

    var nameY = state.photo ? 824 : 520;
    if (!state.photo) {
      ctx.save();
      ctx.font = '400 32px Inter, sans-serif';
      var previewMsgLines = wrapLines(ctx, displayMsg, maxTextW);
      ctx.restore();
      var estBlockH = nameLines.length * nameLineH + 14 + 34 + 54 + previewMsgLines.length * Math.round(32 * 1.48);
      var availTop = 240;
      var availBottom = h - 120;
      nameY = Math.round(availTop + Math.max(0, (availBottom - availTop - estBlockH) / 2) + nameFontSize * 0.6);
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.textPrimary;
    ctx.font = 'italic 500 ' + nameFontSize + 'px "Playfair Display", Georgia, serif';
    for (var n = 0; n < nameLines.length; n++) {
      ctx.fillText(nameLines[n], w / 2, nameY + n * nameLineH);
    }
    ctx.restore();

    // Occasion subtitle line
    var afterNameY = nameY + nameLines.length * nameLineH + 14;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = '500 26px "Playfair Display", Georgia, serif';
    ctx.fillText(OCCASION_HEADLINES[state.occasion] || 'A moment worth keeping', w / 2, afterNameY);
    ctx.restore();

    // Divider line
    var divY = afterNameY + 34;
    ctx.save();
    ctx.strokeStyle = theme.accentSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 90, divY);
    ctx.lineTo(w / 2 + 90, divY);
    ctx.stroke();
    ctx.restore();

    // Message (wraps cleanly within safe vertical box)
    var msgStartY = divY + 54;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.textMuted;

    while (msgFontSize >= 22) {
      ctx.font = '400 ' + msgFontSize + 'px Inter, sans-serif';
      msgLines = wrapLines(ctx, displayMsg, maxTextW);
      var lineH = Math.round(msgFontSize * 1.48);
      if (msgStartY + msgLines.length * lineH <= maxMsgBottom) break;
      msgFontSize -= 2;
    }

    var finalLineH = Math.round(msgFontSize * 1.48);
    var maxLines = Math.max(1, Math.floor((maxMsgBottom - msgStartY) / finalLineH));
    if (msgLines.length > maxLines) {
      msgLines = msgLines.slice(0, maxLines);
      var last = msgLines[maxLines - 1];
      msgLines[maxLines - 1] = last.replace(/\s+\S*$/, '') + '…';
    }

    for (var m = 0; m < msgLines.length; m++) {
      ctx.fillText(msgLines[m], w / 2, msgStartY + m * finalLineH);
    }
    ctx.restore();

    if (previewMeta) {
      previewMeta.textContent = state.occasion + ' · ' + theme.name;
    }
  }

  function renderThemeGrid() {
    if (!themeGrid) return;
    var themes = THEMES_BY_OCCASION[state.occasion] || THEMES_BY_OCCASION.Birthday;
    themeGrid.innerHTML = '';
    themeGrid.classList.toggle('theme-grid--single', themes.length === 1);

    var hasCurrent = false;
    for (var i = 0; i < themes.length; i++) {
      if (themes[i].id === state.themeId) {
        hasCurrent = true;
        break;
      }
    }
    if (!hasCurrent && themes.length) {
      state.themeId = themes[0].id;
    }

    for (var t = 0; t < themes.length; t++) {
      (function (theme) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var selected = theme.id === state.themeId;
        btn.className = 'theme-option-card' + (selected ? ' is-selected' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', selected ? 'true' : 'false');

        var thumb;
        if (
          state.occasion === 'Birthday' ||
          theme.id === 'lanterns-of-love' ||
          theme.id === 'messages-in-a-bottle' ||
          theme.id === 'pieces-of-us' ||
          theme.id === 'written-in-the-stars' ||
          theme.id === 'sands-of-success' ||
          theme.id === 'paper-planes-of-dreams' ||
          theme.id === 'sealed-with-pride' ||
          theme.id === 'moments-under-glass' ||
          theme.id === 'two-peas-in-a-pod' ||
          theme.id === 'pinky-promise' ||
          theme.id === 'our-little-universe' ||
          theme.id === 'our-secret-language' ||
          theme.id === 'diya-glow'
        ) {
          thumb = document.createElement('div');
          thumb.className = 'theme-thumb-media';

          var bg = document.createElement('img');
          bg.className = 'theme-thumb-bg';
          bg.alt = '';

          if (theme.id === 'butterfly-garden') {
            bg.src = 'images/themes/garden.jpg';
            thumb.appendChild(bg);
            var bf1 = document.createElement('img');
            bf1.className = 'theme-thumb-overlay thumb-bf-1';
            bf1.src = 'images/themes/butterfly-monarch.png';
            bf1.alt = '';
            var bf2 = document.createElement('img');
            bf2.className = 'theme-thumb-overlay thumb-bf-2';
            bf2.src = 'images/themes/butterfly-morpho.png';
            bf2.alt = '';
            thumb.appendChild(bf1);
            thumb.appendChild(bf2);
          } else if (theme.id === 'balloon-wishes' || theme.id === 'balloon-of-wishes') {
            bg.src = 'images/themes/park.jpg';
            thumb.appendChild(bg);
            var bImgs = [
              'images/themes/balloon-1.png',
              'images/themes/balloon-2.png',
              'images/themes/balloon-3.png',
            ];
            for (var bi = 0; bi < bImgs.length; bi++) {
              var bEl = document.createElement('img');
              bEl.className = 'theme-thumb-overlay thumb-bl-' + (bi + 1);
              bEl.src = bImgs[bi];
              bEl.alt = '';
              thumb.appendChild(bEl);
            }
          } else if (theme.id === 'treasure-of-memories') {
            bg.src = 'images/themes/treasure-room.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'gift-of-memories') {
            bg.src = 'images/themes/gift-room.jpg';
            thumb.appendChild(bg);
            var gEl = document.createElement('img');
            gEl.className = 'theme-thumb-overlay thumb-gift-1';
            gEl.src = 'images/themes/gift-closed-clear.png';
            gEl.alt = '';
            thumb.appendChild(gEl);
          } else if (theme.id === 'lanterns-of-love') {
            bg.src = 'images/themes/anniversary-beach.jpg';
            thumb.appendChild(bg);
            for (var li = 1; li <= 3; li++) {
              var lEl = document.createElement('img');
              lEl.className = 'theme-thumb-overlay thumb-lantern-' + li;
              lEl.src = 'images/themes/love-lantern-clear.png';
              lEl.alt = '';
              thumb.appendChild(lEl);
            }
          } else if (theme.id === 'messages-in-a-bottle') {
            bg.src = 'images/themes/bottle-beach.jpg';
            thumb.appendChild(bg);
            for (var bi2 = 1; bi2 <= 3; bi2++) {
              var botEl = document.createElement('img');
              botEl.className = 'theme-thumb-overlay thumb-bottle-' + bi2;
              botEl.src = 'images/themes/love-bottle-clear.png';
              botEl.alt = '';
              thumb.appendChild(botEl);
            }
          } else if (theme.id === 'pieces-of-us') {
            bg.src = 'images/themes/puzzle-table.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'written-in-the-stars') {
            bg.src = 'images/themes/star-night.jpg';
            thumb.appendChild(bg);
            for (var si = 1; si <= 2; si++) {
              var sEl = document.createElement('img');
              sEl.className = 'theme-thumb-overlay thumb-star-' + si;
              sEl.src = 'images/themes/wish-star-clear.png';
              sEl.alt = '';
              thumb.appendChild(sEl);
            }
          } else if (theme.id === 'sands-of-success') {
            bg.src = 'images/themes/library.jpg';
            thumb.appendChild(bg);
            for (var hi = 1; hi <= 3; hi++) {
              var hEl = document.createElement('img');
              hEl.className = 'theme-thumb-overlay thumb-hourglass-' + hi;
              hEl.src = 'images/themes/hourglass-clear.png';
              hEl.alt = '';
              thumb.appendChild(hEl);
            }
          } else if (theme.id === 'paper-planes-of-dreams') {
            bg.src = 'images/themes/campus-sky.jpg';
            thumb.appendChild(bg);
            for (var pi = 1; pi <= 3; pi++) {
              var pEl = document.createElement('img');
              pEl.className = 'theme-thumb-overlay thumb-plane-' + pi;
              pEl.src = 'images/themes/paper-plane-clear.png';
              pEl.alt = '';
              thumb.appendChild(pEl);
            }
          } else if (theme.id === 'sealed-with-pride') {
            bg.src = 'images/themes/grad-desk.jpg';
            thumb.appendChild(bg);
            for (var ei = 1; ei <= 3; ei++) {
              var eEl = document.createElement('img');
              eEl.className = 'theme-thumb-overlay thumb-envelope-' + ei;
              eEl.src = 'images/themes/envelope-sealed-clear.png';
              eEl.alt = '';
              thumb.appendChild(eEl);
            }
          } else if (theme.id === 'moments-under-glass') {
            bg.src = 'images/themes/glass-domes.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'two-peas-in-a-pod') {
            bg.src = 'images/themes/pea-garden.jpg';
            thumb.appendChild(bg);
            var podEl = document.createElement('img');
            podEl.className = 'theme-thumb-overlay thumb-pod-1';
            podEl.src = 'images/themes/pod-open-clear.png';
            podEl.alt = '';
            thumb.appendChild(podEl);
          } else if (theme.id === 'pinky-promise') {
            bg.src = 'images/themes/promise-charms.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'our-little-universe') {
            bg.src = 'images/themes/friend-tree.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'our-secret-language') {
            bg.src = 'images/themes/shake-1.jpg';
            thumb.appendChild(bg);
          } else if (theme.id === 'diya-glow') {
            bg.src = 'images/themes/diya-courtyard.jpg';
            thumb.appendChild(bg);
          }

          var grad = document.createElement('div');
          grad.className = 'theme-thumb-gradient';
          grad.setAttribute('aria-hidden', 'true');
          thumb.appendChild(grad);
        } else {
          thumb = document.createElement('canvas');
          thumb.width = 320;
          thumb.height = 200;
          thumb.className = 'theme-thumb';
          var tCtx = thumb.getContext('2d');
          if (tCtx) {
            drawThemeBackdrop(tCtx, thumb.width, thumb.height, theme);
            tCtx.fillStyle = theme.accent;
            tCtx.textAlign = 'center';
            tCtx.font = 'italic 500 22px "Playfair Display", Georgia, serif';
            tCtx.fillText(theme.name, thumb.width / 2, thumb.height / 2 + 6);
          }
        }

        var info = document.createElement('div');
        info.className = 'theme-option-info';
        var title = document.createElement('span');
        title.className = 'theme-option-name';
        title.textContent = theme.name;
        var sub = document.createElement('span');
        sub.className = 'theme-option-sub';
        sub.textContent = theme.subtitle;

        info.appendChild(title);
        info.appendChild(sub);
        btn.appendChild(thumb);
        btn.appendChild(info);

        btn.addEventListener('click', function () {
          state.themeId = theme.id;
          renderThemeGrid();
          updateWishPhotoVisibility();
          renderMainGreeting();
        });

        themeGrid.appendChild(btn);
      })(themes[t]);
    }
  }

  if (occasionPills) {
    var pills = occasionPills.querySelectorAll('.occasion-pill');
    for (var p = 0; p < pills.length; p++) {
      pills[p].addEventListener('click', function () {
        for (var j = 0; j < pills.length; j++) {
          pills[j].classList.remove('is-selected');
          pills[j].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-selected');
        this.setAttribute('aria-checked', 'true');
        state.occasion = this.getAttribute('data-occasion') || 'Birthday';
        renderThemeGrid();
        renderMainGreeting();
      });
    }
  }

  if (nameInput) {
    nameInput.addEventListener('input', function () {
      state.name = nameInput.value;
      renderMainGreeting();
    });
  }

  function syncFriendNamesToPreview() {
    if (nameInput && state.themeId !== 'two-peas-in-a-pod') return;
    var n1 = friendName1Input ? friendName1Input.value.trim() : '';
    var n2 = friendName2Input ? friendName2Input.value.trim() : '';
    if (n1 && n2) {
      state.name = n1 + ' & ' + n2;
    } else {
      state.name = n1 || n2;
    }
    renderMainGreeting();
  }

  if (friendName1Input) {
    friendName1Input.addEventListener('input', syncFriendNamesToPreview);
  }
  if (friendName2Input) {
    friendName2Input.addEventListener('input', syncFriendNamesToPreview);
  }

  if (messageInput) {
    messageInput.addEventListener('input', function () {
      state.message = messageInput.value;
      renderMainGreeting();
    });
  }

  if (photoInput) {
    photoInput.addEventListener('change', function () {
      var file = photoInput.files && photoInput.files[0];
      if (!file) return;
      if (photoFileName) photoFileName.textContent = file.name;
      if (clearPhotoBtn) clearPhotoBtn.hidden = false;

      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          state.photo = img;
          state.photoDataUrl = compressPhotoForStorage(img);
          renderMainGreeting();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function compressPhotoForStorage(img) {
    try {
      var maxDim = 720;
      var w = img.width;
      var h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h / w) * maxDim);
          w = maxDim;
        } else {
          w = Math.round((w / h) * maxDim);
          h = maxDim;
        }
      }
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      var cCtx = c.getContext('2d');
      cCtx.drawImage(img, 0, 0, w, h);
      return c.toDataURL('image/jpeg', 0.84);
    } catch (e) {
      return '';
    }
  }

  if (clearPhotoBtn) {
    clearPhotoBtn.addEventListener('click', function () {
      state.photo = null;
      state.photoDataUrl = '';
      if (photoInput) photoInput.value = '';
      if (photoFileName) photoFileName.textContent = 'No photo chosen';
      clearPhotoBtn.hidden = true;
      renderMainGreeting();
    });
  }

  var DEFAULT_WISHES_BY_OCCASION = {
    Birthday: [
      'Wishing you a year filled with warmth and quiet joy.',
      'May every new chapter bring moments worth keeping.',
      'Here is to celebrating you today and always.',
    ],
    Anniversary: [
      'Here is to every quiet morning and golden evening we have shared.',
      'May our love keep rising higher with every passing year.',
      'Grateful for today, and excited for every chapter still ahead.',
    ],
    Graduation: [
      'Every late night and quiet effort brought you to this moment.',
      'Stand proud today—you earned every bit of this celebration.',
      'May every road ahead open to bold dreams and bright horizons.',
    ],
    Friendship: [
      'Every laugh we share turns an ordinary day into a favourite memory.',
      'No matter where life takes us, you will always feel like home.',
      'Two peas in a pod — grateful for every moment together.',
    ],
    Festival: [
      'May every corner of your home glow with warmth, peace, and quiet joy.',
      'Wishing you bright moments, cherished laughter, and light that stays.',
      'May this festive season bring new hope and lasting happiness.',
    ],
  };

  if (previewSurpriseBtn) {
    previewSurpriseBtn.addEventListener('click', function () {
      var defWishes =
        state.themeId === 'our-secret-language'
          ? [
              'That unspoken look we share before we both burst out laughing.',
              'Celebrating every win together — big or ridiculously small.',
              'No matter how much time passes, our secret language never fades.',
            ]
          : state.themeId === 'our-little-universe'
          ? [
              'For every inside joke and laugh that turned ordinary days into magic.',
              'For always being the safe place I can turn to without hesitation.',
              'For all the memories we have made — and the universe still ahead of us.',
            ]
          : state.themeId === 'pinky-promise'
            ? [
                'No matter how far life takes us, I will always be right here for you.',
                'Through every high and low, you will always have me in your corner.',
                'Some friendships are meant to last a lifetime — ours is one of them.',
              ]
            : DEFAULT_WISHES_BY_OCCASION[state.occasion] || DEFAULT_WISHES_BY_OCCASION.Birthday;
      var f1 = friendName1Input ? friendName1Input.value.trim() : '';
      var f2 = friendName2Input ? friendName2Input.value.trim() : '';
      var resolvedName =
        state.name.trim() ||
        (f1 && f2 ? f1 + ' & ' + f2 : f1 || f2) ||
        'Someone Special';
      var payload = {
        occasion: state.occasion,
        themeId: state.themeId,
        name: resolvedName,
        friendNames: [f1 || 'Friend 1', f2 || 'Friend 2'],
        mainMessage: state.message.trim() || 'Every photo holds a moment we never want to forget.',
        wishes: [
          (wish1Input && wish1Input.value.trim()) || defWishes[0],
          (wish2Input && wish2Input.value.trim()) || defWishes[1],
          (wish3Input && wish3Input.value.trim()) || defWishes[2],
        ],
        wishPhotos: state.wishPhotos.slice(),
        photoDataUrl: state.photoDataUrl || '',
      };

      function goSurprise() {
        window.location.href = 'surprise.html?theme=' + encodeURIComponent(state.themeId);
      }

      if (window.MemoraStorage && window.MemoraStorage.saveBirthdaySurprise) {
        window.MemoraStorage.saveBirthdaySurprise(payload).then(goSurprise, goSurprise);
      } else {
        try {
          sessionStorage.setItem('memoraBirthdaySurprise', JSON.stringify(payload));
        } catch (e) {}
        goSurprise();
      }
    });
  }

  function getPngFilename() {
    var safeName = (state.name.trim() || 'memory')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return 'memora-' + state.occasion.toLowerCase() + '-' + (safeName || 'card') + '.png';
  }

  function downloadCanvasPng() {
    if (!canvas) return;
    renderMainGreeting();
    var link = document.createElement('a');
    link.download = getPngFilename();
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function showFallbackSavedMessage() {
    downloadCanvasPng();
    if (shareStatus) {
      shareStatus.textContent = 'Image saved. Attach it in WhatsApp to send.';
    }
  }

  if (sendBtn && canvas) {
    sendBtn.addEventListener('click', function () {
      if (shareStatus) shareStatus.textContent = '';
      renderMainGreeting();

      if (!canvas.toBlob || !navigator.share) {
        showFallbackSavedMessage();
        return;
      }

      canvas.toBlob(function (blob) {
        if (!blob) {
          showFallbackSavedMessage();
          return;
        }

        var file;
        try {
          file = new File([blob], getPngFilename(), { type: 'image/png' });
        } catch (err) {
          showFallbackSavedMessage();
          return;
        }

        if (!navigator.canShare || !navigator.canShare({ files: [file] })) {
          showFallbackSavedMessage();
          return;
        }

        var shareText = state.message.trim() || OCCASION_HEADLINES[state.occasion] || 'A Memora surprise for you';
        navigator
          .share({
            files: [file],
            title: 'Memora — ' + state.occasion + ' Surprise',
            text: shareText,
          })
          .catch(function (err) {
            if (err && err.name === 'AbortError') return;
            showFallbackSavedMessage();
          });
      }, 'image/png');
    });
  }

  if (downloadBtn && canvas) {
    downloadBtn.addEventListener('click', function () {
      if (shareStatus) shareStatus.textContent = '';
      downloadCanvasPng();
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      renderThemeGrid();
      renderMainGreeting();
    });
  }

  renderThemeGrid();
  renderMainGreeting();
  updateWishPhotoVisibility();
})();
