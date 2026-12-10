import { useEffect, useRef } from 'react';

/**
 * Tactile warm-paper dot matrix canvas that subtly responds to cursor proximity.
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
    const cell = 32;

    const render = () => {
      if (isVisible && document.visibilityState === 'visible') {
        tick += 0.012;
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
            const boost = Math.max(0, 1 - dist / 160);
            const pulse = Math.sin(c * 0.28 + tick) * Math.cos(r * 0.28 + tick) * 0.5 + 0.5;

            ctx.fillStyle =
              boost > 0.1
                ? `rgba(194, 65, 12, ${(0.18 + boost * 0.45).toFixed(3)})`
                : `rgba(28, 25, 23, ${(0.07 + pulse * 0.04).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + boost * 1.4, 0, Math.PI * 2);
            ctx.fill();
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
