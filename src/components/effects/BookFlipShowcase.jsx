import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, IconButton, Chip } from '@mui/material';
import { ChevronLeft, ChevronRight, ShoppingBag } from '@mui/icons-material';
import { getProductFallbackSvg } from '../../services/catalogApi';

export default function BookFlipShowcase({ items = [], onAddToCart, onInspect }) {
  const pages = items.slice(0, 5);
  const [pageIndex, setPageIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);

  const flipTo = (nextIdx) => {
    if (!pages.length || flipping) return;
    setFlipping(true);
    setTimeout(() => {
      setPageIndex((nextIdx + pages.length) % pages.length);
      setFlipping(false);
    }, 280);
  };

  useEffect(() => {
    if (pages.length < 2) return undefined;
    const timer = setInterval(() => {
      setPageIndex((prev) => (prev + 1) % pages.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [pages.length]);

  const current = pages[pageIndex];
  if (!current) return null;

  return (
    <Box className="book-stage" sx={{ position: 'relative', width: '100%' }}>
      <Box
        className="book-leaf"
        sx={{
          bgcolor: '#FFFFFF',
          border: '1px solid #E6DFD3',
          borderRadius: 3,
          boxShadow: flipping
            ? '-16px 24px 48px rgba(27, 25, 23, 0.16)'
            : '0 14px 34px rgba(27, 25, 23, 0.08)',
          transform: flipping ? 'rotateY(-22deg) scale(0.985)' : 'rotateY(0deg) scale(1)',
          p: { xs: 2.5, sm: 3 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' },
          gap: 2.5,
          alignItems: 'center',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 12,
            bottom: 12,
            width: '5px',
            borderRadius: '0 4px 4px 0',
            bgcolor: '#E6DFD3',
          },
        }}
      >
        <Box
          onClick={() => onInspect?.(current)}
          sx={{
            height: 170,
            bgcolor: '#FAF7F2',
            borderRadius: 2,
            border: '1px solid #EFEAE1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 1.5,
            cursor: 'pointer',
          }}
        >
          <img
            key={current._id}
            src={current.image}
            alt={current.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getProductFallbackSvg(current);
            }}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
          />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Chip
              label={`Lookbook Page ${pageIndex + 1} / ${pages.length}`}
              size="small"
              sx={{
                bgcolor: '#EAF4EE',
                color: '#1B5E3A',
                fontWeight: 700,
                fontSize: '0.7rem',
              }}
            />
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <IconButton
                size="small"
                onClick={() => flipTo(pageIndex - 1)}
                aria-label="Previous lookbook page"
                sx={{ border: '1px solid #E6DFD3', bgcolor: '#FAF7F2' }}
              >
                <ChevronLeft fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => flipTo(pageIndex + 1)}
                aria-label="Next lookbook page"
                sx={{ border: '1px solid #E6DFD3', bgcolor: '#FAF7F2' }}
              >
                <ChevronRight fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600, letterSpacing: '0.04em' }}>
            {current.brand} · {current.category}
          </Typography>
          <Typography
            variant="h6"
            onClick={() => onInspect?.(current)}
            sx={{
              fontWeight: 700,
              color: '#1B1917',
              lineHeight: 1.25,
              mt: 0.4,
              mb: 1,
              cursor: 'pointer',
              letterSpacing: '-0.02em',
            }}
          >
            {current.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.2, mb: 1.5 }} className="tabular-nums">
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
              ₹{current.price.toLocaleString('en-IN')}
            </Typography>
            <Typography variant="body2" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
              ₹{current.mrp.toLocaleString('en-IN')}
            </Typography>
            <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700 }}>
              {current.discountPercentage}% OFF
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="contained"
              startIcon={<ShoppingBag fontSize="small" />}
              onClick={() => onAddToCart?.(current)}
              sx={{
                bgcolor: '#C85A17',
                color: '#FFFFFF',
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                boxShadow: 'none',
                '&:hover': { bgcolor: '#9E430E', boxShadow: 'none' },
              }}
            >
              Add to Cart
            </Button>
            <Button
              size="small"
              variant="outlined"
              onClick={() => flipTo(pageIndex + 1)}
              sx={{
                borderColor: '#D6CEC1',
                color: '#1B1917',
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                '&:hover': { borderColor: '#1B1917', bgcolor: '#FAF7F2' },
              }}
            >
              Flip Page →
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
