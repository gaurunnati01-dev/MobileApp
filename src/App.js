import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Snackbar, Alert } from '@mui/material';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import RepairService from './pages/RepairService';
import Offers from './pages/offers';
import Login from './pages/Login';
import Register from './pages/Register';

const ugaurTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#C85A17',
      light: '#E0793B',
      dark: '#9E430E',
    },
    secondary: {
      main: '#1B5E3A',
      light: '#2D8254',
      dark: '#124228',
    },
    background: {
      default: '#FAF7F2',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1B1917',
      secondary: '#57534E',
    },
  },
  typography: {
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
    h1: { letterSpacing: '-0.025em', fontWeight: 800 },
    h2: { letterSpacing: '-0.025em', fontWeight: 700 },
    h3: { letterSpacing: '-0.02em', fontWeight: 700 },
    h4: { letterSpacing: '-0.02em', fontWeight: 700 },
    h5: { letterSpacing: '-0.015em', fontWeight: 700 },
    h6: { letterSpacing: '-0.01em', fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
});

function ToastHost() {
  const { toast, dismissToast } = useCart();
  return (
    <Snackbar
      open={Boolean(toast?.open)}
      autoHideDuration={2600}
      onClose={dismissToast}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert onClose={dismissToast} severity={toast?.severity || 'success'} variant="filled" sx={{ fontWeight: 600 }}>
        {toast?.message}
      </Alert>
    </Snackbar>
  );
}

function App() {
  return (
    <ThemeProvider theme={ugaurTheme}>
      <CssBaseline />
      <AuthProvider>
        <CartProvider>
          <Router>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FAF7F2' }}>
              <Navbar />
              <main style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/repair" element={<RepairService />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </main>
              <Footer />
              <ToastHost />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
