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
  Chip,
} from '@mui/material';
import {
  CheckCircleOutline,
  VerifiedUser,
  Lock,
  Download,
  LocalShipping,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { lookupPincodeLive } from '../services/catalogApi';
import PaymentGatewayModal from '../components/PaymentGatewayModal';

const STEPS = ['Delivery Address', 'Payment Method', 'Review & Pay'];

const PAYMENT_OPTIONS = [
  { value: 'upi', label: 'UPI / Instant QR (GPay / PhonePe / Paytm)', desc: 'Live QR code + VPA validation + 3DS sandbox authorization' },
  { value: 'card', label: 'Credit / Debit / RuPay Card', desc: 'Luhn checksum + Visa/Mastercard/RuPay detection + OTP verify' },
  { value: 'emi', label: 'Netbanking & No-Cost EMI', desc: 'Major Indian banks & 3–6 month 0% APR EMI schedule' },
  { value: 'cod', label: 'Cash / Pay on Delivery', desc: 'Inspect sealed package before paying at doorstep' },
];

function downloadInvoiceTxt(order) {
  const taxable = Math.round(order.total / 1.18);
  const gstTotal = order.total - taxable;
  const cgst = Math.round(gstTotal / 2);
  const sgst = gstTotal - cgst;
  const lines = [
    '====================================================',
    '             U-GAUR MARKETPLACE — TAX INVOICE       ',
    '====================================================',
    `Order ID         : ${order.orderId}`,
    `Order Date       : ${new Date(order.createdAt).toLocaleString()}`,
    `Payment Status   : ${order.paymentStatus}`,
    `Gateway          : ${order.gateway || 'Pay on Delivery'}`,
    `Transaction ID   : ${order.transactionId || 'COD-ON-DELIVERY'}`,
    order.rrn ? `Bank RRN         : ${order.rrn}` : null,
    order.idempotencyKey ? `Idempotency Key  : ${order.idempotencyKey}` : null,
    `Instrument       : ${order.maskedInstrument || order.paymentMethod?.toUpperCase()}`,
    '----------------------------------------------------',
    'DELIVER TO:',
    `${order.shippingInfo.fullName} (${order.shippingInfo.phone})`,
    `${order.shippingInfo.addressLine}`,
    `${order.shippingInfo.city}, ${order.shippingInfo.state} - ${order.shippingInfo.pincode}`,
    '----------------------------------------------------',
    'ITEMS:',
    ...order.items.map(
      (it, i) => `${i + 1}. ${it.name} x${it.quantity} — INR ${(it.price * it.quantity).toLocaleString('en-IN')}`
    ),
    '----------------------------------------------------',
    `Items Subtotal   : INR ${Number(order.subtotal || 0).toLocaleString('en-IN')}`,
    `Coupon Discount  : -INR ${Number(order.couponDiscount || 0).toLocaleString('en-IN')}`,
    `Delivery Fee     : ${order.shippingFee === 0 ? 'FREE' : `INR ${order.shippingFee}`}`,
    `Taxable Value    : INR ${taxable.toLocaleString('en-IN')}`,
    `CGST (9%)        : INR ${cgst.toLocaleString('en-IN')}`,
    `SGST (9%)        : INR ${sgst.toLocaleString('en-IN')}`,
    `TOTAL PAID       : INR ${Number(order.total || 0).toLocaleString('en-IN')}`,
    '====================================================',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `UGaur-Invoice-${order.orderId}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Checkout() {
  const { cartItems, getCartTotal, placeOrder, deliveryInfo } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(location.state?.selectedPayment || 'upi');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [pinLookupLoading, setPinLookupLoading] = useState(false);
  const [gatewayOpen, setGatewayOpen] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name?.replace(' (Demo)', '') || '',
    phone: user?.phone || '',
    email: user?.email || '',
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

  const fillSampleAddress = () => {
    setShippingInfo({
      fullName: user?.name?.replace(' (Demo)', '') || 'Ananya Verma',
      phone: '9876543210',
      email: user?.email || 'ananya@ugaur.in',
      pincode: '560001',
      city: 'Bengaluru',
      state: 'Karnataka',
      addressLine: '42 Indiranagar 100 Feet Road, Near Metro Station',
    });
    setErrorMsg('');
  };

  const handleNext = () => {
    setErrorMsg('');
    if (activeStep === 0) {
      if (
        !shippingInfo.fullName.trim() ||
        shippingInfo.phone.replace(/\D/g, '').length < 10 ||
        !shippingInfo.addressLine.trim() ||
        shippingInfo.pincode.length !== 6
      ) {
        setErrorMsg('Please complete Full Name, 10-digit Phone, 6-digit Pincode, and Street Address.');
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      setActiveStep(2);
    } else if (paymentMethod === 'cod') {
      const created = placeOrder({
        items: cartItems,
        shippingInfo,
        paymentMethod: 'cod',
        gateway: 'U-GAUR Cash on Delivery',
        maskedInstrument: 'Pay on Delivery (Cash / UPI at Doorstep)',
        subtotal,
        couponDiscount,
        shippingFee,
        total: finalTotal,
      });
      setConfirmedOrder(created);
    } else {
      setGatewayOpen(true);
    }
  };

  const handleGatewaySuccess = (gatewayResult) => {
    setGatewayOpen(false);
    const created = placeOrder({
      items: cartItems,
      shippingInfo,
      ...gatewayResult,
      subtotal,
      couponDiscount,
      shippingFee,
      total: finalTotal,
    });
    setConfirmedOrder(created);
  };

  if (confirmedOrder) {
    const taxableValue = Math.round(confirmedOrder.total / 1.18);
    const gstAmount = confirmedOrder.total - taxableValue;
    return (
      <Box sx={{ bgcolor: '#FAF7F2', minHeight: '82vh', py: 5 }}>
        <Container maxWidth="md">
          <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, border: '1px solid #E6DFD3', borderRadius: 3 }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <CheckCircleOutline sx={{ fontSize: 60, color: '#1B5E3A', mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.75 }}>
                Order Confirmed &amp; Payment Verified
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Order Reference: <strong>{confirmedOrder.orderId}</strong> · Status:{' '}
                <Chip
                  size="small"
                  label={confirmedOrder.paymentStatus}
                  sx={{ bgcolor: '#EAF4EE', color: '#1B5E3A', fontWeight: 800, ml: 0.5 }}
                />
              </Typography>
            </Box>

            {/* Tax Invoice / Payment Receipt Card */}
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2.5, bgcolor: '#FAF7F2', mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Tax Invoice &amp; Gateway Receipt
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(confirmedOrder.createdAt).toLocaleString()}
                </Typography>
              </Box>
              <Divider sx={{ mb: 1.5 }} />

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>
                    DELIVERY ADDRESS
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {confirmedOrder.shippingInfo.fullName} ({confirmedOrder.shippingInfo.phone})
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {confirmedOrder.shippingInfo.addressLine}, {confirmedOrder.shippingInfo.city},{' '}
                    {confirmedOrder.shippingInfo.state} — {confirmedOrder.shippingInfo.pincode}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block' }}>
                    PAYMENT RECEIPT
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {confirmedOrder.maskedInstrument}
                  </Typography>
                  {confirmedOrder.transactionId && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                      Txn ID: {confirmedOrder.transactionId} · RRN: {confirmedOrder.rrn}
                    </Typography>
                  )}
                  {confirmedOrder.idempotencyKey && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                      Idempotency Key: {confirmedOrder.idempotencyKey}
                    </Typography>
                  )}
                </Grid>
              </Grid>

              <Divider sx={{ mb: 1.5 }} />
              <List dense disablePadding>
                {confirmedOrder.items.map((it) => (
                  <ListItem key={it._id} sx={{ px: 0 }}>
                    <ListItemText
                      primary={`${it.name} (x${it.quantity})`}
                      primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                    />
                    <Typography variant="body2" sx={{ fontWeight: 700 }} className="tabular-nums">
                      ₹{(it.price * it.quantity).toLocaleString('en-IN')}
                    </Typography>
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 1.5 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }} className="tabular-nums">
                <Typography variant="caption" color="text.secondary">
                  Taxable Value (Excl. GST)
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  ₹{taxableValue.toLocaleString('en-IN')}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }} className="tabular-nums">
                <Typography variant="caption" color="text.secondary">
                  Included GST (18%: CGST 9% + SGST 9%)
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  ₹{gstAmount.toLocaleString('en-IN')}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 0.75, borderTop: '1px dashed #D6CEC2' }} className="tabular-nums">
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Total Amount
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#C85A17' }}>
                  ₹{confirmedOrder.total.toLocaleString('en-IN')}
                </Typography>
              </Box>
            </Paper>

            <Alert icon={<LocalShipping />} severity="info" sx={{ mb: 3 }}>
              Track live fulfillment milestones anytime from the top <strong>Orders</strong> drawer!
            </Alert>

            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                startIcon={<Download />}
                onClick={() => downloadInvoiceTxt(confirmedOrder)}
                sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#C85A17', color: '#C85A17' }}
              >
                Download GST Invoice
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate('/')}
                sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 4 }}
              >
                Continue Shopping
              </Button>
            </Box>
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Secure U-GAUR Checkout
          </Typography>
          {activeStep === 0 && (
            <Button
              size="small"
              variant="outlined"
              onClick={fillSampleAddress}
              sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#1B5E3A', color: '#1B5E3A' }}
            >
              Fill Sample Bengaluru Address
            </Button>
          )}
        </Box>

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
                      label="10-Digit Mobile Number"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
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
                      label="Preferred UPI ID (pre-filled inside gateway)"
                      placeholder="ananya@okicici"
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
                  startIcon={activeStep === 2 && paymentMethod !== 'cod' ? <Lock fontSize="small" /> : null}
                  onClick={handleNext}
                  sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 3.5, '&:hover': { bgcolor: '#9E430E' } }}
                >
                  {activeStep === 2
                    ? paymentMethod === 'cod'
                      ? `Place COD Order · ₹${finalTotal.toLocaleString('en-IN')}`
                      : `Pay ₹${finalTotal.toLocaleString('en-IN')} via Gateway`
                    : 'Continue'}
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
                <Typography variant="caption">Protected by U-GAUR Pay Gateway &amp; Buyer Guarantee</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <PaymentGatewayModal
        open={gatewayOpen}
        amount={finalTotal}
        customer={shippingInfo}
        initialMethod={paymentMethod}
        initialUpiId={upiId}
        onClose={() => setGatewayOpen(false)}
        onSuccess={handleGatewaySuccess}
      />
    </Box>
  );
}
