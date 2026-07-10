/* =========================================================
   login.js
   Lógica da página de desbloqueio (index.html)
   - Valida a senha
   - Dispara animação de erro (shake) ou de sucesso (celebração)
   - Redireciona para surpresa.html quando a senha está correta
   ========================================================= */

(() => {
  'use strict';

  // ---------------------------------------------------------
  // CONFIGURAÇÃO
  // Para alterar a senha, edita apenas a linha abaixo.
  // ---------------------------------------------------------
  const SENHA_CORRETA = '696';
  const REDIRECT_URL = 'surpresa.html';
  const REDIRECT_DELAY_MS = 2600;

  // ---------------------------------------------------------
  // ELEMENTOS
  // ---------------------------------------------------------
  const form = document.getElementById('unlock-form');
  const input = document.getElementById('unlock-input');
  const card = form; // o próprio formulário funciona também como cartão de vidro
  const errorMsg = document.getElementById('unlock-error');
  const button = document.getElementById('unlock-button');
  const stage = document.getElementById('stage');

  if (!form || !input || !card) return;

  // ---------------------------------------------------------
  // CAMPO DE PARTÍCULAS DE FUNDO (aurora + corações + estrelas)
  // Reaproveita o mesmo motor de partículas do app.js quando
  // presente; caso contrário desenha uma versão leve aqui.
  // ---------------------------------------------------------
  initBackground();

  // ---------------------------------------------------------
  // SUBMISSÃO DO FORMULÁRIO
  // ---------------------------------------------------------
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valor = input.value.trim();

    if (valor === SENHA_CORRETA) {
      onSuccess();
    } else {
      onError();
    }
  });

  function onError() {
    card.classList.remove('shake');
    // força reflow para permitir repetir a animação
    void card.offsetWidth;
    card.classList.add('shake', 'is-invalid');

    errorMsg.textContent = 'Hmm... Essa não é a chave do meu coração.';
    errorMsg.classList.add('visible');

    input.value = '';
    input.focus();

    window.setTimeout(() => card.classList.remove('shake'), 650);
  }

  function onSuccess() {
    button.disabled = true;
    input.disabled = true;
    card.classList.remove('is-invalid');
    errorMsg.classList.remove('visible');
    button.textContent = 'A abrir o coração...';

    // Animação cinematográfica de desbloqueio
    document.body.classList.add('unlocking');
    card.classList.add('success');

    triggerUnlockBurst();

    window.setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, REDIRECT_DELAY_MS);
  }

  // ---------------------------------------------------------
  // EXPLOSÃO DE PARTÍCULAS/CORAÇÕES NO MOMENTO DO DESBLOQUEIO
  // ---------------------------------------------------------
  function triggerUnlockBurst() {
    const burst = document.getElementById('unlock-burst');
    if (!burst) return;

    const symbols = ['❤', '✦', '✧', '♡'];
    const total = 36;

    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'burst-particle';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const angle = Math.random() * Math.PI * 2;
      const distance = 120 + Math.random() * 260;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const rotate = (Math.random() * 720 - 360).toFixed(0);
      const scale = (0.6 + Math.random() * 1.1).toFixed(2);
      const delay = (Math.random() * 0.25).toFixed(2);

      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
      el.style.setProperty('--r', `${rotate}deg`);
      el.style.setProperty('--s', scale);
      el.style.animationDelay = `${delay}s`;

      burst.appendChild(el);
    }

    window.setTimeout(() => {
      burst.innerHTML = '';
    }, REDIRECT_DELAY_MS);
  }

  // ---------------------------------------------------------
  // FUNDO: aurora animada + estrelas + corações flutuantes leves
  // ---------------------------------------------------------
  function initBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];
    let hearts = [];

    function resize() {
      width = canvas.width = stage.clientWidth * devicePixelRatio;
      height = canvas.height = stage.clientHeight * devicePixelRatio;
      canvas.style.width = `${stage.clientWidth}px`;
      canvas.style.height = `${stage.clientHeight}px`;
    }

    function createStars() {
      const count = Math.floor((width * height) / 9000000 * 140) + 60;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 * devicePixelRatio + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
      }));
    }

    function createHearts() {
      const count = 14;
      hearts = Array.from({ length: count }, () => spawnHeart());
    }

    function spawnHeart() {
      return {
        x: Math.random() * width,
        y: height + Math.random() * height,
        size: (10 + Math.random() * 18) * devicePixelRatio,
        speed: (0.15 + Math.random() * 0.35) * devicePixelRatio,
        drift: (Math.random() - 0.5) * 0.4,
        opacity: 0.08 + Math.random() * 0.22,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.01,
      };
    }

    function drawHeart(h) {
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(h.rotation);
      ctx.globalAlpha = h.opacity;
      ctx.fillStyle = '#f2b8c6';
      const s = h.size;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.6, s * 0.5, 0, s * 1.4);
      ctx.bezierCurveTo(s * 1.6, s * 0.5, s, -s * 0.6, 0, s * 0.3);
      ctx.fill();
      ctx.restore();
    }

    let t = 0;
    function tick() {
      t += 0.006;
      ctx.clearRect(0, 0, width, height);

      // estrelas cintilantes
      stars.forEach((star) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * star.speed + star.phase);
        ctx.beginPath();
        ctx.globalAlpha = 0.25 + twinkle * 0.6;
        ctx.fillStyle = '#fdf6ec';
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // corações flutuantes suaves
      hearts.forEach((h) => {
        h.y -= h.speed;
        h.x += h.drift;
        h.rotation += h.spin;
        if (h.y < -40) Object.assign(h, spawnHeart(), { y: height + 40 });
        drawHeart(h);
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }

    resize();
    createStars();
    createHearts();
    tick();

    window.addEventListener('resize', () => {
      resize();
      createStars();
    });
  }
})();
