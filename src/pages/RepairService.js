import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Phone,
  Build,
  CalendarToday,
  Smartphone,
  BatteryStd,
  Computer,
  CameraAlt,
  Power,
  WaterDrop,
} from '@mui/icons-material';

const RepairService = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [/*submitted*/, setSubmitted] = useState(false);
  const [repairData, setRepairData] = useState({
    deviceType: '',
    brand: '',
    model: '',
    issue: '',
    customerName: '',
    phone: '',
    email: '',
    address: '',
    preferredDate: '',
  });

  const steps = ['Device Info', 'Contact Details', 'Schedule', 'Confirmation'];

  const deviceTypes = ['Smartphone', 'Tablet', 'Smartwatch', 'Other'];
  const brands = {
    Smartphone: ['Samsung', 'Apple', 'OnePlus', 'Xiaomi', 'Oppo', 'Vivo', 'Realme', 'Other'],
    Tablet: ['Samsung', 'Apple', 'Lenovo', 'Other'],
    Smartwatch: ['Apple', 'Samsung', 'Fitbit', 'Other'],
    Other: ['Other']
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 0) {
      if (!repairData.deviceType.trim()) newErrors.deviceType = 'Device type is required';
      if (!repairData.brand.trim()) newErrors.brand = 'Brand is required';
      if (!repairData.model.trim()) newErrors.model = 'Model is required';
      if (!repairData.issue.trim()) newErrors.issue = 'Issue description is required';
      else if (repairData.issue.trim().length < 10) newErrors.issue = 'Please provide more details about the issue';
    }

    if (step === 1) {
      if (!repairData.customerName.trim()) newErrors.customerName = 'Full name is required';
      else if (repairData.customerName.trim().length < 2) newErrors.customerName = 'Name must be at least 2 characters';
      
      const phoneRegex = /^[0-9]{10}$/;
      if (!repairData.phone.trim()) newErrors.phone = 'Phone number is required';
      else if (!phoneRegex.test(repairData.phone.replace(/\D/g, ''))) newErrors.phone = 'Please enter a valid 10-digit phone number';
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!repairData.email.trim()) newErrors.email = 'Email is required';
      else if (!emailRegex.test(repairData.email)) newErrors.email = 'Please enter a valid email address';
      
      if (!repairData.address.trim()) newErrors.address = 'Address is required';
      else if (repairData.address.trim().length < 10) newErrors.address = 'Please provide complete address';
    }

    if (step === 2) {
      if (!repairData.preferredDate) newErrors.preferredDate = 'Preferred date is required';
      else {
        const selectedDate = new Date(repairData.preferredDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) newErrors.preferredDate = 'Please select a future date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleInputChange = (field) => (event) => {
    setRepairData({ ...repairData, [field]: event.target.value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handlePhoneChange = (event) => {
    const value = event.target.value.replace(/\D/g, '').slice(0, 10);
    setRepairData({ ...repairData, phone: value });
    if (errors.phone) {
      setErrors({ ...errors, phone: '' });
    }
  };

  const handleSubmit = () => {
    if (validateStep(activeStep)) {
      setSubmitted(true);
      // Here you would typically send the data to your backend
      console.log('Repair service booked:', repairData);
    }
  };

  const handleDeviceTypeChange = (event) => {
    const deviceType = event.target.value;
    setRepairData({ 
      ...repairData, 
      deviceType,
      brand: '', // Reset brand when device type changes
      model: '' // Reset model when device type changes
    });
    if (errors.deviceType) {
      setErrors({ ...errors, deviceType: '' });
    }
  };

  const repairServices = [
    {
      title: 'Screen Replacement',
      description: 'Cracked or broken screen repair',
      price: 'Starting from ₹999',
      icon: <Smartphone sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
    {
      title: 'Battery Replacement',
      description: 'Low battery life replacement',
      price: 'Starting from ₹799',
      icon: <BatteryStd sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
    {
      title: 'Software Issues',
      description: 'OS update, virus removal',
      price: 'Starting from ₹499',
      icon: <Computer sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
    {
      title: 'Camera Repair',
      description: 'Front & back camera issues',
      price: 'Starting from ₹699',
      icon: <CameraAlt sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
    {
      title: 'Charging Port',
      description: 'Charging port repair',
      price: 'Starting from ₹599',
      icon: <Power sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
    {
      title: 'Water Damage',
      description: 'Water damage repair service',
      price: 'Starting from ₹1299',
      icon: <WaterDrop sx={{ fontSize: 48, color: '#ff6b35' }} />,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h3" component="h1" gutterBottom textAlign="center" sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
          Mobile Repair Services
        </Typography>
        <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
          Professional repair services for all mobile brands
        </Typography>
      </motion.div>

      {/* Repair Services Grid */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {repairServices.map((service, index) => (
          <Grid item xs={12} sm={6} md={4} key={service.title}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card sx={{ 
                height: '100%', 
                textAlign: 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: 6,
                  border: '2px solid #ff6b35'
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {service.description}
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#ff6b35', fontWeight: 'bold' }}>
                    {service.price}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Repair Booking Form */}
      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Build /> Device Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.deviceType}>
                  <InputLabel>Device Type</InputLabel>
                  <Select
                    value={repairData.deviceType}
                    onChange={handleDeviceTypeChange}
                    label="Device Type"
                  >
                    {deviceTypes.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                  {errors.deviceType && (
                    <Typography variant="caption" color="error">
                      {errors.deviceType}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.brand}>
                  <InputLabel>Brand</InputLabel>
                  <Select
                    value={repairData.brand}
                    onChange={handleInputChange('brand')}
                    label="Brand"
                    disabled={!repairData.deviceType}
                  >
                    {repairData.deviceType && brands[repairData.deviceType]?.map((brand) => (
                      <MenuItem key={brand} value={brand}>{brand}</MenuItem>
                    ))}
                  </Select>
                  {errors.brand && (
                    <Typography variant="caption" color="error">
                      {errors.brand}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Model"
                  value={repairData.model}
                  onChange={handleInputChange('model')}
                  placeholder="e.g., iPhone 14, Galaxy S23"
                  error={!!errors.model}
                  helperText={errors.model}
                  disabled={!repairData.brand}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Issue Description"
                  value={repairData.issue}
                  onChange={handleInputChange('issue')}
                  placeholder="Describe the problem you're facing in detail..."
                  error={!!errors.issue}
                  helperText={errors.issue}
                />
              </Grid>
            </Grid>
          </motion.div>
        )}

        {activeStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Phone /> Contact Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={repairData.customerName}
                  onChange={handleInputChange('customerName')}
                  error={!!errors.customerName}
                  helperText={errors.customerName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={repairData.phone}
                  onChange={handlePhoneChange}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>+91</Typography>,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={repairData.email}
                  onChange={handleInputChange('email')}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Address"
                  value={repairData.address}
                  onChange={handleInputChange('address')}
                  placeholder="Your complete address for service"
                  error={!!errors.address}
                  helperText={errors.address}
                />
              </Grid>
            </Grid>
          </motion.div>
        )}

        {activeStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarToday /> Schedule Appointment
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Preferred Date"
                  value={repairData.preferredDate}
                  onChange={handleInputChange('preferredDate')}
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.preferredDate}
                  helperText={errors.preferredDate}
                  inputProps={{
                    min: new Date().toISOString().split('T')[0]
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Alert severity="info">
                  Our service hours are 9:00 AM - 7:00 PM, Monday to Saturday. 
                  Our technician will call you to confirm the exact time slot.
                </Alert>
              </Grid>
            </Grid>
          </motion.div>
        )}

        {activeStep === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Box textAlign="center" sx={{ py: 4 }}>
              <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              <Typography variant="h5" gutterBottom>
                Repair Service Booked Successfully!
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Our technician will contact you within 24 hours to confirm the appointment.
              </Typography>
              <Alert severity="success" sx={{ maxWidth: 400, mx: 'auto' }}>
                Booking Reference: CMC{Date.now().toString().slice(-6)}
              </Alert>
            </Box>
          </motion.div>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            onClick={handleBack}
            disabled={activeStep === 0}
            variant="outlined"
          >
            Back
          </Button>
          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={() => {
                setActiveStep(0);
                setRepairData({
                  deviceType: '',
                  brand: '',
                  model: '',
                  issue: '',
                  customerName: '',
                  phone: '',
                  email: '',
                  address: '',
                  preferredDate: '',
                });
                setSubmitted(false);
              }}
              sx={{ bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
            >
              Book Another Repair
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={activeStep === steps.length - 2 ? handleSubmit : handleNext}
              sx={{ bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
            >
              {activeStep === steps.length - 2 ? 'Submit Booking' : 'Next'}
            </Button>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default RepairService;