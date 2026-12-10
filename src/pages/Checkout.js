import React, { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  Divider,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
} from '@mui/material';
import { CheckCircleOutline, VerifiedUser } from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { lookupPincodeLive } from '../services/catalogApi';

const STEPS = ['Delivery Address', 'Payment Method', 'Confirm & Place Order'];

const PAYMENT_OPTIONS = [
  { value: 'upi', label: 'UPI (GPay / PhonePe / Paytm)', desc: 'Zero-fee instant UPI verification' },
  { value: 'card', label: 'Credit / Debit / RuPay Card', desc: '10% Instant Bank Savings eligible' },
  { value: 'emi', label: 'No-Cost EMI', desc: 'Split across 3–6 monthly installments' },
  { value: 'cod', label: 'Cash / Pay on Delivery', desc: 'Inspect sealed box before paying' },
];

export default function Checkout() {
  const { cartItems, getCartTotal, placeOrder, deliveryInfo } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(location.state?.selectedPayment || 'upi');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [pinLookupLoading, setPinLookupLoading] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    email: '',
    pincode: deliveryInfo?.pincode || '560001',
    city: deliveryInfo?.city || 'Bengaluru',
    state: deliveryInfo?.state || 'Karnataka',
    addressLine: '',
  });
  const [upiId, setUpiId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const couponDiscount = Number(location.state?.couponDiscount || 0);
  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal - couponDiscount + shippingFee);

  const handlePincodeChange = async (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 6);
    setShippingInfo((prev) => ({ ...prev, pincode: clean }));
    if (clean.length === 6) {
      setPinLookupLoading(true);
      const res = await lookupPincodeLive(clean);
      setPinLookupLoading(false);
      if (res.valid && res.city) {
        setShippingInfo((prev) => ({
          ...prev,
          city: res.city,
          state: res.state || prev.state,
        }));
      }
    }
  };

  const handleNext = () => {
    setErrorMsg('');
    if (activeStep === 0) {
      if (!shippingInfo.fullName.trim() || !shippingInfo.phone.trim() || !shippingInfo.addressLine.trim() || shippingInfo.pincode.length !== 6) {
        setErrorMsg('Please complete Full Name, 10-digit Phone, 6-digit Pincode, and Street Address.');
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      setActiveStep(2);
    } else {
      const created = placeOrder({
        items: cartItems,
        shippingInfo,
        paymentMethod,
        upiId,
        subtotal,
        couponDiscount,
        shippingFee,
        total: finalTotal,
      });
      setConfirmedOrder(created);
    }
  };

  if (confirmedOrder) {
    return (
      <Box sx={{ bgcolor: '#FAF7F2', minHeight: '80vh', py: 8 }}>
        <Container maxWidth="sm">
          <Paper elevation={0} sx={{ p: 4, textAlign: 'center', border: '1px solid #E6DFD3', borderRadius: 3 }}>
            <CheckCircleOutline sx={{ fontSize: 64, color: '#1B5E3A', mb: 1.5 }} />
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              Order Confirmed!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Order Reference: <strong>{confirmedOrder.orderId}</strong>
            </Typography>
            <Alert severity="success" sx={{ textAlign: 'left', mb: 3 }}>
              Delivering to <strong>{shippingInfo.fullName}</strong>, {shippingInfo.city} ({shippingInfo.pincode}). You can inspect your order status anytime in the top <strong>Orders</strong> drawer.
            </Alert>
            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 4 }}
            >
              Continue Shopping
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Box sx={{ bgcolor: '#FAF7F2', minHeight: '75vh', py: 10, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
            Your cart is empty
          </Typography>
          <Button variant="contained" onClick={() => navigate('/products')} sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700 }}>
            Browse Catalog
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '85vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          Secure U-GAUR Checkout
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {errorMsg && <Alert severity="warning" sx={{ mb: 2.5 }}>{errorMsg}</Alert>}

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card elevation={0} sx={{ border: '1px solid #E6DFD3', borderRadius: 3, p: { xs: 2, sm: 3 } }}>
              {activeStep === 0 && (
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      required
                      label="Full Name"
                      value={shippingInfo.fullName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      required
                      label="Mobile Number"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      required
                      label={pinLookupLoading ? 'Looking up pincode...' : '6-Digit Pincode'}
                      value={shippingInfo.pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      helperText="Auto-fills City & State via Postal API"
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="City"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="State"
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      required
                      multiline
                      rows={2}
                      label="House / Flat / Landmark & Street"
                      value={shippingInfo.addressLine}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, addressLine: e.target.value })}
                    />
                  </Grid>
                </Grid>
              )}

              {activeStep === 1 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                    Select Payment Method
                  </Typography>
                  <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    {PAYMENT_OPTIONS.map((opt) => (
                      <Paper
                        key={opt.value}
                        elevation={0}
                        sx={{
                          p: 1.75,
                          mb: 1.25,
                          border: '1px solid',
                          borderColor: paymentMethod === opt.value ? '#C85A17' : '#E6DFD3',
                          bgcolor: paymentMethod === opt.value ? '#FFF4ED' : '#FFFFFF',
                          borderRadius: 2,
                        }}
                      >
                        <FormControlLabel
                          value={opt.value}
                          control={<Radio sx={{ color: '#C85A17', '&.Mui-checked': { color: '#C85A17' } }} />}
                          label={
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{opt.label}</Typography>
                              <Typography variant="caption" color="text.secondary">{opt.desc}</Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    ))}
                  </RadioGroup>
                  {paymentMethod === 'upi' && (
                    <TextField
                      fullWidth
                      size="small"
                      label="Enter UPI ID (optional for demo)"
                      placeholder="yourname@okaxis"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      sx={{ mt: 1.5 }}
                    />
                  )}
                </Box>
              )}

              {activeStep === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
                    Review Your Order
                  </Typography>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Delivering to <strong>{shippingInfo.fullName}</strong> · {shippingInfo.addressLine}, {shippingInfo.city}, {shippingInfo.state} — {shippingInfo.pincode} · Phone: {shippingInfo.phone}
                  </Alert>
                  <List disablePadding>
                    {cartItems.map((item) => (
                      <ListItem key={item._id} sx={{ px: 0, borderBottom: '1px solid #F0EAE0' }}>
                        <ListItemAvatar>
                          <Avatar variant="rounded" src={item.image} />
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="body2" sx={{ fontWeight: 700 }}>{item.name}</Typography>}
                          secondary={`Qty: ${item.quantity}`}
                        />
                        <Typography variant="body2" sx={{ fontWeight: 800 }} className="tabular-nums">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button disabled={activeStep === 0} onClick={() => setActiveStep((s) => s - 1)} sx={{ textTransform: 'none', fontWeight: 700 }}>
                  Back
                </Button>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 3.5, '&:hover': { bgcolor: '#9E430E' } }}
                >
                  {activeStep === 2 ? `Place Order · ₹${finalTotal.toLocaleString('en-IN')}` : 'Continue'}
                </Button>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 3, border: '1px solid #E6DFD3', borderRadius: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Order Summary</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }} className="tabular-nums">
                <Typography variant="body2">Items Subtotal</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>₹{subtotal.toLocaleString('en-IN')}</Typography>
              </Box>
              {couponDiscount > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, color: '#1B5E3A' }} className="tabular-nums">
                  <Typography variant="body2">Coupon Savings</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>−₹{couponDiscount.toLocaleString('en-IN')}</Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }} className="tabular-nums">
                <Typography variant="body2">Delivery</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1B5E3A' }}>
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </Typography>
              </Box>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }} className="tabular-nums">
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Order Total</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#C85A17' }}>
                  ₹{finalTotal.toLocaleString('en-IN')}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#57534E' }}>
                <VerifiedUser sx={{ fontSize: 16, color: '#1B5E3A' }} />
                <Typography variant="caption">Protected by U-GAUR Buyer Guarantee</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
