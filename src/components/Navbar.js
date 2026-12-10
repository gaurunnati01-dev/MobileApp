import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  InputBase,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  Person,
  LocationOn,
  LocalOffer,
  Build,
  Storefront,
  Logout,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { checkPincodeServiceability } from '../services/catalogApi';

const QUICK_CATEGORIES = [
  'All Categories',
  'Smartphones & Tech',
  'Fashion & Apparel',
  'Home & Living',
  'Accessories',
  'Daily Essentials',
];

export default function Navbar() {
  const { getCartItemsCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [pincodeDialog, setPincodeDialog] = useState(false);
  const [pincodeInput, setPincodeInput] = useState('560001');
  const [deliveryInfo, setDeliveryInfo] = useState(() => checkPincodeServiceability('560001'));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products');
  };

  const handleApplyPincode = () => {
    const res = checkPincodeServiceability(pincodeInput);
    setDeliveryInfo(res);
    if (res.valid) setPincodeDialog(false);
  };

  return (
    <Box sx={{ position: 'sticky', top: 0, zIndex: 1100 }}>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: '#17191C',
          color: '#FFFFFF',
          borderBottom: '1px solid #2A2D32',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ gap: { xs: 1, sm: 2 }, py: 0.75, flexWrap: 'wrap' }}>
            {/* U-GAUR Brand */}
            <Box
              onClick={() => navigate('/')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                mr: { md: 1 },
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  bgcolor: '#C85A17',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1rem',
                }}
              >
                U
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05, color: '#FFFFFF' }}
                >
                  U-GAUR
                </Typography>
                <Typography variant="caption" sx={{ color: '#A8A29E', fontSize: '0.68rem', display: 'block' }}>
                  Smart Commerce
                </Typography>
              </Box>
            </Box>

            {/* Pincode Location Pill */}
            <Button
              size="small"
              startIcon={<LocationOn sx={{ color: '#E0793B' }} />}
              onClick={() => setPincodeDialog(true)}
              sx={{
                display: { xs: 'none', lg: 'inline-flex' },
                color: '#E7E5E4',
                textTransform: 'none',
                textAlign: 'left',
                border: '1px solid #2E3238',
                borderRadius: 2,
                px: 1.5,
                py: 0.5,
                lineHeight: 1.15,
                '&:hover': { bgcolor: '#23262B', borderColor: '#57534E' },
              }}
            >
              <Box>
                <Typography variant="caption" sx={{ color: '#A8A29E', display: 'block', fontSize: '0.65rem' }}>
                  Deliver to {deliveryInfo.valid ? deliveryInfo.pincode : 'India'}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#FFFFFF', fontSize: '0.75rem' }}>
                  {deliveryInfo.valid ? deliveryInfo.eta : 'Select Pincode'}
                </Typography>
              </Box>
            </Button>

            {/* Scoped Amazon/Flipkart Style Search Bar */}
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                flexGrow: 1,
                display: 'flex',
                alignItems: 'center',
                bgcolor: '#FFFFFF',
                borderRadius: 2,
                overflow: 'hidden',
                maxWidth: { md: 580 },
                minWidth: { xs: '100%', sm: 240 },
                order: { xs: 3, sm: 0 },
              }}
            >
              <InputBase
                placeholder="Search smartphones, headphones, fashion, home essentials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  flex: 1,
                  px: 1.75,
                  py: 0.7,
                  fontSize: '0.9rem',
                  color: '#1B1917',
                }}
              />
              <Button
                type="submit"
                variant="contained"
                disableElevation
                sx={{
                  bgcolor: '#C85A17',
                  color: '#FFFFFF',
                  borderRadius: 0,
                  px: 2.2,
                  py: 1,
                  minWidth: 'auto',
                  '&:hover': { bgcolor: '#9E430E' },
                }}
                aria-label="Search products"
              >
                <Search fontSize="small" />
              </Button>
            </Box>

            {/* Right Utility Controls */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, ml: 'auto' }}>
              <Button
                size="small"
                startIcon={<LocalOffer sx={{ fontSize: 16 }} />}
                onClick={() => navigate('/offers')}
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  color: '#E7E5E4',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Deals
              </Button>
              <Button
                size="small"
                startIcon={<Build sx={{ fontSize: 16 }} />}
                onClick={() => navigate('/repair')}
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  color: '#E7E5E4',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Care &amp; Repair
              </Button>

              <IconButton
                color="inherit"
                onClick={() => navigate('/cart')}
                aria-label="Shopping Cart"
                sx={{ color: '#FFFFFF' }}
              >
                <Badge
                  badgeContent={getCartItemsCount ? getCartItemsCount() : 0}
                  sx={{ '& .MuiBadge-badge': { bgcolor: '#C85A17', color: '#FFFFFF' } }}
                >
                  <ShoppingCart fontSize="small" />
                </Badge>
              </IconButton>

              {user ? (
                <>
                  <IconButton
                    color="inherit"
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    aria-label="Account menu"
                  >
                    <Person fontSize="small" />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => setAnchorEl(null)}
                  >
                    <MenuItem disabled>{user.name || user.email}</MenuItem>
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        logout?.();
                      }}
                    >
                      <Logout fontSize="small" sx={{ mr: 1 }} /> Sign out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  size="small"
                  onClick={() => navigate('/login')}
                  sx={{
                    color: '#FFFFFF',
                    border: '1px solid #3A3F47',
                    borderRadius: 2,
                    textTransform: 'none',
                    px: 1.5,
                    fontWeight: 600,
                  }}
                >
                  Sign In
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Secondary Category Strip */}
      <Box sx={{ bgcolor: '#FFFFFF', borderBottom: '1px solid #E6DFD3' }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              py: 1,
              overflowX: 'auto',
              whiteSpace: 'nowrap',
            }}
          >
            <Button
              size="small"
              startIcon={<Storefront fontSize="small" />}
              onClick={() => navigate('/products')}
              sx={{ color: '#1B1917', fontWeight: 700, textTransform: 'none', fontSize: '0.8rem' }}
            >
              All Storefront
            </Button>
            {QUICK_CATEGORIES.slice(1).map((cat) => (
              <Button
                key={cat}
                size="small"
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat)}`)}
                sx={{
                  color: '#57534E',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  '&:hover': { color: '#C85A17', bgcolor: '#FAF7F2' },
                }}
              >
                {cat}
              </Button>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Pincode Serviceability Dialog */}
      <Dialog open={pincodeDialog} onClose={() => setPincodeDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Check Delivery Speed &amp; COD</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#57534E', mb: 2 }}>
            Enter your 6-digit Indian pincode to check express warehouse eligibility.
          </Typography>
          <TextField
            fullWidth
            label="Pincode"
            value={pincodeInput}
            onChange={(e) => setPincodeInput(e.target.value)}
            inputProps={{ maxLength: 6 }}
            size="small"
          />
          {!deliveryInfo.valid && (
            <Alert severity="warning" sx={{ mt: 1.5 }}>
              {deliveryInfo.message}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPincodeDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleApplyPincode}
            sx={{ bgcolor: '#C85A17', '&:hover': { bgcolor: '#9E430E' } }}
          >
            Update Pincode
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
