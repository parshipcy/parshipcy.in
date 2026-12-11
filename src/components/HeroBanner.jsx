import { useEffect, useRef } from 'react';

const CELL = 14;
const RIPPLE_MS = 900;

export function HeroBanner() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999, on: false };
    const ripples = [];
    let raf = 0;
    let width = 0;
    let height = 0;
    let dotRgb = '232, 232, 232';

    const syncDotColor = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--hero-dot')
        .trim();
      if (raw) dotRgb = raw;
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pointFromEvent = (event) => {
      const rect = wrap.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onMove = (event) => {
      const p = pointFromEvent(event);
      mouse.x = p.x;
      mouse.y = p.y;
      mouse.on = true;
    };

    const onLeave = () => {
      mouse.on = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onClick = (event) => {
      const p = pointFromEvent(event);
      ripples.push({ x: p.x, y: p.y, t: performance.now() });
      if (ripples.length > 6) ripples.shift();
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      while (ripples.length && now - ripples[0].t > RIPPLE_MS) {
        ripples.shift();
      }

      const cols = Math.ceil(width / CELL) + 1;
      const rows = Math.ceil(height / CELL) + 1;

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x = col * CELL + CELL / 2;
          const y = row * CELL + CELL / 2;
          let glow = 0;

          if (mouse.on) {
            const dist = Math.hypot(x - mouse.x, y - mouse.y);
            glow = Math.max(glow, 1 - dist / 88);
          }

          for (const ripple of ripples) {
            const elapsed = now - ripple.t;
            const radius = elapsed * 0.42;
            const ring = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - radius);
            const fade = 1 - elapsed / RIPPLE_MS;
            glow = Math.max(glow, Math.max(0, 1 - ring / 16) * fade);
          }

          const size = 2.2 + glow * 3.4;
          const alpha = 0.16 + glow * 0.82;
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha})`;
          const left = x - size / 2;
          const top = y - size / 2;
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(left, top, size, size, 1);
          } else {
            ctx.rect(left, top, size, size);
          }
          ctx.fill();
        }
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    syncDotColor();
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onClick);
    window.addEventListener('resize', resize);

    const themeObserver = new MutationObserver(() => {
      syncDotColor();
      if (reduced) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    if (reduced) {
      draw(performance.now());
      cancelAnimationFrame(raf);
      return () => {
        themeObserver.disconnect();
        wrap.removeEventListener('pointermove', onMove);
        wrap.removeEventListener('pointerleave', onLeave);
        wrap.removeEventListener('pointerdown', onClick);
        window.removeEventListener('resize', resize);
      };
    }

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onClick);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="hero-stage" aria-label="Interactive banner">
      <div className="hero-banner" ref={wrapRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
    </section>
  );
}
