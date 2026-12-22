import { useEffect, useRef } from 'react';

/**
 * Demand-driven optical custom cursor for fine desktop pointers.
 * Runs requestAnimationFrame ONLY while moving/catching up, then goes idle
 * for zero wasted CPU/GPU frames at 144Hz. Zero React re-renders.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let rafId = null;

    const interactiveSelector =
      'a, button, input, textarea, [role="button"], [data-cursor="hover"]';

    const tick = () => {
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.22;
      ringY += dy * 0.22;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      // Stop loop once settled to eliminate idle frame work
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        isVisible = true;
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
      }
      scheduleTick();
    };

    const handlePointerOver = (e) => {
      if (e.target.closest?.(interactiveSelector)) {
        ring.classList.add('is-hovering');
      }
    };

    const handlePointerOut = (e) => {
      if (e.target.closest?.(interactiveSelector)) {
        ring.classList.remove('is-hovering');
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerout', handlePointerOut, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
