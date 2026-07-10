/* =========================================================
   app.js
   Lógica principal da página de surpresa (surpresa.html)
   ========================================================= */

(() => {
  'use strict';

  /* =======================================================
     0. DADOS DA CARTA E DO POEMA
     ======================================================= */
  const POEMA = [
    'Se o tempo fosse rio, eu escolhia a margem',
    'onde os teus olhos moram e o silêncio é lar.',
    'Se o mundo fosse mapa, eu perdia a viagem',
    'só para, em teu abraço, aprender a ficar.',
    '',
    'Vinte e dois jardins já floriram em ti,',
    'e eu, que só conheço os últimos capítulos,',
    'agradeço à vida por me ter trazido aqui,',
    'a testemunhar teus dias mais bonitos.',
    '',
    'Que este ano te encontre onde o sonho é chão,',
    'que cada manhã te sorria devagar,',
    'e que eu seja sempre a tua certa mão',
    'nos dias de dança e nos dias de mar.',
  ];

  const CARTA = [
    'Minha Viltcha,',
    'Hoje não é apenas mais um dia no calendário. É o dia em que o universo, há vinte e dois anos, decidiu colocar em ti tudo aquilo que o mundo ainda precisava de aprender sobre ternura, força e beleza.',
    'Quando penso em nós, penso primeiro no companheirismo silencioso dos dias comuns — o café pela manhã, as conversas que se estendem pela noite, os planos rabiscados em guardanapos que se tornaram promessas. É nesse chão simples que constrói a nossa história mais bonita.',
    'Sou grato por cada gesto teu de cuidado, por cada vez que escolheste ficar mesmo quando seria mais fácil partir, por cada sorriso que devolveste ao meu dia quando ele insistia em ser difícil. A tua presença é o meu lugar mais seguro.',
    'Admiro-te profundamente: a forma como enfrentas o mundo com coragem, como amas com inteireza, como transformas espaços comuns em lares só com a tua presença. Há em ti uma luz que ilumina sem esforço tudo à tua volta — e eu tenho o privilégio de a ver de perto, todos os dias.',
    'Obrigado por seres também minha amiga, minha parceira nas ideias loucas e nos silêncios confortáveis, minha cúmplice nos sonhos que ainda estamos a construir. Contigo, os planos deixam de ser apenas palavras e tornam-se caminhos.',
    'Sonho ainda com tantos capítulos: as casas que vamos habitar, as viagens que vamos fazer, a família que estamos, com paciência e amor, a desenhar. Em todos esses sonhos, tu és a personagem principal — e eu, o teu mais fiel companheiro de jornada.',
    'Que este novo ano de vida te traga tudo o que mereces: paz que não se compra, alegrias que não se explicam e amor — sobretudo amor — em abundância. E que eu continue, em cada um desses dias, a ter a honra de caminhar ao teu lado.',
    'Feliz aniversário, meu amor. Hoje celebro-te a ti. Para sempre celebrarei o "nós".',
  ];

  /* =======================================================
     1. REVELAÇÃO INICIAL (fade da tela branca)
     ======================================================= */
  const revealOverlay = document.getElementById('reveal-overlay');
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      revealOverlay?.classList.add('hidden');
      startMusic();
    }, 900);
  });

  /* =======================================================
     2. MÚSICA DE FUNDO
     ======================================================= */
  const audio = document.getElementById('bg-audio');
  const replayAudioBtn = document.getElementById('replay-audio');

  function startMusic() {
    if (!audio) return;
    audio.volume = 0.55;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay bloqueado pelo navegador: aguardamos interação.
        document.body.addEventListener('click', unlockAudioOnce, { once: true });
      });
    }
  }

  function unlockAudioOnce() {
    audio?.play().catch(() => {});
  }

  replayAudioBtn?.addEventListener('click', () => {
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    pulse(replayAudioBtn);
  });

  /* =======================================================
     3. CONTADOR DE TEMPO NA PÁGINA
     ======================================================= */
  const timerEl = document.getElementById('page-timer');
  const startTime = Date.now();
  function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const h = String(Math.floor(elapsed / 3600)).padStart(2, '0');
    const m = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = `${h}:${m}:${s}`;
  }
  setInterval(updateTimer, 1000);
  updateTimer();

  /* =======================================================
     4. POEMA — impressão suave linha a linha
     ======================================================= */
  const poemEl = document.getElementById('poem-text');
  function renderPoem() {
    if (!poemEl) return;
    poemEl.innerHTML = '';
    POEMA.forEach((linha, i) => {
      const p = document.createElement('p');
      p.className = 'poem-line';
      p.textContent = linha || '\u00A0';
      p.style.transitionDelay = `${i * 140}ms`;
      poemEl.appendChild(p);
    });
  }
  renderPoem();

  /* =======================================================
     5. CARTA — efeito typewriter
     ======================================================= */
  const letterEl = document.getElementById('letter-text');
  const letterSection = document.getElementById('letter-section');
  let letterStarted = false;
  let letterFinished = false;

  function typeLetter() {
    if (!letterEl || letterStarted) return;
    letterStarted = true;

    const paragraphs = CARTA.map((texto) => {
      const p = document.createElement('p');
      p.className = 'letter-paragraph';
      letterEl.appendChild(p);
      return { el: p, texto };
    });

    let pIndex = 0;
    let cIndex = 0;
    const SPEED = 14; // ms por caractere

    function typeChar() {
      if (pIndex >= paragraphs.length) {
        onLetterComplete();
        return;
      }
      const atual = paragraphs[pIndex];
      if (cIndex < atual.texto.length) {
        atual.el.textContent += atual.texto.charAt(cIndex);
        cIndex++;
        window.setTimeout(typeChar, SPEED);
      } else {
        pIndex++;
        cIndex = 0;
        window.setTimeout(typeChar, 220);
      }
    }
    typeChar();
  }

  function onLetterComplete() {
    if (letterFinished) return;
    letterFinished = true;
    launchFireworks();
    launchConfetti();
  }

  /* =======================================================
     6. INTERSECTION OBSERVER — animações ao rolar
     ======================================================= */
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (entry.target === letterSection) typeLetter();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  revealTargets.forEach((el) => observer.observe(el));

  /* =======================================================
     7. CARROSSEL DE FOTOS
     Basta adicionar novas tags <img> dentro de #carousel-track
     no HTML — o JS adapta-se automaticamente.
     ======================================================= */
  const track = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (track) {
    const slides = Array.from(track.children);
    let current = 0;
    let autoTimer = null;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ir para foto ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap?.appendChild(dot);
    });
    const dots = dotsWrap ? Array.from(dotsWrap.children) : [];

    function render() {
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      render();
      restartAuto();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function restartAuto() {
      window.clearInterval(autoTimer);
      autoTimer = window.setInterval(next, 4200);
    }

    nextBtn?.addEventListener('click', next);
    prevBtn?.addEventListener('click', prev);

    // swipe no telemóvel
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (delta > 50) prev();
      else if (delta < -50) next();
    }, { passive: true });

    render();
    restartAuto();
  }

  /* =======================================================
     8. CHUVA DE CORAÇÕES (contínua, toda a página)
     ======================================================= */
  const heartsField = document.getElementById('hearts-field');
  function spawnFallingHeart() {
    if (!heartsField) return;
    const heart = document.createElement('span');
    heart.className = 'falling-heart';
    heart.textContent = Math.random() > 0.5 ? '❤' : '♡';

    const left = Math.random() * 100;
    const size = 0.7 + Math.random() * 1.6;
    const duration = 7 + Math.random() * 9;
    const opacity = 0.35 + Math.random() * 0.5;
    const rotate = Math.random() * 360;

    heart.style.left = `${left}vw`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.opacity = opacity;
    heart.style.setProperty('--rot', `${rotate}deg`);

    heartsField.appendChild(heart);
    window.setTimeout(() => heart.remove(), duration * 1000 + 500);
  }
  setInterval(spawnFallingHeart, 550);
  for (let i = 0; i < 8; i++) window.setTimeout(spawnFallingHeart, i * 200);

  /* =======================================================
     9. FOGOS DE ARTIFÍCIO (canvas) — ao terminar a carta
     ======================================================= */
  const fireworksCanvas = document.getElementById('fireworks-canvas');
  function launchFireworks() {
    if (!fireworksCanvas) return;
    const ctx = fireworksCanvas.getContext('2d');
    let width, height;
    function resize() {
      width = fireworksCanvas.width = window.innerWidth * devicePixelRatio;
      height = fireworksCanvas.height = window.innerHeight * devicePixelRatio;
      fireworksCanvas.style.width = `${window.innerWidth}px`;
      fireworksCanvas.style.height = `${window.innerHeight}px`;
    }
    resize();
    fireworksCanvas.classList.add('active');

    const colors = ['#f7c8d4', '#e8c88a', '#c9a6f2', '#fdf6ec', '#8fd6d0'];
    let particles = [];

    function explode(x, y) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 46;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = (2 + Math.random() * 3) * devicePixelRatio;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        });
      }
    }

    let bursts = 0;
    const burstInterval = setInterval(() => {
      explode(
        width * (0.2 + Math.random() * 0.6),
        height * (0.2 + Math.random() * 0.35)
      );
      bursts++;
      if (bursts >= 6) window.clearInterval(burstInterval);
    }, 420);

    let rafId;
    function tick() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03 * devicePixelRatio;
        p.life -= 0.012;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      });
      particles = particles.filter((p) => p.life > 0);
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    }
    tick();

    window.setTimeout(() => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
      fireworksCanvas.classList.remove('active');
    }, 5200);
  }

  /* =======================================================
     10. CONFETES
     ======================================================= */
  const confettiField = document.getElementById('confetti-field');
  function launchConfetti() {
    if (!confettiField) return;
    const colors = ['#f7c8d4', '#e8c88a', '#c9a6f2', '#8fd6d0', '#fdf6ec'];
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = `${2.6 + Math.random() * 2.4}s`;
      piece.style.animationDelay = `${Math.random() * 0.6}s`;
      piece.style.setProperty('--rot', `${Math.random() * 520 - 260}deg`);
      confettiField.appendChild(piece);
      window.setTimeout(() => piece.remove(), 6000);
    }
  }

  /* =======================================================
     11. "VER OUTRA VEZ" — reinicia todas as animações
     ======================================================= */
  const replayAllBtn = document.getElementById('replay-all');
  replayAllBtn?.addEventListener('click', () => {
    // repõe carta
    letterStarted = false;
    letterFinished = false;
    if (letterEl) letterEl.innerHTML = '';

    // repõe poema com nova animação de entrada
    renderPoem();
    revealTargets.forEach((el) => el.classList.remove('is-visible'));
    revealTargets.forEach((el) => observer.observe(el));

    window.scrollTo({ top: 0, behavior: 'smooth' });
    pulse(replayAllBtn);
  });

  /* =======================================================
     12. CÓDIGOS DE RECARGA — copiar para a área de transferência
     ======================================================= */
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-code') || '';
      try {
        await navigator.clipboard.writeText(code);
      } catch (err) {
        // fallback para navegadores sem Clipboard API
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      const feedback = btn.querySelector('.copy-feedback');
      if (feedback) {
        feedback.classList.add('visible');
        feedback.textContent = 'Código copiado ❤️';
        window.setTimeout(() => feedback.classList.remove('visible'), 1800);
      }
    });
  });

  /* =======================================================
     13. UTILITÁRIO — pequena pulsação visual em botões
     ======================================================= */
  function pulse(el) {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  }
})();
