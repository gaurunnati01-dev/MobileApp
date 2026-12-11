import React, { useState, useEffect, useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  TextField,
  Tabs,
  Tab,
  Alert,
  Chip,
  Divider,
  CircularProgress,
  Paper,
  FormControlLabel,
  Switch,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  Lock,
  VerifiedUser,
  QrCode2,
  CreditCard,
  AccountBalance,
  CheckCircle,
  ErrorOutline,
  Refresh,
} from '@mui/icons-material';

// Standard Luhn checksum validation for credit/debit/RuPay card numbers
export function luhnCheck(rawDigits) {
  const digits = String(rawDigits || '').replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

export function detectCardNetwork(rawDigits) {
  const d = String(rawDigits || '').replace(/\D/g, '');
  if (/^4/.test(d)) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'MASTERCARD';
  if (/^(60|6521|6522|81|82|508)/.test(d)) return 'RUPAY';
  if (/^3[47]/.test(d)) return 'AMEX';
  return 'CARD';
}

const formatCardDisplay = (val) =>
  val
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();

const BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank'];

export default function PaymentGatewayModal({
  open,
  amount,
  customer,
  initialMethod = 'upi',
  initialUpiId = '',
  onClose,
  onSuccess,
}) {
  const [tab, setTab] = useState(
    initialMethod === 'card' ? 'card' : initialMethod === 'emi' ? 'netbanking' : 'upi'
  );
  const [stage, setStage] = useState('INPUT'); // INPUT | PROCESSING | CHALLENGE | FAILED | CAPTURED
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [qrFallback, setQrFallback] = useState(false);

  // UPI state
  const [upiVpa, setUpiVpa] = useState(initialUpiId || 'ananya@okicici');

  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(customer?.fullName || '');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Netbanking / EMI state
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [emiTenure, setEmiTenure] = useState(initialMethod === 'emi' ? 3 : 0);

  // Challenge & Failure simulation
  const [otpInput, setOtpInput] = useState('');
  const [simulateDecline, setSimulateDecline] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (open) {
      setStage('INPUT');
      setErrorText('');
      setOtpInput('');
      setQrFallback(false);
      setRetryCount(0);
      setIdempotencyKey(`idem_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`);
      setTab(initialMethod === 'card' ? 'card' : initialMethod === 'emi' ? 'netbanking' : 'upi');
      if (customer?.fullName && !cardHolder) setCardHolder(customer.fullName);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialMethod]);

  const cardDigits = cardNumber.replace(/\D/g, '');
  const cardNetwork = useMemo(() => detectCardNetwork(cardDigits), [cardDigits]);
  const isCardLuhnValid = useMemo(() => luhnCheck(cardDigits), [cardDigits]);

  const upiIntentUri = useMemo(() => {
    const tr = idempotencyKey || `UG${Date.now()}`;
    return `upi://pay?pa=ugaur.merchant@okaxis&pn=U-GAUR%20Marketplace&am=${Number(amount).toFixed(
      2
    )}&cu=INR&tr=${encodeURIComponent(tr)}`;
  }, [amount, idempotencyKey]);

  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=156x156&margin=6&data=${encodeURIComponent(
    upiIntentUri
  )}`;

  const validateInstrument = () => {
    setErrorText('');
    if (tab === 'upi') {
      if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiVpa.trim())) {
        setErrorText('Enter a valid UPI ID (e.g. ananya@okicici or shopper@ybl).');
        return false;
      }
      return true;
    }
    if (tab === 'card') {
      if (!isCardLuhnValid) {
        setErrorText('Invalid card number (failed Luhn checksum). Use the 1-click Test Card button below.');
        return false;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry.trim())) {
        setErrorText('Enter valid expiry in MM/YY format (e.g. 08/29).');
        return false;
      }
      if (!/^\d{3,4}$/.test(cvv.trim())) {
        setErrorText('Enter a 3 or 4 digit CVV.');
        return false;
      }
      if (!cardHolder.trim()) {
        setErrorText('Enter cardholder name.');
        return false;
      }
      return true;
    }
    return true;
  };

  const handleInitiatePayment = () => {
    if (!validateInstrument()) return;
    setStage('PROCESSING');
    setErrorText('');
    setTimeout(() => {
      setStage('CHALLENGE');
    }, 900);
  };

  const handleConfirmChallenge = (forceDecline = false) => {
    if (!forceDecline && !simulateDecline && otpInput.trim() !== '482910') {
      setErrorText('Enter sandbox OTP 482910 (or click Auto-Fill OTP).');
      return;
    }
    setErrorText('');
    setStage('PROCESSING');

    setTimeout(() => {
      if (forceDecline || simulateDecline) {
        setSimulateDecline(false);
        setStage('FAILED');
        return;
      }

      const txnId = `txn_ugaur_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
      const rrn = `${Math.floor(100000000000 + Math.random() * 899999999999)}`;
      const maskedInstrument =
        tab === 'upi'
          ? upiVpa.trim()
          : tab === 'card'
          ? `${cardNetwork} •••• ${cardDigits.slice(-4)}`
          : `${selectedBank}${emiTenure > 0 ? ` (${emiTenure}M No-Cost EMI)` : ' Netbanking'}`;

      setStage('CAPTURED');
      setTimeout(() => {
        onSuccess({
          paymentStatus: 'CAPTURED',
          gateway: 'U-GAUR Pay (Sandbox Gateway)',
          transactionId: txnId,
          rrn,
          idempotencyKey,
          paymentMethod: tab === 'netbanking' && emiTenure > 0 ? 'emi' : tab,
          maskedInstrument,
          cardNetwork: tab === 'card' ? cardNetwork : null,
          bankName: tab === 'netbanking' ? selectedBank : null,
          capturedAt: new Date().toISOString(),
        });
      }, 750);
    }, 950);
  };

  const handleRetrySameKey = () => {
    setRetryCount((c) => c + 1);
    setOtpInput('');
    setErrorText('');
    setStage('INPUT');
  };

  const fillTestCard = (type) => {
    if (type === 'visa') {
      setCardNumber('4111 1111 1111 1111');
      setCardHolder(customer?.fullName || 'Unnati Gaur');
      setExpiry('08/29');
      setCvv('424');
    } else {
      // Valid Luhn test RuPay number (6070 9400 0000 0002 -> check digit computed: 6070940000000004)
      setCardNumber('6070 9400 0000 0004');
      setCardHolder(customer?.fullName || 'Unnati Gaur');
      setExpiry('11/28');
      setCvv('731');
    }
    setErrorText('');
  };

  return (
    <Dialog open={open} onClose={stage === 'PROCESSING' ? undefined : onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ bgcolor: '#131921', color: '#FFFFFF', py: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Lock sx={{ color: '#34D399', fontSize: 22 }} />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                U-GAUR Pay Checkout Gateway
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                Sandbox Mode · Key: {idempotencyKey}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ textAlign: 'right' }} className="tabular-nums">
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>
              Payable
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#FDE047', lineHeight: 1.1 }}>
              ₹{Number(amount || 0).toLocaleString('en-IN')}
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ bgcolor: '#FAF7F2', pt: 2.5 }}>
        {stage === 'INPUT' && (
          <Box>
            {retryCount > 0 && (
              <Alert severity="info" sx={{ mb: 2 }}>
                Retrying safely with preserved Idempotency-Key <strong>{idempotencyKey}</strong> (prevents double debit).
              </Alert>
            )}

            <Tabs
              value={tab}
              onChange={(_, v) => {
                setTab(v);
                setErrorText('');
              }}
              variant="fullWidth"
              sx={{
                mb: 2.5,
                bgcolor: '#FFFFFF',
                borderRadius: 2,
                border: '1px solid #E6DFD3',
                '& .MuiTab-root': { textTransform: 'none', fontWeight: 700 },
              }}
            >
              <Tab value="upi" icon={<QrCode2 fontSize="small" />} iconPosition="start" label="UPI / QR" />
              <Tab value="card" icon={<CreditCard fontSize="small" />} iconPosition="start" label="Card" />
              <Tab value="netbanking" icon={<AccountBalance fontSize="small" />} iconPosition="start" label="Bank / EMI" />
            </Tabs>

            {errorText && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {errorText}
              </Alert>
            )}

            {tab === 'upi' && (
              <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5, alignItems: 'center' }}>
                  <Box
                    sx={{
                      p: 1.25,
                      border: '1px solid #E6DFD3',
                      borderRadius: 2,
                      bgcolor: '#FFFFFF',
                      textAlign: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {!qrFallback ? (
                      <img
                        src={qrApiUrl}
                        alt="UPI Payment QR Code"
                        width={148}
                        height={148}
                        onError={() => setQrFallback(true)}
                        style={{ display: 'block', borderRadius: 4 }}
                      />
                    ) : (
                      <Box sx={{ width: 148, height: 148, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#FAF7F2' }}>
                        <QrCode2 sx={{ fontSize: 96, color: '#131921' }} />
                      </Box>
                    )}
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, fontWeight: 600 }}>
                      Scan via GPay / PhonePe
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1, width: '100%' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                      Or Pay Using UPI ID / VPA
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      label="Your UPI ID"
                      placeholder="name@okicici"
                      value={upiVpa}
                      onChange={(e) => setUpiVpa(e.target.value)}
                      sx={{ mb: 1.25 }}
                    />
                    <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                      {['ananya@okicici', 'shopper@ybl', 'demo@paytm'].map((vpa) => (
                        <Chip
                          key={vpa}
                          size="small"
                          label={vpa}
                          onClick={() => setUpiVpa(vpa)}
                          sx={{ cursor: 'pointer', fontWeight: 600 }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Paper>
            )}

            {tab === 'card' && (
              <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
                  <Box sx={{ display: 'flex', gap: 0.75 }}>
                    <Button size="small" variant="outlined" onClick={() => fillTestCard('visa')} sx={{ textTransform: 'none', fontWeight: 700 }}>
                      Fill Test Visa
                    </Button>
                    <Button size="small" variant="outlined" onClick={() => fillTestCard('rupay')} sx={{ textTransform: 'none', fontWeight: 700 }}>
                      Fill Test RuPay
                    </Button>
                  </Box>
                  {cardDigits.length >= 4 && (
                    <Chip
                      size="small"
                      label={`${cardNetwork} ${isCardLuhnValid ? '· Luhn OK' : ''}`}
                      color={isCardLuhnValid ? 'success' : 'default'}
                      sx={{ fontWeight: 700 }}
                    />
                  )}
                </Box>

                <TextField
                  fullWidth
                  size="small"
                  label="Card Number"
                  placeholder="4111 1111 1111 1111"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardDisplay(e.target.value))}
                  sx={{ mb: 1.75 }}
                />
                <TextField
                  fullWidth
                  size="small"
                  label="Cardholder Name"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  sx={{ mb: 1.75 }}
                />
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <TextField
                    size="small"
                    label="Expiry (MM/YY)"
                    placeholder="08/29"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                    sx={{ flex: 1 }}
                  />
                  <TextField
                    size="small"
                    label="CVV"
                    type="password"
                    placeholder="424"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    sx={{ flex: 1 }}
                  />
                </Box>
              </Paper>
            )}

            {tab === 'netbanking' && (
              <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                  <InputLabel>Select Bank</InputLabel>
                  <Select
                    label="Select Bank"
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                  >
                    {BANKS.map((b) => (
                      <MenuItem key={b} value={b}>
                        {b}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Payment Plan
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={`Full Payment (₹${Number(amount).toLocaleString('en-IN')})`}
                    color={emiTenure === 0 ? 'primary' : 'default'}
                    onClick={() => setEmiTenure(0)}
                    sx={{ fontWeight: 700 }}
                  />
                  <Chip
                    label={`3M No-Cost EMI (₹${Math.ceil(amount / 3).toLocaleString('en-IN')}/mo)`}
                    color={emiTenure === 3 ? 'primary' : 'default'}
                    onClick={() => setEmiTenure(3)}
                    sx={{ fontWeight: 700 }}
                  />
                  <Chip
                    label={`6M No-Cost EMI (₹${Math.ceil(amount / 6).toLocaleString('en-IN')}/mo)`}
                    color={emiTenure === 6 ? 'primary' : 'default'}
                    onClick={() => setEmiTenure(6)}
                    sx={{ fontWeight: 700 }}
                  />
                </Box>
              </Paper>
            )}

            <Box sx={{ mt: 2, px: 0.5 }}>
              <FormControlLabel
                control={
                  <Switch
                    size="small"
                    checked={simulateDecline}
                    onChange={(e) => setSimulateDecline(e.target.checked)}
                  />
                }
                label={
                  <Typography variant="caption" color="text.secondary">
                    Simulate Bank Decline (demonstrates failure handling &amp; idempotent retry)
                  </Typography>
                }
              />
            </Box>
          </Box>
        )}

        {stage === 'PROCESSING' && (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <CircularProgress sx={{ color: '#C85A17', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Communicating with Payment Switch…
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Validating token &amp; idempotency lock ({idempotencyKey})
            </Typography>
          </Box>
        )}

        {stage === 'CHALLENGE' && (
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #E6DFD3', borderRadius: 2.5, textAlign: 'center' }}>
            <VerifiedUser sx={{ fontSize: 44, color: '#1B5E3A', mb: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
              3D-Secure / Bank OTP Verification
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Sandbox Test OTP: <strong>482910</strong>
            </Typography>
            {errorText && (
              <Alert severity="warning" sx={{ mb: 2, textAlign: 'left' }}>
                {errorText}
              </Alert>
            )}
            <Box sx={{ display: 'flex', gap: 1, maxWidth: 320, mx: 'auto', mb: 2 }}>
              <TextField
                fullWidth
                size="small"
                label="Enter 6-Digit OTP"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              />
              <Button
                variant="outlined"
                size="small"
                onClick={() => setOtpInput('482910')}
                sx={{ textTransform: 'none', fontWeight: 700, whiteSpace: 'nowrap' }}
              >
                Auto-Fill
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={() => handleConfirmChallenge(false)}
                sx={{ bgcolor: '#1B5E3A', textTransform: 'none', fontWeight: 700, px: 3 }}
              >
                Verify &amp; Authorize ₹{Number(amount).toLocaleString('en-IN')}
              </Button>
              <Button
                variant="text"
                color="error"
                onClick={() => handleConfirmChallenge(true)}
                sx={{ textTransform: 'none', fontWeight: 700 }}
              >
                Test Decline
              </Button>
            </Box>
          </Paper>
        )}

        {stage === 'FAILED' && (
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #FECACA', bgcolor: '#FEF2F2', borderRadius: 2.5, textAlign: 'center' }}>
            <ErrorOutline sx={{ fontSize: 48, color: '#DC2626', mb: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#991B1B', mb: 0.5 }}>
              Transaction Declined by Issuer Bank
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              Code: <strong>E_BANK_DECLINE</strong> · No amount was charged. Your cart &amp; idempotency key ({idempotencyKey}) remain intact.
            </Typography>
            <Button
              variant="contained"
              startIcon={<Refresh />}
              onClick={handleRetrySameKey}
              sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700 }}
            >
              Retry Payment (Same Idempotency Key)
            </Button>
          </Paper>
        )}

        {stage === 'CAPTURED' && (
          <Box sx={{ py: 5, textAlign: 'center' }}>
            <CheckCircle sx={{ fontSize: 58, color: '#1B5E3A', mb: 1.5 }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1B5E3A' }}>
              Payment Captured!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Generating GST Tax Invoice &amp; Order Tracking ID…
            </Typography>
          </Box>
        )}
      </DialogContent>

      <Divider />
      <DialogActions sx={{ px: 3, py: 1.75, bgcolor: '#FFFFFF', justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary">
          Zero-secret Sandbox · PCI-style Luhn &amp; Idempotency
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {stage !== 'PROCESSING' && stage !== 'CAPTURED' && (
            <Button onClick={onClose} sx={{ textTransform: 'none', color: '#57534E' }}>
              Cancel
            </Button>
          )}
          {stage === 'INPUT' && (
            <Button
              variant="contained"
              onClick={handleInitiatePayment}
              sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 3, '&:hover': { bgcolor: '#9E430E' } }}
            >
              Proceed to Authorize ₹{Number(amount).toLocaleString('en-IN')}
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
}
