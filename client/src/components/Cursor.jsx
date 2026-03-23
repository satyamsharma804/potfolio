import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef    = useRef(null);
  const ringRef   = useRef(null);
  const mouse     = useRef({ x: -200, y: -200 });
  const ringPos   = useRef({ x: -200, y: -200 });
  const rafId     = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    /* ── 1. Track mouse, move dot instantly ── */
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      dot.style.left = (e.clientX - 7) + 'px';
      dot.style.top  = (e.clientY - 7) + 'px';
    };
    window.addEventListener('mousemove', onMove);

    /* ── 2. Smooth ring follow ── */
    const animate = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.12;
      ring.style.left = (ringPos.current.x - 20) + 'px';
      ring.style.top  = (ringPos.current.y - 20) + 'px';
      rafId.current = requestAnimationFrame(animate);
    };
    animate();

    /* ── 3. Hover effects ── */
    const grow = (e) => {
      if (e.target.closest('a,button,input,textarea,.card-hover')) {
        dot.style.width      = '20px';
        dot.style.height     = '20px';
        dot.style.background = '#7c6fff';
        dot.style.boxShadow  = '0 0 20px #7c6fff, 0 0 40px rgba(124,111,255,.6)';
        ring.style.width       = '54px';
        ring.style.height      = '54px';
        ring.style.borderColor = 'rgba(124,111,255,.8)';
      }
    };
    const shrink = (e) => {
      if (e.target.closest('a,button,input,textarea,.card-hover')) {
        dot.style.width      = '14px';
        dot.style.height     = '14px';
        dot.style.background = '#00e5ff';
        dot.style.boxShadow  = '0 0 14px #00e5ff, 0 0 30px rgba(0,229,255,.5)';
        ring.style.width       = '40px';
        ring.style.height      = '40px';
        ring.style.borderColor = 'rgba(0,229,255,.6)';
      }
    };
    document.addEventListener('mouseover', grow);
    document.addEventListener('mouseout',  shrink);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', grow);
      document.removeEventListener('mouseout',  shrink);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      {/* Glowing cyan dot */}
      <div ref={dotRef} style={{
        position:     'fixed',
        width:        14,
        height:       14,
        borderRadius: '50%',
        background:   '#00e5ff',
        boxShadow:    '0 0 14px #00e5ff, 0 0 30px rgba(0,229,255,.5)',
        pointerEvents:'none',
        zIndex:       2147483647,
        left:         -200,
        top:          -200,
        transition:   'width .15s, height .15s, background .15s, box-shadow .15s',
      }} />

      {/* Outer ring */}
      <div ref={ringRef} style={{
        position:     'fixed',
        width:        40,
        height:       40,
        borderRadius: '50%',
        border:       '2px solid rgba(0,229,255,.6)',
        pointerEvents:'none',
        zIndex:       2147483646,
        left:         -200,
        top:          -200,
        transition:   'width .2s, height .2s, border-color .2s',
      }} />
    </>
  );
}
