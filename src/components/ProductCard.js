import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Radio,
  RadioGroup,
  Divider,
  Badge,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  FlashOn,
  AddShoppingCart,
  Close,
  LocalShipping,
  Security,
  BatteryFull,
  CameraAlt,
  Memory,
  Storage,
  Speed,
  PhoneAndroid,
  CreditCard,
  AccountBalanceWallet,
  LocalAtm,
  Headphones,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setSnackbarMessage(`${product.name} added to cart!`);
    setSnackbarOpen(true);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    setPaymentDialogOpen(true);
  };

  const handlePaymentConfirm = () => {
    if (selectedPayment) {
      addToCart(product);
      setPaymentDialogOpen(false);
      navigate('/checkout', { 
        state: { 
          selectedPayment,
          product: product 
        } 
      });
    }
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    setSnackbarMessage(
      isWishlisted 
        ? `${product.name} removed from wishlist` 
        : `${product.name} added to wishlist!`
    );
    setSnackbarOpen(true);
  };

  const handleProductClick = () => {
    navigate(`/product/${product._id}`);
  };

  const handleClosePaymentDialog = () => {
    setPaymentDialogOpen(false);
    setSelectedPayment('');
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const paymentOptions = [
    { 
      value: 'upi', 
      label: 'UPI Payment', 
      icon: <PhoneAndroid />, 
      description: 'Pay using UPI apps' 
    },
    { 
      value: 'credit_card', 
      label: 'Credit/Debit Card', 
      icon: <CreditCard />, 
      description: 'Visa, Mastercard, RuPay' 
    },
    { 
      value: 'paytm', 
      label: 'Paytm Wallet', 
      icon: <AccountBalanceWallet />, 
      description: 'Pay using Paytm' 
    },
    { 
      value: 'cod', 
      label: 'Cash on Delivery', 
      icon: <LocalAtm />, 
      description: 'Pay when delivered' 
    },
  ];

  // Feature icons mapping
  const getFeatureIcon = (feature) => {
    const featureIcons = {
      'battery': <BatteryFull sx={{ fontSize: 16 }} />,
      'camera': <CameraAlt sx={{ fontSize: 16 }} />,
      'memory': <Memory sx={{ fontSize: 16 }} />,
      'storage': <Storage sx={{ fontSize: 16 }} />,
      'speed': <Speed sx={{ fontSize: 16 }} />,
      'performance': <Speed sx={{ fontSize: 16 }} />,
      'display': <PhoneAndroid sx={{ fontSize: 16 }} />,
      'ai': <Speed sx={{ fontSize: 16 }} />,
      'noise': <Headphones sx={{ fontSize: 16 }} />,
      'touch': <PhoneAndroid sx={{ fontSize: 16 }} />,
      'cancellation': <Headphones sx={{ fontSize: 16 }} />,
      'audio': <Headphones sx={{ fontSize: 16 }} />,
    };

    const featureKey = feature.toLowerCase();
    for (const [key, icon] of Object.entries(featureIcons)) {
      if (featureKey.includes(key)) {
        return icon;
      }
    }
    return <Speed sx={{ fontSize: 16 }} />;
  };

  // Fallback images for different categories
  const getFallbackImage = (category) => {
    const fallbackImages = {
      'Smartphones': 'https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Smartphone',
      'Smart Watches': 'https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=Smart+Watch',
      'Wireless Earbuds': 'https://via.placeholder.com/300x200/9013FE/FFFFFF?text=Wireless+Earbuds',
      'Power Banks': 'https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Power+Bank',
      'Headphones': 'https://via.placeholder.com/300x200/7ED321/FFFFFF?text=Headphones',
    };
    return fallbackImages[category] || 'https://via.placeholder.com/300x200/666666/FFFFFF?text=Product+Image';
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.98 }}
      >
        <Card 
          sx={{ 
            maxWidth: 350, 
            width: '100%',
            m: 'auto', 
            bgcolor: 'white',
            borderRadius: 3,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0',
            cursor: 'pointer',
            '&:hover': {
              boxShadow: '0 8px 25px rgba(255,107,53,0.15)',
              borderColor: '#ff6b35'
            }
          }}
          onClick={handleProductClick}
        >
          {/* Product Image */}
          <Box sx={{ position: 'relative' }}>
            <CardMedia
              component="img"
              height="200"
              image={product.images?.[0] || getFallbackImage(product.category)}
              alt={product.name}
              sx={{ 
                objectFit: 'contain', 
                p: 2,
                bgcolor: '#f8f9fa',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                }
              }}
              onError={(e) => {
                e.target.src = getFallbackImage(product.category);
              }}
            />
            
            {/* Discount Badge */}
            {product.discount > 0 && (
              <Chip
                icon={<FlashOn sx={{ fontSize: 16 }} />}
                label={`${product.discount}% OFF`}
                color="error"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  bgcolor: '#ff6b35'
                }}
              />
            )}
            
            {/* Stock Status */}
            <Chip
              label={product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
              color={product.stock > 0 ? 'success' : 'error'}
              size="small"
              variant="filled"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                fontWeight: 'bold',
                fontSize: '0.7rem'
              }}
            />
            
            {/* Wishlist Button */}
            <IconButton
              sx={{
                position: 'absolute',
                bottom: 12,
                right: 12,
                bgcolor: 'rgba(255,255,255,0.9)',
                '&:hover': { 
                  bgcolor: 'white',
                  transform: 'scale(1.1)'
                },
                transition: 'all 0.2s ease'
              }}
              onClick={handleWishlist}
            >
              <Badge color="error" variant="dot" invisible={!isWishlisted}>
                {isWishlisted ? (
                  <Favorite color="error" />
                ) : (
                  <FavoriteBorder />
                )}
              </Badge>
            </IconButton>
          </Box>

          <CardContent sx={{ p: 2, pb: 1 }}>
            {/* Brand */}
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
              {product.brand}
            </Typography>
            
            {/* Product Name */}
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: 'bold',
                fontSize: '1rem',
                lineHeight: 1.3,
                height: '2.6em',
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                color: '#212121',
                mb: 1
              }}
            >
              {product.name}
            </Typography>
            
            {/* Rating */}
            <Box sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
              <Rating 
                value={product.rating} 
                readOnly 
                size="small" 
                precision={0.1}
              />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.rating})
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                • {product.reviews?.length || 0} reviews
              </Typography>
            </Box>

            {/* Price */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
              <Typography variant="h6" color="#212121" sx={{ fontWeight: 'bold' }}>
                ₹{product.price.toLocaleString()}
              </Typography>
              {product.originalPrice > product.price && (
                <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString()}
                </Typography>
              )}
              {product.discount > 0 && (
                <Chip
                  label={`Save ₹${(product.originalPrice - product.price).toLocaleString()}`}
                  color="success"
                  size="small"
                  variant="outlined"
                  sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}
                />
              )}
            </Box>

            {/* Key Features with Icons */}
            <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {product.features?.slice(0, 2).map((feature, index) => (
                <Chip
                  key={index}
                  icon={getFeatureIcon(feature)}
                  label={feature}
                  size="small"
                  variant="outlined"
                  sx={{ 
                    fontSize: '0.7rem',
                    '& .MuiChip-icon': { marginLeft: '8px' }
                  }}
                />
              ))}
            </Box>

            {/* Delivery Info */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
              <LocalShipping sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="caption" color="success.main">
                Free delivery
              </Typography>
              <Security sx={{ fontSize: 16, color: 'info.main', ml: 1 }} />
              <Typography variant="caption" color="info.main">
                {product.warranty || '1Y warranty'}
              </Typography>
            </Box>
          </CardContent>

          <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<AddShoppingCart />}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              sx={{
                borderRadius: 2,
                fontWeight: 'bold',
                borderColor: '#ff6b35',
                color: '#ff6b35',
                '&:hover': {
                  borderColor: '#ff6b35',
                  bgcolor: 'rgba(255, 107, 53, 0.04)',
                  transform: 'translateY(-1px)'
                },
                '&:disabled': {
                  borderColor: '#e0e0e0',
                  color: '#e0e0e0'
                },
                transition: 'all 0.2s ease'
              }}
            >
              {product.stock === 0 ? 'Out of Stock' : 'ADD TO CART'}
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              startIcon={<FlashOn />}
              sx={{
                borderRadius: 2,
                fontWeight: 'bold',
                bgcolor: '#ff6b35',
                '&:hover': { 
                  bgcolor: '#e55a2b',
                  transform: 'translateY(-1px)'
                },
                '&:disabled': {
                  bgcolor: '#e0e0e0'
                },
                transition: 'all 0.2s ease'
              }}
            >
              BUY NOW
            </Button>
          </CardActions>
        </Card>
      </motion.div>

      {/* Payment Options Dialog */}
      <Dialog 
        open={paymentDialogOpen} 
        onClose={handleClosePaymentDialog}
        maxWidth="sm"
        fullWidth
        fullScreen={isMobile}
        PaperProps={{
          sx: { 
            borderRadius: isMobile ? 0 : 3,
            minHeight: isMobile ? '100vh' : 'auto'
          }
        }}
      >
        <DialogTitle sx={{ 
          bgcolor: '#ff6b35', 
          color: 'white',
          position: 'relative',
          borderTopLeftRadius: isMobile ? 0 : 12,
          borderTopRightRadius: isMobile ? 0 : 12
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FlashOn />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Quick Checkout
              </Typography>
            </Box>
            <IconButton 
              onClick={handleClosePaymentDialog}
              sx={{ 
                color: 'white',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent sx={{ p: isMobile ? 2 : 3 }}>
          {/* Product Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, p: 2, bgcolor: '#f8f9fa', borderRadius: 2 }}>
            <img 
              src={product.images?.[0] || getFallbackImage(product.category)} 
              alt={product.name}
              style={{
                width: 60,
                height: 60,
                objectFit: 'contain',
                borderRadius: 8,
                border: '1px solid #e0e0e0'
              }}
              onError={(e) => {
                e.target.src = getFallbackImage(product.category);
              }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                {product.name}
              </Typography>
              <Typography variant="h6" color="#ff6b35" sx={{ fontWeight: 'bold', fontSize: isMobile ? '1rem' : '1.25rem' }}>
                ₹{product.price.toLocaleString()}
              </Typography>
            </Box>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', fontSize: isMobile ? '1.1rem' : '1.25rem' }}>
            Select Payment Method
          </Typography>
          
          <RadioGroup
            value={selectedPayment}
            onChange={(e) => setSelectedPayment(e.target.value)}
          >
            {paymentOptions.map((option) => (
              <Box 
                key={option.value} 
                sx={{ 
                  mb: 2,
                  p: 2,
                  borderRadius: 2,
                  border: selectedPayment === option.value ? '2px solid #ff6b35' : '1px solid #e0e0e0',
                  backgroundColor: selectedPayment === option.value ? 'rgba(255, 107, 53, 0.04)' : 'transparent',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: selectedPayment === option.value ? '#ff6b35' : '#bdbdbd',
                  }
                }}
              >
                <FormControlLabel
                  value={option.value}
                  control={<Radio color="primary" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ color: '#ff6b35' }}>
                        {option.icon}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                          {option.label}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: isMobile ? '0.8rem' : '0.875rem' }}>
                          {option.description}
                        </Typography>
                      </Box>
                    </Box>
                  }
                  sx={{ width: '100%', m: 0 }}
                />
              </Box>
            ))}
          </RadioGroup>

          {/* Security Badge */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Security sx={{ fontSize: 16, color: 'success.main' }} />
            <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
              100% Secure Payment • SSL Encrypted
            </Typography>
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: isMobile ? 2 : 3, gap: 2, flexDirection: isMobile ? 'column' : 'row' }}>
          <Button 
            onClick={handleClosePaymentDialog}
            variant="outlined"
            fullWidth={isMobile}
            sx={{ 
              borderRadius: 2,
              px: 3,
              order: isMobile ? 2 : 1
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handlePaymentConfirm}
            variant="contained"
            disabled={!selectedPayment}
            startIcon={<FlashOn />}
            fullWidth={isMobile}
            sx={{ 
              borderRadius: 2,
              px: 3,
              bgcolor: '#ff6b35',
              '&:hover': { bgcolor: '#e55a2b' },
              '&:disabled': {
                bgcolor: '#e0e0e0'
              },
              order: isMobile ? 1 : 2
            }}
          >
            Pay ₹{product.price.toLocaleString()}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity="success" 
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;