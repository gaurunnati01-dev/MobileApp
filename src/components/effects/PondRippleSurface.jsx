import React, { useState, useRef, useCallback } from 'react';
import { Box } from '@mui/material';

export default function PondRippleSurface({ children, sx = {} }) {
  const [ripples, setRipples] = useState([]);
  const lastHoverAt = useRef(0);
  const counterRef = useRef(0);

  const spawnRipple = useCallback((clientX, clientY, target, size = 130) => {
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = ++counterRef.current;

    setRipples((prev) => [...prev.slice(-7), { id, x, y, size }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 1350);
  }, []);

  const handleMouseMove = (e) => {
    const now = Date.now();
    if (now - lastHoverAt.current < 190) return;
    lastHoverAt.current = now;
    spawnRipple(e.clientX, e.clientY, e.currentTarget, 110);
  };

  const handleClick = (e) => {
    spawnRipple(e.clientX, e.clientY, e.currentTarget, 165);
  };

  return (
    <Box
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        ...sx,
      }}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pond-ripple-ring"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            zIndex: 1,
          }}
        />
      ))}
      <Box sx={{ position: 'relative', zIndex: 2 }}>{children}</Box>
    </Box>
  );
}
