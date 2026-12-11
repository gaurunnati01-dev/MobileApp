import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Link,
  Alert,
  Divider,
} from '@mui/material';
import { VerifiedUser } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const { login, loginDemoUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
    setErrMsg('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setErrMsg('');
    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (error) {
      setErrMsg(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSignIn = () => {
    loginDemoUser();
    navigate('/');
  };

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '78vh', py: 7 }}>
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Paper elevation={0} sx={{ p: { xs: 3, sm: 4 }, border: '1px solid #E6DFD3', borderRadius: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom textAlign="center" sx={{ fontWeight: 800, color: '#1B1917' }}>
              Sign In to U-GAUR
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
              Access saved addresses, fast UPI/Card checkout, and live order tracking
            </Typography>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<VerifiedUser />}
              onClick={handleDemoSignIn}
              sx={{
                mb: 2.5,
                py: 1.25,
                borderColor: '#1B5E3A',
                color: '#1B5E3A',
                bgcolor: '#EAF4EE',
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': { bgcolor: '#DCEEE4', borderColor: '#124228' },
              }}
            >
              1-Click Demo Shopper Login (Ananya Verma)
            </Button>

            <Divider sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary">
                OR SIGN IN WITH EMAIL
              </Typography>
            </Divider>

            {errMsg && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errMsg}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                margin="normal"
                required
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  mt: 3,
                  mb: 2,
                  bgcolor: '#C85A17',
                  textTransform: 'none',
                  fontWeight: 700,
                  '&:hover': { bgcolor: '#9E430E' },
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>

              <Box textAlign="center">
                <Typography variant="body2">
                  New to U-GAUR?{' '}
                  <Link component={RouterLink} to="/register" underline="hover" sx={{ color: '#C85A17', fontWeight: 700 }}>
                    Create an account
                  </Link>
                </Typography>
              </Box>
            </form>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Login;
