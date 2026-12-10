import { useEffect, useRef } from 'react';

/**
 * Subtle geometric line-grid & cursor-glow canvas inspired by scrollshaders.com.
 * Auto-pauses when offscreen or tab is hidden.
 */
export default function MeshCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let isVisible = true;
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', onMouseMove);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let tick = 0;
    const cell = 36;

    const render = () => {
      if (isVisible && document.visibilityState === 'visible') {
        tick += 0.014;
        ctx.clearRect(0, 0, width, height);

        const cols = Math.ceil(width / cell) + 1;
        const rows = Math.ceil(height / cell) + 1;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cell;
            const y = r * cell;
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const boost = Math.max(0, 1 - dist / 180);
            const pulse = Math.sin(c * 0.3 + tick) * Math.cos(r * 0.3 + tick) * 0.5 + 0.5;

            ctx.fillStyle =
              boost > 0.1
                ? `rgba(245, 158, 11, ${(0.12 + boost * 0.48).toFixed(3)})`
                : `rgba(255, 255, 255, ${(0.05 + pulse * 0.04).toFixed(3)})`;
            ctx.fillRect(x - 1, y - 1, 2 + boost * 2, 2 + boost * 2);
          }
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
