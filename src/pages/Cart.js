import React from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  Badge,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCartCheckout,
  ShoppingBag,
  LocalShipping,
  Security,
  ArrowBack,
  RemoveShoppingCart,
  Discount,
  Payment,
  CreditCard,
  PhoneAndroid,
  LocalAtm,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart, getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleQuickCheckout = (paymentMethod) => {
    navigate('/checkout', { state: { selectedPayment: paymentMethod } });
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 999 ? 0 : 50;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;
  const totalItems = getCartItemsCount(); // Fixed: using getCartItemsCount instead of getTotalItems

  const totalSavings = cartItems.reduce((sum, item) => {
    const savings = (item.originalPrice - item.price) * item.quantity;
    return sum + savings;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ maxWidth: 400, mx: 'auto' }}>
            <RemoveShoppingCart 
              sx={{ 
                fontSize: 80, 
                color: 'text.secondary', 
                mb: 2 
              }} 
            />
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Your Cart is Empty
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom sx={{ mb: 4 }}>
              Looks like you haven't added any items to your cart yet.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<ArrowBack />}
              onClick={handleContinueShopping}
              sx={{
                bgcolor: '#ff6b35',
                '&:hover': { bgcolor: '#e55a2b' },
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                borderRadius: 2,
              }}
            >
              Continue Shopping
            </Button>
          </Box>
        </motion.div>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Badge badgeContent={totalItems} color="primary" showZero>
          <ShoppingBag sx={{ fontSize: 40, color: '#ff6b35' }} />
        </Badge>
        <Typography variant="h3" component="h1" fontWeight="bold" color="#212121">
          Shopping Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Cart Items */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card sx={{ borderRadius: 3, boxShadow: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 0 }}>
                <TableContainer>
                  <Table>
                    <TableHead sx={{ bgcolor: 'primary.main' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'white' }}>
                          Product
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'white' }}>
                          Price
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'white' }}>
                          Quantity
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'white' }}>
                          Total
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem', color: 'white' }}>
                          Action
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {cartItems.map((item, index) => (
                        <motion.tr
                          key={item._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <TableRow sx={{ 
                            '&:hover': { bgcolor: 'action.hover' },
                            transition: 'background-color 0.2s'
                          }}>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <img
                                  src={item.images?.[0] || 'https://via.placeholder.com/80x80/e0e0e0/666666?text=No+Image'}
                                  alt={item.name}
                                  style={{ 
                                    width: 80, 
                                    height: 80, 
                                    objectFit: 'contain',
                                    borderRadius: 12,
                                    border: '1px solid #e0e0e0'
                                  }}
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/80x80/e0e0e0/666666?text=No+Image';
                                  }}
                                />
                                <Box>
                                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
                                    {item.name}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                    {item.brand}
                                  </Typography>
                                  {item.discount > 0 && (
                                    <Chip
                                      icon={<Discount sx={{ fontSize: 16 }} />}
                                      label={`Save ${item.discount}%`}
                                      color="success"
                                      size="small"
                                      sx={{ fontWeight: 'bold' }}
                                    />
                                  )}
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box>
                                <Typography variant="h6" color="primary.main" fontWeight="bold">
                                  ₹{item.price.toLocaleString()}
                                </Typography>
                                {item.originalPrice > item.price && (
                                  <Typography 
                                    variant="body2" 
                                    color="text.secondary" 
                                    sx={{ textDecoration: 'line-through' }}
                                  >
                                    ₹{item.originalPrice.toLocaleString()}
                                  </Typography>
                                )}
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <IconButton
                                  size="small"
                                  onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  sx={{ 
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '&:hover': { bgcolor: 'action.hover' },
                                    '&:disabled': { opacity: 0.5 }
                                  }}
                                >
                                  <Remove fontSize="small" />
                                </IconButton>
                                <Typography 
                                  sx={{ 
                                    minWidth: 40, 
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem'
                                  }}
                                >
                                  {item.quantity}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                  sx={{ 
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '&:hover': { bgcolor: 'action.hover' }
                                  }}
                                >
                                  <Add fontSize="small" />
                                </IconButton>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Typography variant="h6" color="primary.main" fontWeight="bold">
                                ₹{(item.price * item.quantity).toLocaleString()}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                ₹{item.price.toLocaleString()} each
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <IconButton
                                color="error"
                                onClick={() => removeFromCart(item._id)}
                                sx={{ 
                                  '&:hover': { 
                                    bgcolor: 'error.main',
                                    color: 'white'
                                  },
                                  transition: 'all 0.2s'
                                }}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBack />}
                onClick={handleContinueShopping}
                sx={{ 
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  flex: 1,
                  minWidth: 200
                }}
              >
                Continue Shopping
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={clearCart}
                sx={{ 
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  flex: 1,
                  minWidth: 200
                }}
              >
                Clear Entire Cart
              </Button>
            </Box>
          </motion.div>
        </Grid>

        {/* Order Summary & Quick Actions */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Order Summary */}
            <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Payment sx={{ color: '#ff6b35' }} />
                  <Typography variant="h5" fontWeight="bold" color="#212121">
                    Order Summary
                  </Typography>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body1">Subtotal ({totalItems} items):</Typography>
                    <Typography variant="body1" fontWeight="bold">
                      ₹{subtotal.toLocaleString()}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body1">Shipping:</Typography>
                    <Typography 
                      variant="body1" 
                      fontWeight="bold"
                      color={shipping === 0 ? 'success.main' : 'text.primary'}
                    >
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body1">Tax (18%):</Typography>
                    <Typography variant="body1" fontWeight="bold">
                      ₹{tax.toFixed(2)}
                    </Typography>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" fontWeight="bold">Total Amount:</Typography>
                    <Typography variant="h6" color="primary.main" fontWeight="bold">
                      ₹{total.toFixed(2)}
                    </Typography>
                  </Box>

                  {subtotal < 999 && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                      <LocalShipping sx={{ fontSize: 16, color: 'primary.main' }} />
                      <Typography variant="caption" color="primary.main">
                        Add ₹{(999 - subtotal).toLocaleString()} more for FREE shipping!
                      </Typography>
                    </Box>
                  )}
                </Box>

                {/* Main Checkout Button */}
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCartCheckout />}
                  onClick={handleCheckout}
                  sx={{
                    borderRadius: 2,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    bgcolor: '#ff6b35',
                    '&:hover': { bgcolor: '#e55a2b' },
                    mb: 2
                  }}
                >
                  Proceed to Checkout
                </Button>

                {/* Quick Payment Options */}
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, textAlign: 'center' }}>
                  Or checkout quickly with:
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<PhoneAndroid />}
                    onClick={() => handleQuickCheckout('upi')}
                    sx={{ 
                      flex: 1, 
                      minWidth: 100,
                      borderRadius: 2,
                    }}
                  >
                    UPI
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Payment />}
                    onClick={() => handleQuickCheckout('paytm')}
                    sx={{ 
                      flex: 1, 
                      minWidth: 100,
                      borderRadius: 2,
                    }}
                  >
                    Wallet
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<LocalAtm />}
                    onClick={() => handleQuickCheckout('cod')}
                    sx={{ 
                      flex: 1, 
                      minWidth: 100,
                      borderRadius: 2,
                    }}
                  >
                    COD
                  </Button>
                </Box>

                {/* Security Info */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mt: 2 }}>
                  <Security sx={{ fontSize: 16, color: 'success.main' }} />
                  <Typography variant="caption" color="text.secondary">
                    100% Secure checkout
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* Savings Summary */}
            {totalSavings > 0 && (
              <Card sx={{ borderRadius: 3, boxShadow: 3, bgcolor: 'success.light' }}>
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Discount sx={{ color: 'success.main' }} />
                    <Typography variant="subtitle1" fontWeight="bold" color="success.dark">
                      Total Savings
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" color="success.dark">
                      You're saving:
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="success.dark">
                      ₹{totalSavings.toLocaleString()}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            )}

            {/* Trust Badges */}
            <Card sx={{ borderRadius: 3, boxShadow: 3, mt: 2, bgcolor: 'background.default' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <LocalShipping sx={{ fontSize: 20, color: 'primary.main', mb: 0.5 }} />
                    <Typography variant="caption" display="block">
                      Free Shipping
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Security sx={{ fontSize: 20, color: 'success.main', mb: 0.5 }} />
                    <Typography variant="caption" display="block">
                      Secure Pay
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <CreditCard sx={{ fontSize: 20, color: 'info.main', mb: 0.5 }} />
                    <Typography variant="caption" display="block">
                      Easy Returns
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;