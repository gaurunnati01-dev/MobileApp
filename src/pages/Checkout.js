import React, { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Divider,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(location.state?.selectedPayment || '');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    upiId: '',
  });

  const steps = ['Shipping Information', 'Payment Method', 'Order Confirmation'];

  const paymentOptions = [
    { 
      value: 'upi', 
      label: 'UPI Payment', 
      icon: '📱',
      description: 'Instant payment using UPI',
      fields: ['upiId']
    },
    { 
      value: 'credit_card', 
      label: 'Credit/Debit Card', 
      icon: '💳',
      description: 'Visa, Mastercard, RuPay',
      fields: ['cardNumber', 'expiryDate', 'cvv', 'nameOnCard']
    },
    { 
      value: 'paytm', 
      label: 'Paytm Wallet', 
      icon: '💰',
      description: 'Pay using Paytm Wallet',
      fields: []
    },
    { 
      value: 'googlepay', 
      label: 'Google Pay', 
      icon: '🔵',
      description: 'Google Pay UPI',
      fields: ['upiId']
    },
    { 
      value: 'phonepe', 
      label: 'PhonePe', 
      icon: '📞',
      description: 'PhonePe UPI',
      fields: ['upiId']
    },
    { 
      value: 'cod', 
      label: 'Cash on Delivery', 
      icon: '💵',
      description: 'Pay when product is delivered',
      fields: []
    },
  ];

  const validateShippingInfo = () => {
    const newErrors = {};
    
    if (!shippingInfo.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!shippingInfo.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!shippingInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!shippingInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(shippingInfo.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.pincode.trim()) {
      newErrors.pincode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(shippingInfo.pincode)) {
      newErrors.pincode = 'PIN code must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePaymentInfo = () => {
    if (!paymentMethod) {
      setErrors({ payment: 'Please select a payment method' });
      return false;
    }

    const selectedOption = paymentOptions.find(opt => opt.value === paymentMethod);
    const newErrors = {};

    if (selectedOption.fields.includes('upiId') && !paymentInfo.upiId.trim()) {
      newErrors.upiId = 'UPI ID is required';
    } else if (selectedOption.fields.includes('upiId') && !/^[\w.-]+@\w+$/.test(paymentInfo.upiId)) {
      newErrors.upiId = 'Invalid UPI ID format';
    }

    if (selectedOption.fields.includes('cardNumber') && !paymentInfo.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (selectedOption.fields.includes('cardNumber') && !/^\d{16}$/.test(paymentInfo.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    if (selectedOption.fields.includes('expiryDate') && !paymentInfo.expiryDate.trim()) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (selectedOption.fields.includes('expiryDate') && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentInfo.expiryDate)) {
      newErrors.expiryDate = 'Invalid expiry date (MM/YY)';
    }

    if (selectedOption.fields.includes('cvv') && !paymentInfo.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (selectedOption.fields.includes('cvv') && !/^\d{3,4}$/.test(paymentInfo.cvv)) {
      newErrors.cvv = 'CVV must be 3-4 digits';
    }

    if (selectedOption.fields.includes('nameOnCard') && !paymentInfo.nameOnCard.trim()) {
      newErrors.nameOnCard = 'Name on card is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (activeStep === 0) {
      if (!validateShippingInfo()) return;
    } else if (activeStep === 1) {
      if (!validatePaymentInfo()) return;
    }
    
    if (activeStep === steps.length - 1) {
      placeOrder();
    } else {
      setActiveStep(activeStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleShippingChange = (field) => (event) => {
    setShippingInfo({ ...shippingInfo, [field]: event.target.value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handlePaymentChange = (field) => (event) => {
    let value = event.target.value;
    
    // Format card number with spaces
    if (field === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }
    
    // Format expiry date
    if (field === 'expiryDate') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substring(0, 5);
    }
    
    setPaymentInfo({ ...paymentInfo, [field]: value });
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const placeOrder = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearCart();
      setOrderPlaced(true);
      setActiveStep(activeStep + 1);
    } catch (error) {
      console.error('Order placement failed:', error);
      setErrors({ submit: 'Failed to place order. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 999 ? 0 : 50; // Free shipping above ₹999
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  const selectedPaymentOption = paymentOptions.find(opt => opt.value === paymentMethod);

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Your cart is empty
        </Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/')}
          sx={{ mt: 2 }}
        >
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#212121' }}>
        Checkout
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {errors.submit && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errors.submit}
        </Alert>
      )}

      {orderPlaced && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Order placed successfully! You will receive a confirmation email shortly.
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Checkout Form */}
        <Grid item xs={12} md={8}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
              <CardContent sx={{ p: 3 }}>
                {activeStep === 0 && (
                  <Box>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#212121' }}>
                      Shipping Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="First Name"
                          value={shippingInfo.firstName}
                          onChange={handleShippingChange('firstName')}
                          error={!!errors.firstName}
                          helperText={errors.firstName}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Last Name"
                          value={shippingInfo.lastName}
                          onChange={handleShippingChange('lastName')}
                          error={!!errors.lastName}
                          helperText={errors.lastName}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email"
                          type="email"
                          value={shippingInfo.email}
                          onChange={handleShippingChange('email')}
                          error={!!errors.email}
                          helperText={errors.email}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone"
                          value={shippingInfo.phone}
                          onChange={handleShippingChange('phone')}
                          error={!!errors.phone}
                          helperText={errors.phone}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Address"
                          multiline
                          rows={2}
                          value={shippingInfo.address}
                          onChange={handleShippingChange('address')}
                          error={!!errors.address}
                          helperText={errors.address}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="City"
                          value={shippingInfo.city}
                          onChange={handleShippingChange('city')}
                          error={!!errors.city}
                          helperText={errors.city}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="State"
                          value={shippingInfo.state}
                          onChange={handleShippingChange('state')}
                          error={!!errors.state}
                          helperText={errors.state}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="PIN Code"
                          value={shippingInfo.pincode}
                          onChange={handleShippingChange('pincode')}
                          error={!!errors.pincode}
                          helperText={errors.pincode}
                          required
                        />
                      </Grid>
                    </Grid>
                  </Box>
                )}

                {activeStep === 1 && (
                  <Box>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#212121' }}>
                      Payment Method
                    </Typography>
                    
                    {errors.payment && (
                      <Alert severity="error" sx={{ mb: 2 }}>
                        {errors.payment}
                      </Alert>
                    )}
                    
                    <FormControl component="fieldset" fullWidth>
                      <FormLabel component="legend" sx={{ mb: 2, fontWeight: 'bold' }}>
                        Select Payment Method
                      </FormLabel>
                      <RadioGroup
                        value={paymentMethod}
                        onChange={(e) => {
                          setPaymentMethod(e.target.value);
                          if (errors.payment) {
                            setErrors({ ...errors, payment: '' });
                          }
                        }}
                      >
                        {paymentOptions.map((option) => (
                          <Card 
                            key={option.value}
                            sx={{ 
                              mb: 2,
                              border: paymentMethod === option.value ? '2px solid #2874f0' : '1px solid #e0e0e0',
                              backgroundColor: paymentMethod === option.value ? 'rgba(40, 116, 240, 0.04)' : 'white',
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                borderColor: paymentMethod === option.value ? '#2874f0' : '#bdbdbd',
                              }
                            }}
                          >
                            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                              <FormControlLabel
                                value={option.value}
                                control={<Radio />}
                                label={
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Typography variant="h5">{option.icon}</Typography>
                                    <Box>
                                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        {option.label}
                                      </Typography>
                                      <Typography variant="body2" color="text.secondary">
                                        {option.description}
                                      </Typography>
                                    </Box>
                                  </Box>
                                }
                                sx={{ width: '100%', m: 0 }}
                              />
                            </CardContent>
                          </Card>
                        ))}
                      </RadioGroup>
                    </FormControl>

                    {selectedPaymentOption && selectedPaymentOption.fields.length > 0 && (
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="h6" gutterBottom>
                          Payment Details
                        </Typography>
                        <Grid container spacing={2}>
                          {selectedPaymentOption.fields.includes('upiId') && (
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="UPI ID"
                                placeholder="yourname@upi"
                                value={paymentInfo.upiId}
                                onChange={handlePaymentChange('upiId')}
                                error={!!errors.upiId}
                                helperText={errors.upiId || "e.g., yourname@oksbi"}
                              />
                            </Grid>
                          )}
                          {selectedPaymentOption.fields.includes('cardNumber') && (
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Card Number"
                                placeholder="1234 5678 9012 3456"
                                value={paymentInfo.cardNumber}
                                onChange={handlePaymentChange('cardNumber')}
                                error={!!errors.cardNumber}
                                helperText={errors.cardNumber}
                              />
                            </Grid>
                          )}
                          {selectedPaymentOption.fields.includes('expiryDate') && (
                            <Grid item xs={6}>
                              <TextField
                                fullWidth
                                label="Expiry Date"
                                placeholder="MM/YY"
                                value={paymentInfo.expiryDate}
                                onChange={handlePaymentChange('expiryDate')}
                                error={!!errors.expiryDate}
                                helperText={errors.expiryDate}
                              />
                            </Grid>
                          )}
                          {selectedPaymentOption.fields.includes('cvv') && (
                            <Grid item xs={6}>
                              <TextField
                                fullWidth
                                label="CVV"
                                placeholder="123"
                                value={paymentInfo.cvv}
                                onChange={handlePaymentChange('cvv')}
                                error={!!errors.cvv}
                                helperText={errors.cvv}
                              />
                            </Grid>
                          )}
                          {selectedPaymentOption.fields.includes('nameOnCard') && (
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Name on Card"
                                value={paymentInfo.nameOnCard}
                                onChange={handlePaymentChange('nameOnCard')}
                                error={!!errors.nameOnCard}
                                helperText={errors.nameOnCard}
                              />
                            </Grid>
                          )}
                        </Grid>
                      </Box>
                    )}
                  </Box>
                )}

                {activeStep === 2 && (
                  <Box textAlign="center" sx={{ py: 4 }}>
                    <Typography variant="h3" gutterBottom color="success.main">
                      🎉 Order Successful!
                    </Typography>
                    <Typography variant="h5" gutterBottom>
                      Thank you for your purchase!
                    </Typography>
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      Your order has been confirmed and will be shipped soon.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                      <Button
                        variant="contained"
                        onClick={() => navigate('/')}
                        sx={{ 
                          bgcolor: '#2874f0',
                          '&:hover': { bgcolor: '#1c5fc4' }
                        }}
                      >
                        Continue Shopping
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={() => navigate('/orders')}
                      >
                        View Orders
                      </Button>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </Card>

            {activeStep < 2 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button
                  onClick={handleBack}
                  disabled={activeStep === 0}
                  variant="outlined"
                  sx={{ borderRadius: 2, px: 4 }}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={loading || (activeStep === 1 && !paymentMethod)}
                  sx={{ 
                    borderRadius: 2, 
                    px: 4,
                    bgcolor: '#2874f0',
                    '&:hover': { bgcolor: '#1c5fc4' },
                    minWidth: 120,
                  }}
                >
                  {loading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : activeStep === steps.length - 1 ? (
                    'Place Order'
                  ) : (
                    'Next'
                  )}
                </Button>
              </Box>
            )}
          </motion.div>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card sx={{ borderRadius: 2, boxShadow: 3, position: 'sticky', top: 100 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#212121' }}>
                  Order Summary
                </Typography>
                
                <List dense sx={{ mb: 2 }}>
                  {cartItems.map((item) => (
                    <ListItem key={item._id} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar 
                          src={item.images?.[0]} 
                          alt={item.name}
                          variant="rounded"
                          sx={{ width: 50, height: 50 }}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                            {item.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="body2" color="text.secondary">
                            Qty: {item.quantity}
                          </Typography>
                        }
                      />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Subtotal:</Typography>
                  <Typography variant="body2">₹{subtotal.toLocaleString()}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Shipping:</Typography>
                  <Typography variant="body2" color={shipping === 0 ? 'success.main' : 'text.primary'}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    {subtotal < 999 && (
                      <Typography variant="caption" display="block" color="text.secondary">
                        Free shipping on orders above ₹999
                      </Typography>
                    )}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Tax (18%):</Typography>
                  <Typography variant="body2">₹{tax.toFixed(2)}</Typography>
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Total:</Typography>
                  <Typography variant="h6" color="primary.main" sx={{ fontWeight: 'bold' }}>
                    ₹{total.toFixed(2)}
                  </Typography>
                </Box>
                
                {shipping > 0 && (
                  <Alert severity="info" sx={{ mt: 2, fontSize: '0.75rem' }}>
                    Add ₹{(999 - subtotal).toFixed(2)} more for free shipping!
                  </Alert>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Checkout;