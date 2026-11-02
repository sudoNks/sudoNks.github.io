(() => {
  const lienzo = document.getElementById('flor');
  if (!lienzo || typeof FLOR_PUNTOS === 'undefined') return;
  const ctx = lienzo.getContext('2d');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const brillo = (paradas) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [pos, rgb, a] of paradas) r.addColorStop(pos, `rgba(${rgb},${a})`);
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    return c;
  };

  const interior = brillo([[0, '255,236,238', 1], [0.12, '255,96,110', 1], [0.3, '214,22,52', 0.5], [0.6, '150,8,36', 0.12], [1, '110,0,26', 0]]);
  const orilla = brillo([[0, '255,255,255', 1], [0.14, '255,170,180', 1], [0.32, '240,52,76', 0.55], [0.65, '186,16,46', 0.12], [1, '140,0,34', 0]]);

  const chico = window.innerWidth < 700;
  const puntos = FLOR_PUNTOS.filter((_, i) => !chico || i % 2 === 0).map(([x, y, t]) => ({
    x, y, t,
    sx: Math.random() * 1.4 - 0.7,
    sy: Math.random() * 0.6 + 0.35,
    fase: Math.random() * Math.PI * 2,
    retraso: Math.random() * 1.1,
    dx: 0,
    dy: 0,
  }));

  const raton = { x: -9999, y: -9999 };
  let ancho = 0;
  let alto = 0;
  let dpr = 1;
  let escala = 0;
  let cx = 0;
  let cy = 0;
  let inicio = null;
  let corriendo = false;

  const frena = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : 1 - (1 - v) ** 3);

  function medir() {
    const caja = lienzo.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = caja.width;
    alto = caja.height;
    lienzo.width = Math.round(ancho * dpr);
    lienzo.height = Math.round(alto * dpr);
    escala = Math.min(ancho * 0.98, 1250);
    cx = ancho * 0.5;
    cy = alto - escala * 0.24;
  }

  function dibujar(ahora) {
    const t = inicio === null || quieto ? 99 : (ahora - inicio) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalCompositeOperation = 'lighter';
    const respira = 1 + Math.sin(t * 0.6) * 0.01;
    const tam = escala / 110;
    for (const p of puntos) {
      const llegada = frena((t - p.retraso) / 2.4);
      const tx = cx + p.x * escala * respira;
      const ty = cy + p.y * escala * respira;
      const ox = cx + p.sx * ancho;
      const oy = alto + p.sy * alto * 0.6;
      let x = ox + (tx - ox) * llegada;
      let y = oy + (ty - oy) * llegada;
      if (!quieto) {
        x += Math.sin(t * 0.7 + p.fase) * tam * 0.18;
        y += Math.cos(t * 0.5 + p.fase) * tam * 0.18;
      }
      let ex = 0;
      let ey = 0;
      const vx = x - raton.x;
      const vy = y - raton.y;
      const radio = escala * 0.14;
      const d2 = vx * vx + vy * vy;
      if (!quieto && d2 < radio * radio) {
        const d = Math.sqrt(d2) || 1;
        const fuerza = (1 - d / radio) * escala * 0.03;
        ex = (vx / d) * fuerza;
        ey = (vy / d) * fuerza;
      }
      p.dx += (ex - p.dx) * 0.1;
      p.dy += (ey - p.dy) * 0.1;
      x += p.dx;
      y += p.dy;
      const titila = quieto ? 0.85 : 0.62 + 0.38 * Math.sin(t * 1.8 + p.fase * 3);
      const lado = p.t ? tam * 1.15 : tam * 1.6;
      ctx.globalAlpha = (p.t ? 0.8 : 0.34) * titila * Math.min(1, llegada * 1.3);
      ctx.drawImage(p.t ? orilla : interior, x - lado / 2, y - lado / 2, lado, lado);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (corriendo) requestAnimationFrame(dibujar);
  }

  function arrancar() {
    if (corriendo) return;
    if (inicio === null) inicio = performance.now();
    if (quieto) {
      dibujar(performance.now());
      return;
    }
    corriendo = true;
    requestAnimationFrame(dibujar);
  }

  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) arrancar();
      else corriendo = false;
    }
  }, { threshold: 0.05 });

  window.addEventListener('pointermove', (e) => {
    const caja = lienzo.getBoundingClientRect();
    raton.x = e.clientX - caja.left;
    raton.y = e.clientY - caja.top;
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    raton.x = raton.y = -9999;
  });

  window.addEventListener('resize', () => {
    medir();
    if (quieto || !corriendo) dibujar(performance.now());
  });

  medir();
  vigia.observe(lienzo);
})();
