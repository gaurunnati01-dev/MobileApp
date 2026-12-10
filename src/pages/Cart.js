import React, { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  IconButton,
  Divider,
  TextField,
  Alert,
  Paper,
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCartCheckout,
  ArrowBack,
  RemoveShoppingCart,
  LocalOffer,
  BookmarkBorder,
  VerifiedUser,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { getProductFallbackSvg } from '../services/catalogApi';

const PROMO_CODES = {
  UGAUR10: { rate: 0.1, max: 2000, label: '10% Instant Discount (up to ₹2,000)' },
  FESTIVE15: { rate: 0.15, max: 3000, label: '15% Festive Offer (up to ₹3,000)' },
  FIRST50: { flat: 250, label: 'Flat ₹250 Welcome Savings' },
};

export default function Cart() {
  const {
    cartItems,
    savedForLater,
    updateQuantity,
    removeFromCart,
    moveToSavedForLater,
    moveToCartFromSaved,
    removeFromSaved,
    getCartTotal,
    clearCart,
    getCartItemsCount,
    getSavings,
  } = useCart();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const subtotal = getCartTotal();
  const mrpSavings = getSavings();
  const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 49;

  let couponDiscount = 0;
  if (appliedPromo) {
    if (appliedPromo.flat) couponDiscount = Math.min(appliedPromo.flat, subtotal);
    if (appliedPromo.rate) couponDiscount = Math.min(appliedPromo.max, Math.round(subtotal * appliedPromo.rate));
  }

  const payableTotal = Math.max(0, subtotal - couponDiscount + shipping);
  const totalItems = getCartItemsCount();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoError('');
    } else {
      setPromoError('Invalid coupon. Try UGAUR10, FESTIVE15, or FIRST50.');
    }
  };

  if (cartItems.length === 0 && savedForLater.length === 0) {
    return (
      <Box sx={{ bgcolor: '#FAF7F2', minHeight: '75vh', py: 10, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <RemoveShoppingCart sx={{ fontSize: 72, color: '#A8A29E', mb: 2 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Your U-GAUR Cart is Empty
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Explore live deals across smartphones, fashion, home essentials, and accessories.
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<ArrowBack />}
            onClick={() => navigate('/products')}
            sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 4 }}
          >
            Continue Shopping
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '85vh', py: 4 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1B1917' }}>
            Shopping Cart ({totalItems} items)
          </Typography>
          {cartItems.length > 0 && (
            <Button size="small" color="error" onClick={clearCart} sx={{ textTransform: 'none', fontWeight: 700 }}>
              Empty Cart
            </Button>
          )}
        </Box>

        <Grid container spacing={3}>
          {/* Left Cart Items + Saved For Later */}
          <Grid item xs={12} lg={8}>
            {subtotal > 0 && subtotal < 499 && (
              <Paper elevation={0} sx={{ p: 2, mb: 2.5, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
                  Add ₹{(499 - subtotal).toLocaleString('en-IN')} more for FREE Hub Delivery!
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(100, (subtotal / 499) * 100)}
                  sx={{ height: 8, borderRadius: 4, bgcolor: '#F3EDE2', '& .MuiLinearProgress-bar': { bgcolor: '#1B5E3A' } }}
                />
              </Paper>
            )}

            {cartItems.map((item) => (
              <Card
                key={item._id}
                elevation={0}
                sx={{ mb: 2, border: '1px solid #E6DFD3', borderRadius: 2.5, bgcolor: '#FFFFFF' }}
              >
                <CardContent sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5, alignItems: { sm: 'center' } }}>
                  <Box
                    onClick={() => navigate(`/product/${item._id}`)}
                    sx={{
                      width: 110,
                      height: 110,
                      bgcolor: '#FAF7F2',
                      borderRadius: 2,
                      p: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getProductFallbackSvg(item);
                      }}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    />
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600 }}>
                      {item.brand || 'U-GAUR Assured'}
                      {item.selectedVariant ? ` · ${item.selectedVariant}` : ''}
                      {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                    </Typography>
                    <Typography
                      variant="h6"
                      onClick={() => navigate(`/product/${item._id}`)}
                      sx={{ fontWeight: 700, cursor: 'pointer', '&:hover': { color: '#C85A17' } }}
                    >
                      {item.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700, display: 'block', mb: 1 }}>
                      In Stock · Eligible for Free Delivery
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mt: 1 }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #D6CEC1', borderRadius: 1.5 }}>
                        <IconButton size="small" onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                          <Remove fontSize="small" />
                        </IconButton>
                        <Typography sx={{ px: 1.5, fontWeight: 700 }} className="tabular-nums">
                          {item.quantity}
                        </Typography>
                        <IconButton size="small" onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                          <Add fontSize="small" />
                        </IconButton>
                      </Box>

                      <Button
                        size="small"
                        startIcon={<BookmarkBorder fontSize="small" />}
                        onClick={() => moveToSavedForLater(item)}
                        sx={{ textTransform: 'none', color: '#57534E', fontWeight: 600 }}
                      >
                        Save for later
                      </Button>

                      <Button
                        size="small"
                        color="error"
                        startIcon={<Delete fontSize="small" />}
                        onClick={() => removeFromCart(item._id)}
                        sx={{ textTransform: 'none', fontWeight: 600 }}
                      >
                        Remove
                      </Button>
                    </Box>
                  </Box>

                  <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }} className="tabular-nums">
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </Typography>
                    {item.mrp > item.price && (
                      <Typography variant="caption" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
                        ₹{(item.mrp * item.quantity).toLocaleString('en-IN')}
                      </Typography>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}

            {/* Save For Later List */}
            {savedForLater.length > 0 && (
              <Paper elevation={0} sx={{ p: 2.5, mt: 3, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Saved for Later ({savedForLater.length})
                </Typography>
                {savedForLater.map((item) => (
                  <Box key={item._id} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.25, borderTop: '1px solid #F0EAE0' }}>
                    <img src={item.image} alt={item.name} style={{ width: 52, height: 52, objectFit: 'contain' }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.name}</Typography>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#1B5E3A' }}>
                        ₹{Number(item.price).toLocaleString('en-IN')}
                      </Typography>
                    </Box>
                    <Button size="small" variant="outlined" onClick={() => moveToCartFromSaved(item)} sx={{ textTransform: 'none', fontWeight: 700 }}>
                      Move to Cart
                    </Button>
                    <IconButton size="small" onClick={() => removeFromSaved(item._id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Paper>
            )}
          </Grid>

          {/* Right Summary + Promo Code */}
          <Grid item xs={12} lg={4}>
            <Paper
              elevation={0}
              sx={{ p: 3, border: '1px solid #E6DFD3', borderRadius: 3, bgcolor: '#FFFFFF', position: 'sticky', top: 112 }}
            >
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                Price Details
              </Typography>

              <Box component="form" onSubmit={handleApplyPromo} sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Promo code (e.g. UGAUR10)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <Button type="submit" variant="outlined" sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#C85A17', color: '#C85A17' }}>
                  Apply
                </Button>
              </Box>
              {promoError && <Alert severity="warning" sx={{ mb: 1.5, py: 0.25 }}>{promoError}</Alert>}
              {appliedPromo && (
                <Alert
                  severity="success"
                  onClose={() => setAppliedPromo(null)}
                  icon={<LocalOffer fontSize="small" />}
                  sx={{ mb: 1.5, py: 0.25 }}
                >
                  <strong>{appliedPromo.code}:</strong> {appliedPromo.label}
                </Alert>
              )}

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }} className="tabular-nums">
                <Typography variant="body2">Subtotal ({totalItems} items)</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>₹{subtotal.toLocaleString('en-IN')}</Typography>
              </Box>
              {couponDiscount > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, color: '#1B5E3A' }} className="tabular-nums">
                  <Typography variant="body2">Coupon Discount ({appliedPromo.code})</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>−₹{couponDiscount.toLocaleString('en-IN')}</Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }} className="tabular-nums">
                <Typography variant="body2">Delivery Charges</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: shipping === 0 ? '#1B5E3A' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </Typography>
              </Box>

              <Divider sx={{ my: 1.5 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }} className="tabular-nums">
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Total Payable</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#C85A17' }}>
                  ₹{payableTotal.toLocaleString('en-IN')}
                </Typography>
              </Box>

              {(mrpSavings + couponDiscount) > 0 && (
                <Alert severity="success" sx={{ mb: 2, py: 0.4 }}>
                  You save ₹{(mrpSavings + couponDiscount).toLocaleString('en-IN')} on this order!
                </Alert>
              )}

              <Button
                fullWidth
                size="large"
                variant="contained"
                disabled={cartItems.length === 0}
                startIcon={<ShoppingCartCheckout />}
                onClick={() => navigate('/checkout', { state: { couponDiscount, appliedPromoCode: appliedPromo?.code } })}
                sx={{
                  bgcolor: '#C85A17',
                  fontWeight: 700,
                  textTransform: 'none',
                  py: 1.4,
                  '&:hover': { bgcolor: '#9E430E' },
                }}
              >
                Proceed to Checkout
              </Button>

              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.75, mt: 2, color: '#57534E' }}>
                <VerifiedUser sx={{ fontSize: 16, color: '#1B5E3A' }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  Safe and Secure Payments · 100% Authentic
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
