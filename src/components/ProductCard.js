import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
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
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({
  product,
  isCompared = false,
  onToggleCompare,
  onQuickInspect,
}) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const mrp = product.mrp || Math.round(product.price * 1.18);
  const discount = product.discountPercentage || Math.max(5, Math.round(((mrp - product.price) / mrp) * 100));
  const emiPerMonth = Math.max(199, Math.round(product.price / 6));

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
    setSnackbarOpen(true);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    addToCart(product);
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
        {/* Top image container */}
        <Box
          sx={{
            position: 'relative',
            height: 200,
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
              setIsWishlisted((prev) => !prev);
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
            {isWishlisted ? (
              <Favorite sx={{ fontSize: 16, color: '#C85A17' }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: 16, color: '#57534E' }} />
            )}
          </IconButton>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 2, pb: 1 }}>
          <Typography
            variant="caption"
            sx={{ color: '#57534E', fontWeight: 600, display: 'block', mb: 0.3 }}
          >
            {product.brand || 'U-GAUR Assured'} · {product.category}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: '#1B1917',
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.6em',
            }}
          >
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.75 }}>
            <Rating value={Number(product.rating) || 4.5} precision={0.1} readOnly size="small" />
            <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600 }} className="tabular-nums">
              ({product.rating || 4.5})
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 1.25 }} className="tabular-nums">
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
              ₹{Number(product.price).toLocaleString('en-IN')}
            </Typography>
            <Typography variant="caption" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
              ₹{mrp.toLocaleString('en-IN')}
            </Typography>
          </Box>

          <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 600, display: 'block', mt: 0.25 }}>
            No-Cost EMI from ₹{emiPerMonth.toLocaleString('en-IN')}/mo · Free delivery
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
            Cart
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
            Buy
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
