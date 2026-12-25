/* Natal da Dayse — interações. Vanilla JS, sem dependências. */
(function () {
  'use strict';

  var C = window.NATAL_CONTENT || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function icon(id, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  }
  function count(arr) { return arr.filter(Boolean).length; }

  /* ---------- Estado (progresso salvo no aparelho dela) ---------- */
  var KEY = 'natal-dayse-v1';
  var state = { gifts: [], ornaments: [], letter: false, sound: false };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') {
      state.gifts = Array.isArray(saved.gifts) ? saved.gifts : [];
      state.ornaments = Array.isArray(saved.ornaments) ? saved.ornaments : [];
      state.letter = !!saved.letter;
      state.sound = !!saved.sound;
    }
  } catch (e) { /* storage bloqueado: segue sem salvar */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* sem problema */ }
  }

  /* ---------- Neve em canvas (um elemento só, pausa fora da aba) ---------- */
  var canvas = $('#snowCanvas');
  var ctx = canvas.getContext('2d');
  var flakes = [];
  var sparks = [];
  var W = 0, H = 0, rafId = null;

  function resizeSnow() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var total = Math.min(120, Math.max(40, Math.floor(W / 9)));
    flakes = [];
    for (var i = 0; i < total; i++) {
      flakes.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 0.8 + Math.random() * 2.1, v: 0.35 + Math.random() * 0.95,
        drift: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55
      });
    }
    if (reduced.matches) drawStatic();
  }
  function drawStatic() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFF6EC';
    flakes.forEach(function (f) { ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); });
    ctx.globalAlpha = 1;
  }
  function burst(x, y, colors) {
    if (reduced.matches) return;
    for (var i = 0; i < 26; i++) {
      var a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3.2;
      sparks.push({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2,
        life: 1, decay: 0.012 + Math.random() * 0.02, r: 1 + Math.random() * 2.4,
        c: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }
  function snowTick() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFF6EC';
    flakes.forEach(function (f) {
      f.y += f.v; f.drift += 0.012; f.x += Math.sin(f.drift) * 0.5;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
      ctx.globalAlpha = f.o;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    });
    sparks = sparks.filter(function (s) { return s.life > 0; });
    sparks.forEach(function (s) {
      s.x += s.vx; s.y += s.vy; s.vy += 0.03; s.life -= s.decay;
      ctx.globalAlpha = Math.max(0, s.life); ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    });
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(snowTick);
  }
  function startSnow() {
    if (reduced.matches || rafId) return;
    rafId = requestAnimationFrame(snowTick);
  }
  function stopSnow() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopSnow(); else startSnow();
  });
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeSnow, 140);
  }, { passive: true });
  resizeSnow(); startSnow();

  /* ---------- Som: caixinha de música (Web Audio, sem arquivos) ---------- */
  var audio = null, musicTimer = null, soundOn = state.sound;
  var MELODY = [659.25, 783.99, 1046.5, 783.99, 880, 783.99, 659.25, 587.33,
                659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25, 587.33];
  var soundBtn = $('#soundBtn'), soundIconUse = $('#soundIconUse');

  function ensureAudio() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = { ctx: new AC() };
      audio.master = audio.ctx.createGain();
      audio.master.gain.value = 0.13;
      audio.master.connect(audio.ctx.destination);
    }
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    return audio;
  }
  function playNote(freq, when, dur) {
    if (!audio) return;
    var t = when || audio.ctx.currentTime;
    var osc = audio.ctx.createOscillator(), g = audio.ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    var tri = audio.ctx.createOscillator(), tg = audio.ctx.createGain();
    tri.type = 'triangle'; tri.frequency.value = freq * 2;
    tg.gain.value = 0.18;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.7));
    osc.connect(g); tri.connect(tg); tg.connect(g); g.connect(audio.master);
    osc.start(t); tri.start(t); osc.stop(t + (dur || 0.7) + 0.05); tri.stop(t + (dur || 0.7) + 0.05);
  }
  function scheduleMelody() {
    if (!soundOn || !audio) return;
    var t = audio.ctx.currentTime + 0.06;
    MELODY.forEach(function (f, i) { playNote(f, t + i * 0.42, 0.8); });
    musicTimer = setTimeout(scheduleMelody, MELODY.length * 420 + 900);
  }
  function setSound(on) {
    soundOn = on; state.sound = on; save();
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Desligar som da caixinha de música' : 'Ligar som da caixinha de música');
    soundIconUse.setAttribute('href', on ? '#ic-sound-on' : '#ic-sound-off');
    if (on) {
      if (ensureAudio()) scheduleMelody();
    } else if (musicTimer) {
      clearTimeout(musicTimer); musicTimer = null;
      if (audio) audio.master.gain.setTargetAtTime(0.0001, audio.ctx.currentTime, 0.08);
      setTimeout(function () { if (audio && !soundOn) audio.master.gain.value = 0.13; }, 450);
    }
  }
  soundBtn.addEventListener('click', function () { setSound(!soundOn); });
  function chime(kind) {
    if (!soundOn || !ensureAudio()) return;
    var t = audio.ctx.currentTime;
    if (kind === 'star') { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { playNote(f, t + i * 0.11, 1.1); }); }
    else if (kind === 'gift') { playNote(880, t, 0.5); playNote(1174.66, t + 0.09, 0.6); }
    else { playNote(1046.5, t, 0.5); }
  }

  /* ---------- Dialog compartilhado ---------- */
  var dlg = $('#msgDialog');
  function showDialog(item, refText) {
    $('#dlgIconUse').setAttribute('href', '#' + item.icon);
    $('#dlgRef').textContent = refText || '';
    $('#dlgRef').hidden = !refText;
    $('#dlgTitle').textContent = item.titulo;
    $('#dlgText').textContent = item.texto;
    if (!dlg.open) dlg.showModal();
  }
  $('#dlgClose').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Carta ---------- */
  var letterBody = $('#letterBody');
  var html = '<p class="greeting">' + C.carta.saudacao + '</p>';
  C.carta.paragrafos.forEach(function (p) { html += '<p>' + p + '</p>'; });
  html += '<p class="closing">' + C.carta.despedida + '</p><p class="signature">' + C.carta.assinatura + '</p>';
  letterBody.innerHTML = html;

  var envelope = $('#envelope'), envelopeBtn = $('#envelopeBtn'), letterWrap = $('#letterWrap');
  function openLetter() {
    envelope.classList.add('is-open');
    letterWrap.hidden = false;
    envelopeBtn.setAttribute('aria-expanded', 'true');
    envelopeBtn.setAttribute('aria-label', 'Fechar a carta');
    state.letter = true; save();
    chime('soft');
    setTimeout(function () {
      letterWrap.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      $('#letterCloseBtn').focus({ preventScroll: true });
    }, reduced.matches ? 0 : 520);
  }
  function closeLetter() {
    envelope.classList.remove('is-open');
    letterWrap.hidden = true;
    envelopeBtn.setAttribute('aria-expanded', 'false');
    envelopeBtn.setAttribute('aria-label', 'Abrir o envelope e ler a carta');
    envelopeBtn.focus();
  }
  envelopeBtn.addEventListener('click', function () {
    if (letterWrap.hidden) openLetter(); else closeLetter();
  });
  $('#letterCloseBtn').addEventListener('click', closeLetter);

  /* ---------- Presentes ---------- */
  var giftGrid = $('#giftGrid');
  var giftBtns = (C.presentes || []).map(function (item, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gift-btn c' + ((i % 6) + 1);
    b.setAttribute('aria-label', 'Presente ' + (i + 1) + ': ' + item.titulo);
    b.innerHTML =
      '<span class="gift-box" aria-hidden="true"><span class="gift-lid"></span><span class="gift-body"></span></span>' +
      '<span class="gift-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<svg class="ic gift-check" aria-hidden="true"><use href="#ic-sparkle"></use></svg>';
    b.addEventListener('click', function () {
      var wasOpen = state.gifts[i];
      if (!wasOpen) {
        state.gifts[i] = true; b.classList.add('opened'); save(); updateGiftProgress();
        var r = b.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height * 0.3, ['#F4D892', '#F3C3CC', '#FFF6EC']);
        chime('gift');
      }
      b.setAttribute('aria-label', 'Presente ' + (i + 1) + ', ' + item.titulo + ' (aberto)');
      showDialog(item, 'Presente ' + (i + 1) + ' de 12' + (item.ref ? ' · ' + item.ref : ''));
    });
    giftGrid.appendChild(b);
    return b;
  });
  function updateGiftProgress() {
    var n = count(state.gifts);
    $('#giftProgress').textContent =
      n === 12 ? 'Todos os 12 presentes abertos. O ano inteiro, embalado.' :
      n + ' de 12 presentes abertos';
  }

  /* ---------- Árvore / enfeites ---------- */
  var ornBox = $('#ornamentsBox');
  var treeStar = $('#treeStar');
  var ornBtns = (C.enfeites || []).map(function (item, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ornament';
    b.style.left = item.x + '%'; b.style.top = item.y + '%';
    b.style.setProperty('--i', i);
    b.innerHTML = icon(item.icon) + '<span class="orn-check" aria-hidden="true">✓</span>';
    b.setAttribute('aria-label', 'Enfeite: ' + item.titulo);
    b.addEventListener('click', function () {
      var wasLit = state.ornaments[i];
      if (!wasLit) {
        state.ornaments[i] = true; b.classList.add('lit'); save(); updateOrnProgress();
        var r = b.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, ['#F4D892', '#FFF6EC', '#F3C3CC']);
        chime('soft');
        if (count(state.ornaments) === (C.enfeites || []).length) {
          treeStar.classList.add('lit');
          var stage = $('#treeStage').getBoundingClientRect();
          burst(stage.left + stage.width / 2, stage.top + stage.height * 0.06, ['#F4D892', '#FFF6EC']);
          chime('star');
        }
      }
      b.setAttribute('aria-label', 'Enfeite: ' + item.titulo + ' (aceso)');
      showDialog(item, 'Enfeite aceso · ' + count(state.ornaments) + ' de ' + (C.enfeites || []).length);
    });
    ornBox.appendChild(b);
    return b;
  });
  function updateOrnProgress() {
    var total = (C.enfeites || []).length, n = count(state.ornaments);
    $('#ornProgress').textContent =
      n === total ? 'Árvore completa — a estrela acendeu para você.' :
      n + ' de ' + total + ' enfeites acesos';
  }

  /* ---------- Final ---------- */
  $('#finalTitle').textContent = C.finalTitulo || 'Feliz Natal!';
  $('#finalText').textContent = C.finalTexto || '';
  $('#finalSign').textContent = C.finalAssinatura || C.autor || '';

  /* ---------- Aplicar estado salvo ---------- */
  giftBtns.forEach(function (b, i) {
    if (state.gifts[i]) { b.classList.add('opened'); b.setAttribute('aria-label', 'Presente ' + (i + 1) + ', ' + C.presentes[i].titulo + ' (aberto)'); }
  });
  ornBtns.forEach(function (b, i) {
    if (state.ornaments[i]) { b.classList.add('lit'); b.setAttribute('aria-label', 'Enfeite: ' + C.enfeites[i].titulo + ' (aceso)'); }
  });
  if ((C.enfeites || []).length && count(state.ornaments) === C.enfeites.length) treeStar.classList.add('lit');
  updateGiftProgress(); updateOrnProgress();
  if (state.sound) { soundBtn.setAttribute('aria-pressed', 'true'); soundIconUse.setAttribute('href', '#ic-sound-on'); }

  /* ---------- Portão ---------- */
  var gate = $('#gate'), openBtn = $('#openBtn');
  if (count(state.gifts) || count(state.ornaments) || state.letter) {
    $('#openBtnLabel').textContent = 'Continuar minha surpresa';
  }
  openBtn.addEventListener('click', function () {
    gate.classList.add('is-hidden');
    document.body.classList.remove('locked');
    soundBtn.hidden = false;
    document.getElementById('cartaTitle').focus({ preventScroll: true });
    setTimeout(function () { gate.setAttribute('aria-hidden', 'true'); openBtn.tabIndex = -1; }, 750);
    burst(window.innerWidth / 2, window.innerHeight * 0.35, ['#F4D892', '#F3C3CC', '#FFF6EC']);
    chime('soft');
    if (soundOn) setSound(true);
  });
  $('#againBtn').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  /* ---------- Reveal suave, uma única vez ---------- */
  if ('IntersectionObserver' in window && !reduced.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    $$('.section h2, .section-note, .progress, .gift-btn, .tree-stage, .final-text, .letter-wrap').forEach(function (el) {
      el.classList.add('reveal'); io.observe(el);
    });
  }

  /* ---------- Cartão para baixar (canvas, sem fotos) ---------- */
  function wrapLines(c, text, maxW) {
    var words = text.split(' '), lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (c.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  $('#cardBtn').addEventListener('click', function () {
    var cv = document.createElement('canvas');
    cv.width = 1080; cv.height = 1350;
    var c = cv.getContext('2d');
    var grad = c.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, '#22423C'); grad.addColorStop(0.55, '#15262A'); grad.addColorStop(1, '#122A22');
    c.fillStyle = grad; c.fillRect(0, 0, 1080, 1350);
    /* estrelas determinísticas */
    c.fillStyle = '#F4D892';
    for (var i = 0; i < 90; i++) {
      var sx = (i * 173.3) % 1080, sy = (i * 97.7) % 620, r = 1.5 + (i % 3);
      c.globalAlpha = 0.25 + ((i * 7) % 10) / 14;
      c.beginPath(); c.arc(sx, sy, r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;
    /* árvore */
    c.fillStyle = '#8A5E16'; c.fillRect(512, 1010, 56, 120);
    c.fillStyle = '#1E4034';
    [[540, 560, 300], [540, 760, 380], [540, 960, 470]].forEach(function (t) {
      c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(t[0] + t[2] / 2, t[1] + 260); c.lineTo(t[0] - t[2] / 2, t[1] + 260); c.closePath(); c.fill();
    });
    c.fillStyle = '#D6A243';
    c.beginPath();
    for (var k = 0; k < 10; k++) {
      var ang = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? 22 : 52;
      var px = 540 + Math.cos(ang) * rad, py = 545 + Math.sin(ang) * rad;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fill();
    /* neve no chão */
    c.fillStyle = '#FFF6EC';
    c.beginPath(); c.ellipse(540, 1300, 620, 110, 0, 0, 6.283); c.fill();
    /* textos */
    c.textAlign = 'center';
    c.fillStyle = '#FFF4E4';
    c.font = '600 96px "Cormorant Garamond", Georgia, serif';
    c.fillText('Feliz Natal,', 540, 210);
    try { c.font = '400 150px "Great Vibes", cursive'; } catch (e) { /* segue com fallback */ }
    c.fillStyle = '#F3C3CC';
    c.fillText(C.nome || 'Dayse', 540, 345);
    c.font = '500 36px Manrope, sans-serif';
    c.fillStyle = '#FBEAEC';
    var lines = wrapLines(c, C.finalTexto || '', 820);
    lines.slice(0, 5).forEach(function (ln, idx) { c.fillText(ln, 540, 440 + idx * 52); });
    c.font = 'italic 40px "Cormorant Garamond", Georgia, serif';
    c.fillStyle = '#F4D892';
    c.fillText('com amor,', 540, 760);
    c.font = '400 96px "Great Vibes", cursive';
    c.fillStyle = '#F3C3CC';
    c.fillText(C.finalAssinatura || C.autor || '', 540, 855);
    function done() {
      cv.toBlob(function (blob) {
        if (!blob) return;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'feliz-natal-dayse.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }, 'image/png');
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(done); else done();
  });
})();
