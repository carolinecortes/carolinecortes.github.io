/**
 * Fundo ambiente: uma "rede de precedentes", com pontos que se deslocam
 * muito lentamente e se ligam por fios quase transparentes quando se
 * aproximam. Sem interação com o mouse, com taxa de quadros reduzida e
 * pausa automática quando a aba fica oculta.
 * Em "prefers-reduced-motion", desenha um único quadro estático.
 */
const canvas = document.getElementById('ambient');

if (canvas) {
  const ctx = canvas.getContext('2d');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const INK = '21, 32, 51';
  const BRASS = '125, 95, 44';
  const LINK_DISTANCE = 190; // px
  const SPEED = [2.5, 6]; // px por segundo: deslocamento quase imperceptível
  const FRAME_MS = 1000 / 30;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let frame = 0;
  let last = 0;

  const rand = (min, max) => min + Math.random() * (max - min);

  const build = () => {
    const count = Math.round(Math.min(34, Math.max(14, (width * height) / 45000)));
    nodes = Array.from({ length: count }, () => {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(SPEED[0], SPEED[1]);
      return {
        x: rand(0, width),
        y: rand(0, height),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: rand(1.4, 2.4),
        tone: Math.random() < 0.2 ? BRASS : INK
      };
    });
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= LINK_DISTANCE) continue;
        const alpha = (1 - dist / LINK_DISTANCE) * 0.085;
        ctx.strokeStyle = `rgba(${INK}, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    nodes.forEach((n) => {
      ctx.fillStyle = `rgba(${n.tone}, ${n.tone === BRASS ? 0.22 : 0.15})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const step = (now) => {
    frame = requestAnimationFrame(step);
    if (now - last < FRAME_MS) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;

    const margin = 20;
    nodes.forEach((n) => {
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      if (n.x < -margin) n.x = width + margin;
      else if (n.x > width + margin) n.x = -margin;
      if (n.y < -margin) n.y = height + margin;
      else if (n.y > height + margin) n.y = -margin;
    });
    draw();
  };

  const start = () => {
    if (frame || motion.matches || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 150);
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  motion.addEventListener('change', () => {
    stop();
    draw();
    start();
  });

  resize();
  start();
}
