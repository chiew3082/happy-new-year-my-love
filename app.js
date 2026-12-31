(() => {
  'use strict';

  /* =========================================================
     CONSTANTS & PERSONALIZED DATA (เค้า / เธอ — 14/10/2567)
  ========================================================= */
  const SECRET_PIN = '1410';
  const ANNIVERSARY_START = new Date('2024-10-14T00:00:00+07:00');

  const WRONG_PIN_MESSAGES = [
    'อ้าวว ลืมวันครบรอบเราเหรอ งอนนะ 🥺',
    'ยังไม่ใช่ค้าบ นึกถึงเดือนตุลาคมสิ 🍂',
    'ใบ้ให้เลย... ขึ้นต้นด้วย 14 น้าคนเก่ง 💗',
    '14 เดือน 10 → 1410 นะเธอออ 😉',
  ];

  const CHAT_MESSAGES = [
    'เธอค้าบบบ 🥺',
    'อยู่ป่าววว',
    'แป๊บเดียวจะขึ้นปีใหม่ 2570 แล้วเนอะ 🎆',
    'ขอบคุณนะที่อยู่ด้วยกันมาอีกปีนึงแล้ว',
    'บางทีเค้าก็ทำให้เธอโกรธบ้าง งอนบ้าง เค้าขอโทษนะ 🤍',
    'แต่เค้ารักเธอที่สุดเลยนะรู้ป่าว',
    'เค้าแอบทำไรไว้ให้ดูด้วยแหละ พร้อมดูยังงง 🎁',
  ];

  const JAR_NOTES = [
    {
      tag: 'ใบที่ 1 • ขอบคุณนะ',
      text: 'ขอบคุณนะที่อยู่ด้วยกันมาอีกปี วันไหนที่เค้าเหนื่อย แค่ได้คุยกับเธอก็ดีขึ้นเยอะเลย',
    },
    {
      tag: 'ใบที่ 2 • ขอโทษนะเธอ',
      text: 'ขอโทษนะที่บางทีเค้าทำตัวไม่น่ารัก ทำให้เธอต้องโกรธต้องงอนบ่อย ๆ เค้าไม่ได้ตั้งใจจริง ๆ นะ 🥺',
    },
    {
      tag: 'ใบที่ 3 • ไม่ปล่อยมือนะ',
      text: 'ขอบคุณที่ยังจับมือกันไว้ไม่ปล่อยไปไหน แม้ตอนที่เราทะเลาะหรือไม่เข้าใจกัน',
    },
    {
      tag: 'ใบที่ 4 • ความสุขของเค้า',
      text: 'ขอบคุณทุกมื้ออร่อย ทุกที่ที่ไปด้วยกัน แล้วก็ทุกเสียงหัวเราะในปีนี้นะ',
    },
    {
      tag: 'ใบที่ 5 • พูดไม่เก่งแต่รักนะ',
      text: 'ถึงเค้าจะพูดหวานไม่ค่อยเก่ง แต่เค้ารักเธอมากจริง ๆ นะเธอรู้ป่าว',
    },
    {
      tag: 'ใบที่ 6 • สัญญาปีหน้า',
      text: 'ปีหน้าเค้าจะตั้งใจฟังเธอให้มากขึ้น ดื้อให้น้อยลง แล้วก็กอดเธอให้บ่อยกว่าเดิมนะ 🤍',
    },
    {
      tag: 'ใบที่ 7 • รักที่สุดเลย',
      text: 'ไม่ว่าจะปีนี้หรือปีไหน ๆ เธอก็ยังเป็นคนที่เค้ารักที่สุดเสมอเลยนะ ❤️',
    },
  ];

  // couple-1.jpg moved to LAST (10 / 10) as requested!
  const COUPLE_PHOTOS = [
    {
      src: './images/couple-2.jpg',
      caption: 'ชอบเวลาเห็นเธอยิ้มแบบนี้ 🤍',
      note: 'อยู่กับเธอแล้วโคตรสบายใจเลยนะ แค่เห็นเธอยิ้มวันไหนเหนื่อย ๆ ก็หายหมดเลย',
    },
    {
      src: './images/couple-3.jpg',
      caption: 'น่ารักตลอดเลยคนนี้ ✨',
      note: 'มองกี่ทีก็น่ารักอยู่ดี เธอเป็นคนที่ทำให้วันธรรมดาของเค้าน่าอยู่ขึ้นเยอะเลยนะ',
    },
    {
      src: './images/couple-4.jpg',
      caption: 'วันดี ๆ ที่มีเธออยู่ด้วย 💗',
      note: 'ต่อให้ไม่ได้ไปไหนไกล แค่ได้อยู่ด้วยกันแบบนี้เค้าก็โคตรแฮปปี้แล้ว',
    },
    {
      src: './images/couple-5.jpg',
      caption: 'เก็บไว้ดูตอนคิดถึง 🎞️',
      note: 'ขอบคุณนะที่คอยถ่ายรูปเก็บความทรงจำด้วยกันไว้เยอะ ๆ ปีหน้ามาถ่ายด้วยกันอีกนะ',
    },
    {
      src: './images/couple-6.jpg',
      caption: 'ขอโทษที่บางทีเค้าดื้อนะ 🥺',
      note: 'รู้ตัวแหละว่าบางทีเค้าก็ทำให้เธอหงุดหงิดหรือแอบงอน เค้าขอโทษนะ จะพยายามทำให้ดีกว่าเดิม',
    },
    {
      src: './images/couple-7.jpg',
      caption: 'อยากไปเที่ยวกับเธออีกเยอะ ๆ 🚗',
      note: 'ปีหน้ามีร้านอร่อยกับที่เที่ยวอีกเพียบเลยนะ เดี๋ยวเค้าพาเธอไปให้หมดเลย',
    },
    {
      src: './images/couple-8.jpg',
      caption: 'คนโปรดของเค้าเอง 🌷',
      note: 'บางทีเค้าก็แอบนั่งดูรูปเธอแล้วยิ้มคนเดียวนะ โชคดีมากเลยที่มีเธอเป็นแฟน',
    },
    {
      src: './images/couple-9.jpg',
      caption: 'จับมือกันไว้แบบนี้นะ 🫶',
      note: 'ไม่ว่าปีหน้าจะเจอเรื่องอะไร เหนื่อยเมื่อไหร่หันมาก็เจอเค้าอยู่ตรงนี้เสมอนะ',
    },
    {
      src: './images/couple-10.jpg',
      caption: 'อยู่ด้วยกันมาอีกปีแล้วนะ 🎆',
      note: 'ดีใจมาก ๆ ที่ปลายปีนี้ยังมีเธออยู่ข้าง ๆ ข้ามปี 2570 ไปด้วยกันนะเธอ',
    },
    {
      src: './images/couple-1.jpg',
      caption: 'รูปสุดท้ายที่เค้าชอบที่สุดเลย ❤️',
      note: 'ขอบคุณที่ผ่านกันมาอีกปีนะเธอ เค้ารักเธอที่สุดในโลกเลย อยู่ด้วยกันไปนาน ๆ นะค้าบ',
    },
  ];

  const NO_BTN_PLEAS = [
    'กดไม่โดนหรอกกก 😜',
    'ไม่ให้กดอันนี้น้าา อยู่ด้วยกันเถอะ 🥺',
    'อย่าใจร้ายกับเค้าเลยนะเธอ 💗',
    'ปุ่มนี้หนีเก่งนะ กดอีกปุ่มง่ายกว่าเยอะ!',
    'เค้าขอร้องงง อยู่ด้วยกันอีกปีนะ 🤍',
  ];

  const LANTERN_WISHES = [
    '✨ ขอให้ปี 2570 ใจดีกับเค้ากับเธอนะ',
    '🏮 ขอให้เธอมีแต่รอยยิ้มในทุก ๆ วันเลย',
    '💛 ขอให้เราอยู่ด้วยกันแบบนี้ไปนาน ๆ นะ',
    '🤍 ขอให้เธอไม่เหนื่อย ไม่เครียด แข็งแรงทั้งปีเลย',
    '🎆 เค้ารักเธอที่สุดเหมือนเดิมทุกปีเลยนะ',
    '🌸 ปีหน้าไปเที่ยวไปกินของอร่อยด้วยกันอีกเยอะ ๆ นะ',
  ];

  /* =========================================================
     MUSIC ENGINE: BEST YEAR (FELLOW FELLOW) CHORUS + MP3 FALLBACK
     - On live website: plays YouTube hQncO7nVgyU starting at 0:58 (ท่อนฮุค)
     - Offline / preview viewer: plays lush built-in chorus MP3 seamlessly
  ========================================================= */
  const YT_VIDEO_ID = 'hQncO7nVgyU';
  const YT_CHORUS_START = 58; // วินาทีเริ่มท่อนฮุคของ Best Year (Stripped Down Version)

  const SoundEngine = (() => {
    let ctx = null;
    let isPlaying = false;
    let userPaused = false;
    let usingYouTube = false;
    let ytReady = false;
    let ytPlayer = null;
    let ytVerifyTimer = null;

    const bgmEl = document.getElementById('fallback-bgm');
    const musicBtn = document.getElementById('music-toggle');
    const musicLabel = document.getElementById('music-label');

    if (bgmEl) {
      bgmEl.volume = 0.85;
    }

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration = 0.35, volume = 0.08, type = 'sine') {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    }

    function updateMusicUI() {
      if (!musicBtn || !musicLabel) return;
      musicBtn.classList.toggle('is-playing', isPlaying);
      if (isPlaying) {
        musicLabel.textContent = usingYouTube ? 'Best Year ♪' : 'กำลังเล่นเพลง ♪';
      } else {
        musicLabel.textContent = 'แตะเปิดเพลง Best Year 🎵';
      }
    }

    function setDarkTheme(isDark) {
      if (musicBtn) musicBtn.classList.toggle('is-dark-ui', Boolean(isDark));
    }

    function startFallbackAudio() {
      if (!bgmEl) return;
      usingYouTube = false;
      bgmEl.volume = 0.85;
      const p = bgmEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          isPlaying = true;
          updateMusicUI();
        }).catch(() => {
          updateMusicUI();
        });
      } else {
        isPlaying = true;
        updateMusicUI();
      }
    }

    function startYouTubeChorus() {
      if (!ytReady || !ytPlayer) return false;
      try {
        if (bgmEl && !bgmEl.paused) bgmEl.pause();
        ytPlayer.unMute();
        ytPlayer.setVolume(88);
        const cur = typeof ytPlayer.getCurrentTime === 'function' ? ytPlayer.getCurrentTime() : 0;
        if (cur < YT_CHORUS_START - 2) {
          ytPlayer.seekTo(YT_CHORUS_START, true);
        }
        ytPlayer.playVideo();
        usingYouTube = true;
        isPlaying = true;
        updateMusicUI();

        // If YouTube fails to enter PLAYING (blocked/restricted), fall back cleanly to MP3
        clearTimeout(ytVerifyTimer);
        ytVerifyTimer = setTimeout(() => {
          if (!isPlaying || userPaused) return;
          try {
            const state = ytPlayer.getPlayerState();
            if (state !== 1 && state !== 3) {
              startFallbackAudio();
            }
          } catch (_) {
            startFallbackAudio();
          }
        }, 2200);
        return true;
      } catch (_) {
        return false;
      }
    }

    function startMusic() {
      userPaused = false;
      ensureCtx();
      if (ytReady && startYouTubeChorus()) return;
      startFallbackAudio();
    }

    function stopMusic() {
      userPaused = true;
      isPlaying = false;
      clearTimeout(ytVerifyTimer);
      if (ytReady && ytPlayer) {
        try { ytPlayer.pauseVideo(); } catch (_) {}
      }
      if (bgmEl && !bgmEl.paused) {
        try { bgmEl.pause(); } catch (_) {}
      }
      updateMusicUI();
    }

    function toggleMusic() {
      if (isPlaying) stopMusic();
      else startMusic();
    }

    // Load YouTube IFrame API when running on HTTP/HTTPS
    function initYouTube() {
      if (!/^https?:$/i.test(window.location.protocol)) return;
      window.onYouTubeIframeAPIReady = () => {
        if (!window.YT || !window.YT.Player) return;
        ytPlayer = new window.YT.Player('yt-player', {
          videoId: YT_VIDEO_ID,
          width: '200',
          height: '200',
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: YT_VIDEO_ID,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: YT_CHORUS_START,
          },
          events: {
            onReady: () => {
              ytReady = true;
              if (isPlaying && !userPaused && !usingYouTube) {
                startYouTubeChorus();
              }
            },
            onStateChange: (ev) => {
              // Loop cleanly right back to the chorus when the song ends!
              if (ev.data === 0 && !userPaused) {
                try {
                  ytPlayer.seekTo(YT_CHORUS_START, true);
                  ytPlayer.playVideo();
                } catch (_) {}
              }
            },
            onError: () => {
              ytReady = false;
              if (isPlaying && !userPaused) startFallbackAudio();
            },
          },
        });
      };

      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }

    initYouTube();

    // Try immediate start, and guarantee synchronous unlock on very first touch/click anywhere!
    function unlockOnFirstGesture(e) {
      if (userPaused) return;
      if (musicBtn && musicBtn.contains(e.target)) return;
      if (!isPlaying) {
        startMusic();
      }
      window.removeEventListener('pointerdown', unlockOnFirstGesture, true);
      window.removeEventListener('touchstart', unlockOnFirstGesture, true);
      window.removeEventListener('click', unlockOnFirstGesture, true);
    }

    window.addEventListener('pointerdown', unlockOnFirstGesture, true);
    window.addEventListener('touchstart', unlockOnFirstGesture, true);
    window.addEventListener('click', unlockOnFirstGesture, true);

    // Attempt autoplay immediately on load (works on desktop/permissive webviews)
    setDarkTheme(true);
    setTimeout(() => {
      if (!isPlaying && !userPaused) {
        startFallbackAudio();
      }
    }, 250);

    return {
      tap: () => playTone(660, 0.12, 0.05, 'sine'),
      pop: () => playTone(740, 0.15, 0.06, 'triangle'),
      error: () => {
        playTone(280, 0.18, 0.08, 'triangle');
        setTimeout(() => playTone(230, 0.22, 0.08, 'triangle'), 120);
      },
      unlock: () => {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          setTimeout(() => playTone(f, 0.45, 0.07, 'sine'), i * 90);
        });
      },
      celebrate: () => {
        [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
          setTimeout(() => playTone(f, 0.5, 0.07, 'triangle'), i * 80);
        });
      },
      startMusic,
      toggleMusic,
      setDarkTheme,
    };
  })();

  /* =========================================================
     SKY LANTERN CANVAS ENGINE
  ========================================================= */
  function createLanternField(canvas, count, options = {}) {
    if (!canvas) return { spawn: () => {}, resize: () => {} };
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const embers = [];

    function syncSize() {
      const rect = options.local
        ? canvas.parentElement.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };
      if (rect.width < 20 || rect.height < 20) return false;
      const targetW = Math.floor(rect.width * dpr);
      const targetH = Math.floor(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH || width < 20) {
        const wasHidden = width < 20 || height < 20;
        width = rect.width;
        height = rect.height;
        canvas.width = targetW;
        canvas.height = targetH;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (wasHidden) {
          for (const l of lanterns) {
            l.x = 24 + Math.random() * Math.max(40, width - 48);
            l.y = Math.random() * height;
          }
        }
      }
      return true;
    }

    const stars = Array.from({ length: options.local ? 42 : 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    function makeLantern(startY, customX, isHero = false) {
      const wBase = width > 20 ? width : 360;
      const hBase = height > 20 ? height : 560;
      const scale = isHero ? 1.2 + Math.random() * 0.25 : 0.62 + Math.random() * 0.78;
      return {
        x: customX !== undefined ? customX : 20 + Math.random() * Math.max(40, wBase - 40),
        y: startY !== undefined ? startY : Math.random() * (hBase + 60),
        vx: (Math.random() - 0.5) * (isHero ? 0.35 : 0.26),
        vy: isHero ? -(1.15 + Math.random() * 0.35) : -(0.45 + Math.random() * 0.45) * scale,
        scale,
        isHero,
        swayPhase: Math.random() * Math.PI * 2,
        flickerPhase: Math.random() * Math.PI * 2,
        hue: isHero ? 32 + Math.random() * 10 : 25 + Math.random() * 16,
      };
    }

    const lanterns = Array.from({ length: count }, () => makeLantern());
    syncSize();
    window.addEventListener('resize', syncSize);

    function drawLantern(l, t) {
      const sway = Math.sin(t * 0.0016 + l.swayPhase) * 9 * l.scale;
      const flicker = 0.88 + Math.sin(t * 0.008 + l.flickerPhase) * 0.12;
      const x = l.x + sway;
      const y = l.y;
      const w = 24 * l.scale;
      const h = 33 * l.scale;

      // Soft radial glow
      const haloRadius = w * (l.isHero ? 3.2 : 2.5);
      const halo = ctx.createRadialGradient(x, y, 2, x, y, haloRadius);
      halo.addColorStop(0, `hsla(${l.hue}, 100%, 76%, ${(l.isHero ? 0.55 : 0.38) * flicker})`);
      halo.addColorStop(0.5, `hsla(${l.hue - 6}, 95%, 56%, ${(l.isHero ? 0.22 : 0.14) * flicker})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Lantern paper body
      const bodyGrad = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
      bodyGrad.addColorStop(0, `hsla(${l.hue - 8}, 92%, 54%, 0.95)`);
      bodyGrad.addColorStop(0.6, `hsla(${l.hue + 4}, 100%, 70%, 0.98)`);
      bodyGrad.addColorStop(1, `hsla(48, 100%, 90%, ${0.98 * flicker})`);

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.44, y - h * 0.46);
      ctx.quadraticCurveTo(x, y - h * 0.62, x + w * 0.44, y - h * 0.46);
      ctx.quadraticCurveTo(x + w * 0.56, y, x + w * 0.34, y + h * 0.48);
      ctx.lineTo(x - w * 0.34, y + h * 0.48);
      ctx.quadraticCurveTo(x - w * 0.56, y, x - w * 0.44, y - h * 0.46);
      ctx.closePath();
      ctx.fill();

      // Warm flame core at base
      ctx.fillStyle = `rgba(255, 252, 232, ${0.95 * flicker})`;
      ctx.beginPath();
      ctx.ellipse(x, y + h * 0.36, w * 0.22, h * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gentle trailing sparks for hero wish lanterns
      if (l.isHero && Math.random() < 0.28) {
        embers.push({
          x: x + (Math.random() - 0.5) * w * 0.4,
          y: y + h * 0.46,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.25 + Math.random() * 0.35,
          r: 1.2 + Math.random() * 1.6,
          life: 1,
        });
      }
    }

    function frame(t) {
      if (syncSize()) {
        ctx.clearRect(0, 0, width, height);
        for (const s of stars) {
          const alpha = 0.28 + Math.abs(Math.sin(t * 0.0016 + s.phase)) * 0.65;
          ctx.fillStyle = `rgba(255, 245, 225, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = embers.length - 1; i >= 0; i--) {
          const em = embers[i];
          em.x += em.vx;
          em.y += em.vy;
          em.life -= 0.025;
          if (em.life <= 0) {
            embers.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(255, 224, 150, ${em.life})`;
          ctx.beginPath();
          ctx.arc(em.x, em.y, em.r, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = lanterns.length - 1; i >= 0; i--) {
          const l = lanterns[i];
          l.x += l.vx;
          l.y += l.vy;
          if (l.y < -70) {
            if (l.isHero && lanterns.length > count) {
              lanterns.splice(i, 1);
              continue;
            }
            lanterns[i] = makeLantern(height + 30 + Math.random() * 50);
          }
          drawLantern(l, t);
        }
      }
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);

    return {
      resize: syncSize,
      spawn(x, y) {
        syncSize();
        const safeX = x !== undefined ? x : width * (0.25 + Math.random() * 0.5);
        const safeY = y !== undefined ? y : height * 0.82;
        lanterns.push(makeLantern(safeY, safeX, true));
        // Add a soft companion lantern slightly offset
        lanterns.push(
          makeLantern(
            Math.min(height - 10, safeY + 26),
            Math.max(24, Math.min(width - 24, safeX + (Math.random() > 0.5 ? 42 : -42))),
            false
          )
        );
        if (lanterns.length > 56) lanterns.splice(0, 2);
      },
    };
  }

  /* =========================================================
     GLOBAL CELEBRATION PARTICLES
  ========================================================= */
  const FxBurst = (() => {
    const canvas = document.getElementById('fx-canvas');
    const ctx = canvas.getContext('2d');
    const particles = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function burst(cx, cy, count = 32) {
      const palette = ['#f5c068', '#e57e93', '#f7a8b8', '#ffe49e', '#9dc8e4', '#fff7ea'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 2.4 + Math.random() * 5.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.8,
          size: 5 + Math.random() * 6,
          color: palette[Math.floor(Math.random() * palette.length)],
          isHeart: Math.random() > 0.42,
          life: 1,
          decay: 0.013 + Math.random() * 0.012,
        });
      }
    }

    function drawHeart(x, y, s, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.6, -s, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.6, -s, s, -s * 0.4, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        if (p.isHeart) drawHeart(p.x, p.y, p.size, p.color, p.life);
        else {
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    return { burst };
  })();

  /* =========================================================
     STAGE SWITCHER
  ========================================================= */
  const stages = {
    lock: document.getElementById('stage-lock'),
    chat: document.getElementById('stage-chat'),
    main: document.getElementById('stage-main'),
  };

  function showStage(name) {
    Object.entries(stages).forEach(([key, el]) => {
      el.classList.toggle('stage--active', key === name);
    });
    SoundEngine.setDarkTheme(name === 'lock');
    if (name === 'main') {
      goToPage(0, 'next', true);
    }
  }

  /* =========================================================
     STAGE 1: PIN LOCK (1410)
  ========================================================= */
  createLanternField(document.getElementById('lantern-canvas'), 22);

  let enteredPin = '';
  let wrongTries = 0;
  let pinLocked = false;

  const pinDotsEl = document.getElementById('pin-dots');
  const pinDots = Array.from(pinDotsEl.querySelectorAll('.pin-dot'));
  const pinFeedback = document.getElementById('pin-feedback');

  function renderPinDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < enteredPin.length);
    });
  }

  function handleDigit(digit) {
    if (pinLocked || enteredPin.length >= 4) return;
    SoundEngine.tap();
    enteredPin += digit;
    renderPinDots();

    if (enteredPin.length === 4) {
      if (enteredPin === SECRET_PIN) {
        pinLocked = true;
        pinDots.forEach((d) => d.classList.add('unlocked'));
        pinFeedback.classList.remove('is-error');
        pinFeedback.textContent = 'เก่งมากเธอ! ปลดล็อกสำเร็จแล้ว 💗';
        SoundEngine.unlock();
        FxBurst.burst(window.innerWidth / 2, window.innerHeight * 0.38, 42);
        setTimeout(() => {
          SoundEngine.startMusic();
          showStage('chat');
          startChatSequence();
        }, 800);
      } else {
        pinLocked = true;
        SoundEngine.error();
        pinDotsEl.classList.add('shake');
        pinFeedback.classList.add('is-error');
        pinFeedback.textContent = WRONG_PIN_MESSAGES[wrongTries % WRONG_PIN_MESSAGES.length];
        wrongTries += 1;
        setTimeout(() => {
          pinDotsEl.classList.remove('shake');
          enteredPin = '';
          renderPinDots();
          pinLocked = false;
        }, 520);
      }
    }
  }

  document.querySelectorAll('.key-btn[data-key]').forEach((btn) => {
    btn.addEventListener('click', () => handleDigit(btn.dataset.key));
  });

  document.getElementById('pin-del-btn').addEventListener('click', () => {
    if (pinLocked || !enteredPin.length) return;
    SoundEngine.tap();
    enteredPin = enteredPin.slice(0, -1);
    renderPinDots();
  });

  document.getElementById('pin-hint-btn').addEventListener('click', () => {
    SoundEngine.pop();
    pinFeedback.classList.remove('is-error');
    pinFeedback.textContent = 'คำใบ้: วันที่ 14 เดือนตุลาคม (10) → กด 1-4-1-0 น้า 🤍';
  });

  /* =========================================================
     STAGE 2: STARRY PASTEL CHAT SEQUENCE
  ========================================================= */
  const chatFeed = document.getElementById('chat-feed');
  const chatReplyBar = document.getElementById('chat-reply-bar');
  let chatRunning = false;
  let chatTimers = [];

  function clearChatTimers() {
    chatTimers.forEach((id) => clearTimeout(id));
    chatTimers = [];
  }

  function appendBubble(text, sender = 'him') {
    const row = document.createElement('div');
    row.className = `bubble-row from-${sender}`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    chatFeed.appendChild(row);
    chatFeed.scrollTop = chatFeed.scrollHeight;
  }

  function createTypingRow() {
    const row = document.createElement('div');
    row.className = 'bubble-row from-him';
    row.innerHTML = `<div class="chat-bubble typing-bubble" aria-label="กำลังพิมพ์"><span></span><span></span><span></span></div>`;
    return row;
  }

  function startChatSequence() {
    clearChatTimers();
    chatFeed.innerHTML = '';
    chatReplyBar.classList.add('hidden');
    chatRunning = true;

    let index = 0;
    function nextMsg() {
      if (!chatRunning) return;
      if (index >= CHAT_MESSAGES.length) {
        chatReplyBar.classList.remove('hidden');
        return;
      }
      const typingEl = createTypingRow();
      chatFeed.appendChild(typingEl);
      chatFeed.scrollTop = chatFeed.scrollHeight;

      const t1 = setTimeout(() => {
        typingEl.remove();
        SoundEngine.pop();
        appendBubble(CHAT_MESSAGES[index], 'him');
        index += 1;
        const t2 = setTimeout(nextMsg, 480);
        chatTimers.push(t2);
      }, index === 0 ? 600 : 820);
      chatTimers.push(t1);
    }
    nextMsg();
  }

  document.querySelectorAll('.reply-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      chatReplyBar.classList.add('hidden');
      SoundEngine.pop();
      appendBubble(btn.dataset.reply, 'her');

      const typingEl = createTypingRow();
      chatFeed.appendChild(typingEl);
      chatFeed.scrollTop = chatFeed.scrollHeight;
      const t1 = setTimeout(() => {
        typingEl.remove();
        SoundEngine.unlock();
        appendBubble('งั้นเปิดดูกันเลยนะเธอค้าบ ✨', 'him');
        const t2 = setTimeout(() => {
          chatRunning = false;
          showStage('main');
          FxBurst.burst(window.innerWidth / 2, 160, 26);
        }, 950);
        chatTimers.push(t2);
      }, 650);
      chatTimers.push(t1);
    });
  });

  document.getElementById('skip-chat-btn').addEventListener('click', () => {
    chatRunning = false;
    clearChatTimers();
    SoundEngine.tap();
    showStage('main');
  });

  /* =========================================================
     STAGE 3: PAGE-BY-PAGE DECK NAVIGATION (7 PAGES)
  ========================================================= */
  const storyPages = Array.from(document.querySelectorAll('.story-page'));
  const totalPages = storyPages.length;
  let currentPage = 0;

  const pageCounterEl = document.getElementById('page-counter');
  const pageDotsWrap = document.getElementById('page-dots');
  const prevPageBtn = document.getElementById('btn-prev-page');
  const nextPageBtn = document.getElementById('btn-next-page');
  const wishCanvas = document.getElementById('wish-canvas');
  const wishField = createLanternField(wishCanvas, 14, { local: true });

  // Build top dots
  storyPages.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'page-dot-btn';
    dot.setAttribute('aria-label', `ไปหน้าที่ ${idx + 1}`);
    dot.addEventListener('click', () => {
      if (idx !== currentPage) {
        SoundEngine.tap();
        goToPage(idx, idx > currentPage ? 'next' : 'prev');
      }
    });
    pageDotsWrap.appendChild(dot);
  });

  const pageDotBtns = Array.from(pageDotsWrap.querySelectorAll('.page-dot-btn'));

  function goToPage(index, direction = 'next', silent = false) {
    const nextIdx = Math.max(0, Math.min(totalPages - 1, index));
    currentPage = nextIdx;

    storyPages.forEach((el, idx) => {
      el.classList.remove('story-page--active', 'anim-next', 'anim-prev');
      if (idx === currentPage) {
        el.classList.add('story-page--active');
        if (!silent) {
          el.classList.add(direction === 'next' ? 'anim-next' : 'anim-prev');
        }
      }
    });

    pageDotBtns.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentPage);
    });

    pageCounterEl.textContent = `หน้า ${currentPage + 1} / ${totalPages}`;
    const isDark = storyPages[currentPage].classList.contains('story-page--dark');
    stages.main.classList.toggle('is-dark-page', isDark);
    SoundEngine.setDarkTheme(isDark);

    prevPageBtn.disabled = currentPage === 0;
    if (currentPage === totalPages - 1) {
      nextPageBtn.textContent = 'ดูใหม่อีกครั้ง ↺';
    } else {
      nextPageBtn.textContent = 'หน้าถัดไป ›';
    }

    if (isDark) {
      requestAnimationFrame(() => wishField.resize());
    }
  }

  prevPageBtn.addEventListener('click', () => {
    if (currentPage > 0) {
      SoundEngine.tap();
      goToPage(currentPage - 1, 'prev');
    }
  });

  nextPageBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
      SoundEngine.tap();
      goToPage(currentPage + 1, 'next');
    } else {
      replayFromStart();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (stages.lock.classList.contains('stage--active')) {
      if (/^[0-9]$/.test(e.key)) handleDigit(e.key);
      else if (e.key === 'Backspace' && !pinLocked) {
        enteredPin = enteredPin.slice(0, -1);
        renderPinDots();
      }
      return;
    }
    if (stages.main.classList.contains('stage--active')) {
      if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        SoundEngine.tap();
        goToPage(currentPage + 1, 'next');
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        SoundEngine.tap();
        goToPage(currentPage - 1, 'prev');
      }
    }
  });

  /* =========================================================
     PAGE 1: LIVE LOVE COUNTER (14 Oct 2567)
  ========================================================= */
  const daysTotalEl = document.getElementById('days-total');
  const ymdEl = document.getElementById('ymd-breakdown');
  const hoursEl = document.getElementById('clock-hours');
  const minsEl = document.getElementById('clock-mins');
  const secsEl = document.getElementById('clock-secs');

  function updateLoveCounter() {
    const now = new Date();
    const diffMs = Math.max(0, now - ANNIVERSARY_START);
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalDays = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    daysTotalEl.textContent = totalDays.toLocaleString('th-TH');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');

    let years = now.getFullYear() - ANNIVERSARY_START.getFullYear();
    let months = now.getMonth() - ANNIVERSARY_START.getMonth();
    let days = now.getDate() - ANNIVERSARY_START.getDate();
    if (days < 0) {
      months -= 1;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    ymdEl.textContent = `(${years} ปี ${months} เดือน ${days} วัน ที่อยู่ด้วยกันมา)`;
  }

  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);

  /* =========================================================
     PAGE 2: JAR OF GRATITUDE
  ========================================================= */
  let jarCursor = 0;
  const seenNotes = new Set();
  const jarButton = document.getElementById('jar-button');
  const jarCard = document.getElementById('jar-note-card');
  const jarTag = document.getElementById('jar-note-tag');
  const jarText = document.getElementById('jar-note-text');
  const jarProgress = document.getElementById('jar-progress');

  jarButton.addEventListener('click', () => {
    SoundEngine.pop();
    jarButton.classList.remove('is-shaking');
    void jarButton.offsetWidth;
    jarButton.classList.add('is-shaking');

    const note = JAR_NOTES[jarCursor];
    seenNotes.add(jarCursor);
    jarCursor = (jarCursor + 1) % JAR_NOTES.length;

    jarTag.textContent = note.tag;
    jarText.textContent = note.text;
    jarProgress.textContent =
      seenNotes.size === JAR_NOTES.length
        ? 'อ่านครบ 7 / 7 ใบแล้ว 🤍'
        : `${seenNotes.size} / ${JAR_NOTES.length} ใบ`;

    jarCard.classList.remove('note-pop');
    void jarCard.offsetWidth;
    jarCard.classList.add('note-pop');

    if (seenNotes.size === JAR_NOTES.length && jarCursor === 0) {
      const rect = jarButton.getBoundingClientRect();
      FxBurst.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    }
  });

  /* =========================================================
     PAGE 3: 10 COUPLE PHOTOS INTERACTIVE FLIP DECK
  ========================================================= */
  let photoIdx = 0;
  const polaroidCard = document.getElementById('polaroid-deck-card');
  const polaroidImg = document.getElementById('polaroid-img');
  const polaroidBadge = document.getElementById('polaroid-badge');
  const polaroidCaption = document.getElementById('polaroid-caption');
  const polaroidBackNum = document.getElementById('polaroid-back-num');
  const polaroidBackNote = document.getElementById('polaroid-back-note');
  const photoThumbsWrap = document.getElementById('photo-thumbs');

  COUPLE_PHOTOS.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-btn' + (idx === 0 ? ' active' : '');
    btn.setAttribute('aria-label', `ดูรูปที่ ${idx + 1}`);
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = `รูปคู่ที่ ${idx + 1}`;
    btn.appendChild(img);
    btn.addEventListener('click', () => {
      SoundEngine.tap();
      renderPhoto(idx);
    });
    photoThumbsWrap.appendChild(btn);
  });

  const thumbBtns = Array.from(photoThumbsWrap.querySelectorAll('.thumb-btn'));

  function renderPhoto(index) {
    photoIdx = (index + COUPLE_PHOTOS.length) % COUPLE_PHOTOS.length;
    const item = COUPLE_PHOTOS[photoIdx];
    polaroidCard.classList.remove('is-flipped');
    polaroidImg.src = item.src;
    polaroidImg.alt = `รูปความทรงจำของเรา ${photoIdx + 1}`;
    polaroidBadge.textContent = `${photoIdx + 1} / ${COUPLE_PHOTOS.length}`;
    polaroidCaption.textContent = item.caption;
    polaroidBackNum.textContent = `PHOTO ${String(photoIdx + 1).padStart(2, '0')} / ${COUPLE_PHOTOS.length}`;
    polaroidBackNote.textContent = item.note;

    thumbBtns.forEach((b, i) => {
      b.classList.toggle('active', i === photoIdx);
    });
    thumbBtns[photoIdx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  polaroidCard.addEventListener('click', () => {
    SoundEngine.tap();
    polaroidCard.classList.toggle('is-flipped');
  });

  document.getElementById('photo-flip-btn').addEventListener('click', () => {
    SoundEngine.tap();
    polaroidCard.classList.toggle('is-flipped');
  });

  document.getElementById('photo-prev').addEventListener('click', () => {
    SoundEngine.tap();
    renderPhoto(photoIdx - 1);
  });

  document.getElementById('photo-next').addEventListener('click', () => {
    SoundEngine.tap();
    renderPhoto(photoIdx + 1);
  });

  // Swipe left/right on photo card
  let touchStartX = 0;
  polaroidCard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  polaroidCard.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
      SoundEngine.tap();
      renderPhoto(dx < 0 ? photoIdx + 1 : photoIdx - 1);
    }
  }, { passive: true });

  renderPhoto(0);

  /* =========================================================
     PAGE 4: 2027 LOVE COUPONS
  ========================================================= */
  const couponStatus = document.getElementById('coupon-status');
  const collectedCoupons = new Set();

  document.querySelectorAll('.coupon-ticket').forEach((ticket) => {
    ticket.addEventListener('click', (e) => {
      const id = ticket.dataset.coupon;
      const isNowCollected = !ticket.classList.contains('is-collected');
      ticket.classList.toggle('is-collected', isNowCollected);
      if (isNowCollected) {
        collectedCoupons.add(id);
        SoundEngine.pop();
        FxBurst.burst(e.clientX, e.clientY, 16);
      } else {
        collectedCoupons.delete(id);
        SoundEngine.tap();
      }
      couponStatus.textContent =
        collectedCoupons.size === 4
          ? 'เก็บครบทั้ง 4 คูปองแล้ว! พร้อมใช้ได้ตลอดปี 2570 เลยนะ 💗'
          : `เก็บคูปองแล้ว ${collectedCoupons.size} / 4 ใบ`;
    });
  });

  /* =========================================================
     PAGE 5: PLAYFUL QUESTION
  ========================================================= */
  const playground = document.getElementById('question-playground');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const pleaEl = document.getElementById('question-plea');
  const successBox = document.getElementById('question-success');
  let dodgeCount = 0;

  function dodgeNoButton() {
    SoundEngine.tap();
    const areaW = playground.clientWidth;
    const areaH = playground.clientHeight;
    const btnW = noBtn.offsetWidth || 96;
    const btnH = noBtn.offsetHeight || 42;
    const nextX = 10 + Math.random() * Math.max(12, areaW - btnW - 16);
    const nextY = 10 + Math.random() * Math.max(12, areaH - btnH - 16);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${nextX}px`;
    noBtn.style.top = `${nextY}px`;

    pleaEl.textContent = NO_BTN_PLEAS[dodgeCount % NO_BTN_PLEAS.length];
    dodgeCount += 1;
    yesBtn.style.transform = `scale(${Math.min(1.26, 1 + dodgeCount * 0.055)})`;
  }

  noBtn.addEventListener('pointerenter', dodgeNoButton);
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeNoButton();
  });

  yesBtn.addEventListener('click', () => {
    SoundEngine.celebrate();
    playground.classList.add('hidden');
    pleaEl.classList.add('hidden');
    successBox.classList.remove('hidden');
    FxBurst.burst(window.innerWidth * 0.3, window.innerHeight * 0.45, 36);
    setTimeout(() => FxBurst.burst(window.innerWidth * 0.7, window.innerHeight * 0.38, 36), 220);
    setTimeout(() => FxBurst.burst(window.innerWidth * 0.5, window.innerHeight * 0.32, 42), 450);
  });

  /* =========================================================
     PAGE 6: WAX-SEALED ENVELOPE LETTER
  ========================================================= */
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const letterPaper = document.getElementById('letter-paper');
  const letterHint = document.getElementById('letter-hint');
  const closeLetterBtn = document.getElementById('close-letter-btn');

  envelopeTrigger.addEventListener('click', () => {
    SoundEngine.unlock();
    envelopeTrigger.classList.add('is-open');
    const rect = envelopeTrigger.getBoundingClientRect();
    FxBurst.burst(rect.left + rect.width / 2, rect.top + 40, 24);
    setTimeout(() => {
      envelopeTrigger.classList.add('hidden');
      letterHint.classList.add('hidden');
      letterPaper.classList.remove('hidden');
    }, 340);
  });

  closeLetterBtn.addEventListener('click', () => {
    SoundEngine.tap();
    letterPaper.classList.add('hidden');
    envelopeTrigger.classList.remove('hidden', 'is-open');
    letterHint.classList.remove('hidden');
  });

  /* =========================================================
     PAGE 7: INTERACTIVE SKY LANTERN WISH FINALE
  ========================================================= */
  const wishToast = document.getElementById('wish-toast');
  const lanternCountEl = document.getElementById('lantern-count');
  let lanternCount = 1;

  function releaseWishLantern(x, y) {
    SoundEngine.pop();
    wishField.spawn(x, y);
    const rect = wishCanvas.getBoundingClientRect();
    FxBurst.burst(rect.left + x, rect.top + y, 14);
    lanternCount += 1;
    lanternCountEl.textContent = String(lanternCount);
    wishToast.textContent = LANTERN_WISHES[(lanternCount - 1) % LANTERN_WISHES.length];
  }

  document.getElementById('release-lantern-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = wishCanvas.getBoundingClientRect();
    releaseWishLantern(rect.width * (0.25 + Math.random() * 0.5), rect.height * 0.78);
  });

  wishCanvas.addEventListener('click', (e) => {
    const rect = wishCanvas.getBoundingClientRect();
    releaseWishLantern(e.clientX - rect.left, e.clientY - rect.top);
  });

  document.getElementById('music-toggle').addEventListener('click', () => {
    SoundEngine.toggleMusic();
  });

  /* =========================================================
     PAGE 8: FINAL HUG & REPLAY
  ========================================================= */
  const finalHugBtn = document.getElementById('final-hug-btn');
  const finalHugReply = document.getElementById('final-hug-reply');

  if (finalHugBtn && finalHugReply) {
    finalHugBtn.addEventListener('click', () => {
      SoundEngine.celebrate();
      finalHugReply.classList.remove('hidden');
      finalHugBtn.textContent = 'รับกอดแล้ววว 🫂💗';
      FxBurst.burst(window.innerWidth * 0.3, window.innerHeight * 0.42, 30);
      setTimeout(() => FxBurst.burst(window.innerWidth * 0.7, window.innerHeight * 0.38, 30), 200);
      setTimeout(() => FxBurst.burst(window.innerWidth * 0.5, window.innerHeight * 0.34, 36), 420);
    });
  }

  function replayFromStart() {
    SoundEngine.tap();
    enteredPin = '';
    pinLocked = false;
    pinDots.forEach((d) => d.classList.remove('filled', 'unlocked'));
    pinFeedback.classList.remove('is-error');
    pinFeedback.textContent = 'ใบ้ให้: วันกับเดือนที่เราคบกันไง';
    if (finalHugReply && finalHugBtn) {
      finalHugReply.classList.add('hidden');
      finalHugBtn.textContent = 'กดรับกอดปิดท้าย 🫂❤️';
    }
    showStage('lock');
  }

  document.getElementById('replay-btn').addEventListener('click', replayFromStart);
})();
