import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  AddShoppingCart,
  FlashOn,
  CompareArrows,
  Star,
  Verified,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { getProductFallbackSvg } from '../services/catalogApi';

export default function ProductCard({
  product,
  isCompared = false,
  onToggleCompare,
  onQuickInspect,
}) {
  const { addToCart, toggleWishlist, isWishlisted, isInCart } = useCart();
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const wishlisted = isWishlisted(product._id);
  const inCart = isInCart(product._id);
  const mrp = product.mrp || Math.round(product.price * 1.18);
  const discount =
    product.discountPercentage || Math.max(5, Math.round(((mrp - product.price) / mrp) * 100));
  const emiPerMonth = Math.max(199, Math.round(product.price / 6));
  const defaultVariant = product.variants?.[0]?.label;
  const defaultColor = product.colors?.[0];

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart({ ...product, selectedVariant: defaultVariant, selectedColor: defaultColor }, 1);
    setSnackbarOpen(true);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    addToCart({ ...product, selectedVariant: defaultVariant, selectedColor: defaultColor }, 1);
    navigate('/checkout');
  };

  return (
    <>
      <Card
        elevation={0}
        onClick={() => (onQuickInspect ? onQuickInspect(product) : navigate(`/product/${product._id}`))}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#FFFFFF',
          border: '1px solid #E6DFD3',
          borderRadius: 2.5,
          cursor: 'pointer',
          transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: '#C85A17',
            boxShadow: '0 12px 28px rgba(27, 25, 23, 0.08)',
          },
        }}
      >
        {/* Top image container with automatic SVG fallback */}
        <Box
          sx={{
            position: 'relative',
            height: 205,
            bgcolor: '#FAF7F2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2,
            borderBottom: '1px solid #F0EAE0',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getProductFallbackSvg(product);
            }}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
          />
          <Chip
            label={`${discount}% OFF`}
            size="small"
            sx={{
              position: 'absolute',
              top: 10,
              left: 10,
              bgcolor: '#EAF4EE',
              color: '#1B5E3A',
              fontWeight: 700,
              fontSize: '0.68rem',
              height: 22,
            }}
          />
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            aria-label="Toggle wishlist"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: '#FFFFFF',
              border: '1px solid #E6DFD3',
            }}
          >
            {wishlisted ? (
              <Favorite sx={{ fontSize: 16, color: '#C85A17' }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: 16, color: '#57534E' }} />
            )}
          </IconButton>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 2, pb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.4, gap: 1 }}>
            <Typography variant="caption" noWrap sx={{ color: '#57534E', fontWeight: 600 }}>
              {product.brand || 'U-GAUR Assured'}
            </Typography>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.3, color: '#C85A17', flexShrink: 0 }}>
              <Verified sx={{ fontSize: 13 }} />
              <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.66rem' }}>
                Assured
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="subtitle1"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product._id}`);
            }}
            sx={{
              fontWeight: 700,
              color: '#1B1917',
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.6em',
              '&:hover': { color: '#C85A17' },
            }}
          >
            {product.name}
          </Typography>

          {/* Rating + Variants choice hint */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0.75, mt: 0.75 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.3,
                  bgcolor: '#1B5E3A',
                  color: '#FFFFFF',
                  px: 0.75,
                  py: 0.15,
                  borderRadius: 1,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}
                className="tabular-nums"
              >
                {product.rating || 4.5}
                <Star sx={{ fontSize: 11 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#78716C', fontWeight: 600 }}>
                ({(product.reviews?.length || 12) + 40})
              </Typography>
            </Box>

            {product.variants?.length > 1 && (
              <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600, fontSize: '0.68rem' }}>
                {product.variants.length} choices
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 1.15 }} className="tabular-nums">
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
              ₹{Number(product.price).toLocaleString('en-IN')}
            </Typography>
            <Typography variant="caption" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
              ₹{mrp.toLocaleString('en-IN')}
            </Typography>
            <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700 }}>
              {discount}% off
            </Typography>
          </Box>

          <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600, display: 'block', mt: 0.25 }}>
            No-Cost EMI ₹{emiPerMonth.toLocaleString('en-IN')}/mo · Free delivery
          </Typography>
        </CardContent>

        <CardActions sx={{ px: 2, pb: 2, pt: 0, gap: 1, flexWrap: 'wrap' }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddShoppingCart fontSize="small" />}
            onClick={handleAdd}
            sx={{
              flex: 1,
              bgcolor: '#C85A17',
              color: '#FFFFFF',
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#9E430E', boxShadow: 'none' },
            }}
          >
            Add
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<FlashOn fontSize="small" />}
            onClick={handleBuyNow}
            sx={{
              flex: 1,
              borderColor: '#D6CEC1',
              color: '#1B1917',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': { borderColor: '#1B1917', bgcolor: '#FAF7F2' },
            }}
          >
            Buy Now
          </Button>
          {onToggleCompare && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(product);
              }}
              aria-label="Compare product"
              sx={{
                border: '1px solid',
                borderColor: isCompared ? '#C85A17' : '#E6DFD3',
                bgcolor: isCompared ? '#FFF4ED' : '#FFFFFF',
                color: isCompared ? '#C85A17' : '#57534E',
              }}
            >
              <CompareArrows fontSize="small" />
            </IconButton>
          )}
        </CardActions>
      </Card>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2400}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)} sx={{ width: '100%' }}>
          Added {product.name} to U-GAUR cart
        </Alert>
      </Snackbar>
    </>
  );
}
