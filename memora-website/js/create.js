(function () {
  var THEMES_BY_OCCASION = {
    Birthday: [
      {
        id: 'golden-glow',
        name: 'Golden Glow',
        subtitle: 'Warm amber light & gold foil',
        bgTop: '#2c190c',
        bgMid: '#190e08',
        bgBottom: '#0b0604',
        glow: 'rgba(245, 185, 92, 0.36)',
        accent: '#f2c57c',
        accentSoft: 'rgba(242, 197, 124, 0.42)',
        textPrimary: '#f9ecda',
        textMuted: 'rgba(249, 236, 218, 0.82)',
        pattern: 'embers',
      },
      {
        id: 'midnight-stars',
        name: 'Midnight Stars',
        subtitle: 'Deep indigo night & silver-gold',
        bgTop: '#161b33',
        bgMid: '#0d1021',
        bgBottom: '#060812',
        glow: 'rgba(196, 178, 128, 0.28)',
        accent: '#e8d094',
        accentSoft: 'rgba(232, 208, 148, 0.38)',
        textPrimary: '#f3f1fa',
        textMuted: 'rgba(243, 241, 250, 0.82)',
        pattern: 'stars',
      },
      {
        id: 'royal-purple',
        name: 'Royal Purple',
        subtitle: 'Velvet plum & burnished gold',
        bgTop: '#2d1538',
        bgMid: '#1a0c22',
        bgBottom: '#0d0612',
        glow: 'rgba(220, 150, 215, 0.26)',
        accent: '#f0c678',
        accentSoft: 'rgba(240, 198, 120, 0.42)',
        textPrimary: '#f9effa',
        textMuted: 'rgba(249, 239, 250, 0.82)',
        pattern: 'halo',
      },
      {
        id: 'blush-floral',
        name: 'Blush Floral',
        subtitle: 'Rose dusk & champagne silk',
        bgTop: '#361a22',
        bgMid: '#210f15',
        bgBottom: '#10070a',
        glow: 'rgba(238, 165, 178, 0.28)',
        accent: '#f3cfb0',
        accentSoft: 'rgba(243, 207, 176, 0.42)',
        textPrimary: '#fdf2f4',
        textMuted: 'rgba(253, 242, 244, 0.82)',
        pattern: 'petals',
      },
    ],
    Anniversary: [
      {
        id: 'champagne-candlelight',
        name: 'Champagne Candlelight',
        subtitle: 'Soft ivory flame & warm gold',
        bgTop: '#332012',
        bgMid: '#1c110a',
        bgBottom: '#0c0704',
        glow: 'rgba(255, 204, 128, 0.34)',
        accent: '#f4cf8e',
        accentSoft: 'rgba(244, 207, 142, 0.42)',
        textPrimary: '#fbf1e2',
        textMuted: 'rgba(251, 241, 226, 0.84)',
        pattern: 'embers',
      },
      {
        id: 'crimson-velvet',
        name: 'Crimson Velvet',
        subtitle: 'Deep wine & gilded filigree',
        bgTop: '#3b1118',
        bgMid: '#22090e',
        bgBottom: '#0f0406',
        glow: 'rgba(218, 108, 118, 0.28)',
        accent: '#ecc584',
        accentSoft: 'rgba(236, 197, 132, 0.4)',
        textPrimary: '#fcf0f1',
        textMuted: 'rgba(252, 240, 241, 0.82)',
        pattern: 'halo',
      },
      {
        id: 'starlit-terrace',
        name: 'Starlit Terrace',
        subtitle: 'Evening slate & warm starlight',
        bgTop: '#18222e',
        bgMid: '#0e141c',
        bgBottom: '#070a0f',
        glow: 'rgba(225, 190, 125, 0.26)',
        accent: '#ebd09a',
        accentSoft: 'rgba(235, 208, 154, 0.38)',
        textPrimary: '#f4f5f7',
        textMuted: 'rgba(244, 245, 247, 0.82)',
        pattern: 'stars',
      },
      {
        id: 'ivory-pearl',
        name: 'Ivory Pearl',
        subtitle: 'Warm espresso & champagne mist',
        bgTop: '#31261e',
        bgMid: '#1d1611',
        bgBottom: '#0d0907',
        glow: 'rgba(242, 224, 192, 0.28)',
        accent: '#f3dec0',
        accentSoft: 'rgba(243, 222, 192, 0.42)',
        textPrimary: '#fcf7ef',
        textMuted: 'rgba(252, 247, 239, 0.82)',
        pattern: 'petals',
      },
    ],
    Graduation: [
      {
        id: 'obsidian-crest',
        name: 'Obsidian Crest',
        subtitle: 'Classic charcoal & honours gold',
        bgTop: '#24211c',
        bgMid: '#14120f',
        bgBottom: '#080706',
        glow: 'rgba(232, 186, 102, 0.3)',
        accent: '#f0c472',
        accentSoft: 'rgba(240, 196, 114, 0.44)',
        textPrimary: '#faf4e8',
        textMuted: 'rgba(250, 244, 232, 0.82)',
        pattern: 'rays',
      },
      {
        id: 'emerald-laurel',
        name: 'Emerald Laurel',
        subtitle: 'Forest velvet & antique brass',
        bgTop: '#132920',
        bgMid: '#0b1913',
        bgBottom: '#050b08',
        glow: 'rgba(218, 188, 115, 0.26)',
        accent: '#e6c67e',
        accentSoft: 'rgba(230, 198, 126, 0.4)',
        textPrimary: '#f2f7f4',
        textMuted: 'rgba(242, 247, 244, 0.82)',
        pattern: 'halo',
      },
      {
        id: 'navy-honour',
        name: 'Navy Honour',
        subtitle: 'Regal midnight & gold leaf',
        bgTop: '#142038',
        bgMid: '#0b1221',
        bgBottom: '#050810',
        glow: 'rgba(235, 195, 118, 0.28)',
        accent: '#f2cc82',
        accentSoft: 'rgba(242, 204, 130, 0.42)',
        textPrimary: '#f3f5fa',
        textMuted: 'rgba(243, 245, 250, 0.82)',
        pattern: 'stars',
      },
      {
        id: 'amber-parchment',
        name: 'Amber Parchment',
        subtitle: 'Burnished bronze & timeless ink',
        bgTop: '#332212',
        bgMid: '#1d130a',
        bgBottom: '#0c0804',
        glow: 'rgba(242, 184, 96, 0.3)',
        accent: '#f2c478',
        accentSoft: 'rgba(242, 196, 120, 0.42)',
        textPrimary: '#faf1e2',
        textMuted: 'rgba(250, 241, 226, 0.82)',
        pattern: 'embers',
      },
    ],
    Friendship: [
      {
        id: 'twilight-spark',
        name: 'Twilight Spark',
        subtitle: 'Dusk bronze & warm string lights',
        bgTop: '#332018',
        bgMid: '#1c110d',
        bgBottom: '#0c0705',
        glow: 'rgba(248, 188, 108, 0.34)',
        accent: '#f5cb86',
        accentSoft: 'rgba(245, 203, 134, 0.42)',
        textPrimary: '#fbf2ea',
        textMuted: 'rgba(251, 242, 234, 0.82)',
        pattern: 'embers',
      },
      {
        id: 'sunlit-sepia',
        name: 'Sunlit Sepia',
        subtitle: 'Vintage warmth & soft cream',
        bgTop: '#3a291a',
        bgMid: '#21170e',
        bgBottom: '#0f0a06',
        glow: 'rgba(240, 198, 132, 0.3)',
        accent: '#f0cf95',
        accentSoft: 'rgba(240, 207, 149, 0.4)',
        textPrimary: '#faf1e4',
        textMuted: 'rgba(250, 241, 228, 0.82)',
        pattern: 'rays',
      },
      {
        id: 'sage-evening',
        name: 'Sage Evening',
        subtitle: 'Calm moss & champagne glow',
        bgTop: '#1d2922',
        bgMid: '#111814',
        bgBottom: '#080b09',
        glow: 'rgba(232, 198, 136, 0.26)',
        accent: '#ebd09a',
        accentSoft: 'rgba(235, 208, 154, 0.38)',
        textPrimary: '#f3f7f4',
        textMuted: 'rgba(243, 247, 244, 0.82)',
        pattern: 'petals',
      },
      {
        id: 'fireside-bronze',
        name: 'Fireside Bronze',
        subtitle: 'Cozy umber & glowing embers',
        bgTop: '#361f16',
        bgMid: '#1e110c',
        bgBottom: '#0d0705',
        glow: 'rgba(245, 174, 102, 0.32)',
        accent: '#f4c686',
        accentSoft: 'rgba(244, 198, 134, 0.42)',
        textPrimary: '#fbf1ea',
        textMuted: 'rgba(251, 241, 234, 0.82)',
        pattern: 'halo',
      },
    ],
    Festival: [
      {
        id: 'diya-ember',
        name: 'Diya Ember',
        subtitle: 'Rich saffron flame & dark bronze',
        bgTop: '#3d1f0b',
        bgMid: '#211005',
        bgBottom: '#0d0602',
        glow: 'rgba(255, 178, 72, 0.38)',
        accent: '#f7c56e',
        accentSoft: 'rgba(247, 197, 110, 0.46)',
        textPrimary: '#fdf1df',
        textMuted: 'rgba(253, 241, 223, 0.84)',
        pattern: 'embers',
      },
      {
        id: 'lantern-night',
        name: 'Lantern Night',
        subtitle: 'Deep twilight & floating lanterns',
        bgTop: '#24182e',
        bgMid: '#140d1a',
        bgBottom: '#08050b',
        glow: 'rgba(248, 182, 92, 0.34)',
        accent: '#f5cb7c',
        accentSoft: 'rgba(245, 203, 124, 0.44)',
        textPrimary: '#faf2fc',
        textMuted: 'rgba(250, 242, 252, 0.82)',
        pattern: 'stars',
      },
      {
        id: 'crimson-silk',
        name: 'Crimson Silk',
        subtitle: 'Festive vermilion & gold weave',
        bgTop: '#3d1313',
        bgMid: '#220909',
        bgBottom: '#0e0404',
        glow: 'rgba(242, 178, 92, 0.32)',
        accent: '#f4ca7e',
        accentSoft: 'rgba(244, 202, 126, 0.44)',
        textPrimary: '#fcf0ee',
        textMuted: 'rgba(252, 240, 238, 0.82)',
        pattern: 'halo',
      },
      {
        id: 'saffron-dusk',
        name: 'Saffron Dusk',
        subtitle: 'Marigold warmth & twilight sky',
        bgTop: '#382210',
        bgMid: '#1f1208',
        bgBottom: '#0c0703',
        glow: 'rgba(250, 196, 86, 0.36)',
        accent: '#f6cd78',
        accentSoft: 'rgba(246, 205, 120, 0.44)',
        textPrimary: '#fdf4e4',
        textMuted: 'rgba(253, 244, 228, 0.84)',
        pattern: 'rays',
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
  var sendBtn = document.getElementById('send-surprise-btn');
  var downloadBtn = document.getElementById('download-png-btn');
  var shareStatus = document.getElementById('share-status');

  function getSelectedTheme() {
    var list = THEMES_BY_OCCASION[state.occasion] || THEMES_BY_OCCASION.Birthday;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.themeId) return list[i];
    }
    return list[0];
  }

  function drawThemeBackdrop(targetCtx, w, h, theme) {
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

    if (state.photo) {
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
    } else {
      var phGrad = ctx.createLinearGradient(frameX, frameY, frameX, frameY + frameH);
      phGrad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      phGrad.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
      ctx.fillStyle = phGrad;
      ctx.fillRect(frameX, frameY, frameW, frameH);

      ctx.strokeStyle = theme.accentSoft;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w / 2, frameY + frameH / 2 - 20, 48, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = theme.textMuted;
      ctx.textAlign = 'center';
      ctx.font = '400 24px Inter, sans-serif';
      ctx.fillText('Your uploaded photo appears here', w / 2, frameY + frameH / 2 + 64);
    }
    ctx.restore();

    // Photo border
    ctx.save();
    roundRectPath(ctx, frameX, frameY, frameW, frameH, 28);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Recipient name (auto-wraps and scales cleanly if very long)
    var displayName = state.name.trim() || 'Someone Special';
    var maxTextW = 920;
    var nameFontSize = 68;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.textPrimary;

    var nameLines = [];
    while (nameFontSize >= 42) {
      ctx.font = 'italic 500 ' + nameFontSize + 'px "Playfair Display", Georgia, serif';
      nameLines = wrapLines(ctx, displayName, maxTextW);
      if (nameLines.length <= 2) break;
      nameFontSize -= 6;
    }
    if (nameLines.length > 3) nameLines = nameLines.slice(0, 3);

    var nameY = 824;
    var nameLineH = Math.round(nameFontSize * 1.18);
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
    var displayMsg = state.message.trim() || 'Every photo holds a moment we never want to forget.';
    var msgStartY = divY + 54;
    var maxMsgBottom = h - 108;
    var msgFontSize = 32;
    var msgLines = [];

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

        var thumb = document.createElement('canvas');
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
          renderMainGreeting();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (clearPhotoBtn) {
    clearPhotoBtn.addEventListener('click', function () {
      state.photo = null;
      if (photoInput) photoInput.value = '';
      if (photoFileName) photoFileName.textContent = 'No photo chosen';
      clearPhotoBtn.hidden = true;
      renderMainGreeting();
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
})();
