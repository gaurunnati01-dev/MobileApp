import React, { useState, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { getProductFallbackSvg } from '../../services/catalogApi';

export default function PhotoTrailStage({ items = [] }) {
  const [trails, setTrails] = useState([]);
  const lastSpawnAt = useRef(0);
  const idxRef = useRef(0);
  const idRef = useRef(0);

  const handleMouseMove = (e) => {
    if (!items.length) return;
    const now = Date.now();
    if (now - lastSpawnAt.current < 130) return;
    lastSpawnAt.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const item = items[idxRef.current % items.length];
    idxRef.current += 1;
    const id = ++idRef.current;

    setTrails((prev) => [...prev.slice(-6), { id, x, y, item, image: item.image, name: item.name }]);
    setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, 1050);
  };

  return (
    <Box
      onMouseMove={handleMouseMove}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#F3EDE2',
        border: '1px solid #E6DFD3',
        borderRadius: 3,
        px: { xs: 2.5, sm: 4 },
        py: { xs: 3, sm: 4 },
        minHeight: 150,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'flex-start', md: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        cursor: 'crosshair',
      }}
    >
      {trails.map((t) => (
        <Box
          key={t.id}
          className="photo-trail-item"
          sx={{
            left: t.x,
            top: t.y,
            width: 72,
            height: 72,
            bgcolor: '#FFFFFF',
            borderRadius: 2,
            p: 0.75,
            border: '1px solid #E6DFD3',
            boxShadow: '0 10px 24px rgba(27, 25, 23, 0.14)',
            zIndex: 1,
          }}
        >
          <img
            src={t.image}
            alt={t.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getProductFallbackSvg(t.item);
            }}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </Box>
      ))}

      <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 620 }}>
        <Typography
          variant="overline"
          sx={{ color: '#C85A17', fontWeight: 700, letterSpacing: '0.08em' }}
        >
          INTERACTIVE DISCOVERY STRIP · MOVE CURSOR FOR PHOTO TRAIL
        </Typography>
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, color: '#1B1917', letterSpacing: '-0.02em', mt: 0.5 }}
        >
          Transparent pricing, pincode SLA verification &amp; 1-click product comparisons.
        </Typography>
      </Box>

      <Typography
        variant="body2"
        sx={{
          position: 'relative',
          zIndex: 2,
          color: '#57534E',
          bgcolor: '#FFFFFF',
          border: '1px solid #E6DFD3',
          borderRadius: 2,
          px: 2,
          py: 1,
          fontWeight: 600,
        }}
      >
        GST Invoices · No-Cost EMI · 7-Day Returns
      </Typography>
    </Box>
  );
}
