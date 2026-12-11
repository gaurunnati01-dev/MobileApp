import React, { useState, useEffect, useRef } from 'react';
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
  Drawer,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Divider,
  Select,
  Paper,
  Chip,
  LinearProgress,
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
  FavoriteBorder,
  Favorite,
  ReceiptLong,
  DeleteOutline,
  Close,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  STORE_CATEGORIES,
  lookupPincodeLive,
  searchProductsAutocomplete,
} from '../services/catalogApi';

export default function Navbar() {
  const {
    getCartItemsCount,
    getCartTotal,
    wishlist,
    toggleWishlist,
    addToCart,
    orders,
    advanceOrderStage,
    reorderItems,
    deliveryInfo,
    setDeliveryInfo,
  } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [searchCategory, setSearchCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [pincodeDialog, setPincodeDialog] = useState(false);
  const [pincodeInput, setPincodeInput] = useState(deliveryInfo?.pincode || '560001');
  const [pincodeFeedback, setPincodeFeedback] = useState(null);
  const [checkingPin, setCheckingPin] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  const searchWrapRef = useRef(null);

  useEffect(() => {
    const q = searchTerm.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      searchProductsAutocomplete(q).then((hits) => setSuggestions(hits));
    }, 220);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('search', searchTerm.trim());
    if (searchCategory && searchCategory !== 'All') params.set('category', searchCategory);
    const qs = params.toString();
    navigate(qs ? `/products?${qs}` : '/products');
  };

  const handleApplyPincode = async () => {
    setCheckingPin(true);
    const res = await lookupPincodeLive(pincodeInput);
    setCheckingPin(false);
    setPincodeFeedback(res);
    if (res.valid) {
      setDeliveryInfo(res);
      setTimeout(() => setPincodeDialog(false), 350);
    }
  };

  const cartCount = getCartItemsCount ? getCartItemsCount() : 0;
  const cartTotal = getCartTotal ? getCartTotal() : 0;

  return (
    <Box sx={{ position: 'sticky', top: 0, zIndex: 1100 }}>
      {/* Primary Amazon/Flipkart Header Bar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: '#131921',
          color: '#FFFFFF',
          borderBottom: '1px solid #262E3A',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ gap: { xs: 1, sm: 1.75 }, py: 0.75, flexWrap: 'wrap' }}>
            {/* U-GAUR Brand */}
            <Box
              onClick={() => navigate('/')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                mr: { md: 0.5 },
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
                  sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.02, color: '#FFFFFF' }}
                >
                  U-GAUR
                </Typography>
                <Typography variant="caption" sx={{ color: '#F3D0B8', fontSize: '0.64rem', display: 'block' }}>
                  Smart Marketplace
                </Typography>
              </Box>
            </Box>

            {/* Live Pincode Selector */}
            <Button
              size="small"
              startIcon={<LocationOn sx={{ color: '#E0793B' }} />}
              onClick={() => {
                setPincodeFeedback(null);
                setPincodeDialog(true);
              }}
              sx={{
                display: { xs: 'none', lg: 'inline-flex' },
                color: '#E7E5E4',
                textTransform: 'none',
                textAlign: 'left',
                border: '1px solid #2A3441',
                borderRadius: 1.5,
                px: 1.25,
                py: 0.45,
                lineHeight: 1.15,
                '&:hover': { bgcolor: '#1D2530', borderColor: '#57534E' },
              }}
            >
              <Box>
                <Typography variant="caption" sx={{ color: '#CBD5E1', display: 'block', fontSize: '0.64rem' }}>
                  Deliver to {deliveryInfo?.city ? `${deliveryInfo.city} ${deliveryInfo.pincode}` : 'India'}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.74rem' }}>
                  {deliveryInfo?.eta || 'Select Pincode'}
                </Typography>
              </Box>
            </Button>

            {/* Scoped Amazon Search Bar + Live Autocomplete */}
            <Box
              ref={searchWrapRef}
              sx={{
                position: 'relative',
                flexGrow: 1,
                maxWidth: { md: 640 },
                minWidth: { xs: '100%', sm: 260 },
                order: { xs: 3, sm: 0 },
              }}
            >
              <Box
                component="form"
                onSubmit={handleSearch}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  bgcolor: '#FFFFFF',
                  borderRadius: 2,
                  overflow: 'hidden',
                  border: '2px solid transparent',
                  '&:focus-within': { borderColor: '#C85A17' },
                }}
              >
                <Select
                  size="small"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  variant="standard"
                  disableUnderline
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    bgcolor: '#F3EDE2',
                    color: '#1B1917',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    px: 1.25,
                    py: 0.85,
                    borderRight: '1px solid #E6DFD3',
                    maxWidth: 155,
                  }}
                >
                  {STORE_CATEGORIES.map((c) => (
                    <MenuItem key={c.id} value={c.id} sx={{ fontSize: '0.84rem' }}>
                      {c.label}
                    </MenuItem>
                  ))}
                </Select>
                <InputBase
                  placeholder="Search U-GAUR for smartphones, laptops, fashion, home..."
                  value={searchTerm}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSuggestions(true);
                  }}
                  sx={{
                    flex: 1,
                    px: 1.5,
                    py: 0.65,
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

              {/* Autocomplete Suggestions Popover */}
              {showSuggestions && suggestions.length > 0 && (
                <Paper
                  elevation={8}
                  sx={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    right: 0,
                    zIndex: 1300,
                    borderRadius: 2,
                    border: '1px solid #E6DFD3',
                    overflow: 'hidden',
                  }}
                >
                  {suggestions.map((hit) => (
                    <Box
                      key={hit._id}
                      onClick={() => {
                        setShowSuggestions(false);
                        navigate(`/product/${hit._id}`);
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 1.5,
                        py: 1,
                        cursor: 'pointer',
                        borderBottom: '1px solid #F3EDE2',
                        '&:hover': { bgcolor: '#FAF7F2' },
                      }}
                    >
                      <img
                        src={hit.image}
                        alt={hit.name}
                        style={{ width: 38, height: 38, objectFit: 'contain', borderRadius: 4, background: '#FAF7F2' }}
                      />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" noWrap sx={{ fontWeight: 600, color: '#1B1917' }}>
                          {hit.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#57534E' }}>
                          {hit.category} · ★ {hit.rating}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#1B5E3A' }} className="tabular-nums">
                        ₹{Number(hit.price).toLocaleString('en-IN')}
                      </Typography>
                    </Box>
                  ))}
                </Paper>
              )}
            </Box>

            {/* Right Utility Controls: Orders, Wishlist, Cart, Account */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 }, ml: 'auto' }}>
              <Button
                size="small"
                startIcon={<ReceiptLong sx={{ fontSize: 16 }} />}
                onClick={() => setOrdersOpen(true)}
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  color: '#E7E5E4',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Orders ({orders.length})
              </Button>

              <IconButton
                color="inherit"
                onClick={() => setWishlistOpen(true)}
                aria-label="Wishlist"
                sx={{ color: '#FFFFFF' }}
              >
                <Badge
                  badgeContent={wishlist.length}
                  sx={{ '& .MuiBadge-badge': { bgcolor: '#1B5E3A', color: '#FFFFFF' } }}
                >
                  <FavoriteBorder fontSize="small" />
                </Badge>
              </IconButton>

              <Button
                onClick={() => navigate('/cart')}
                aria-label="Shopping Cart"
                sx={{
                  color: '#FFFFFF',
                  textTransform: 'none',
                  borderRadius: 1.5,
                  px: 1.25,
                  '&:hover': { bgcolor: '#1D2530' },
                }}
                startIcon={
                  <Badge
                    badgeContent={cartCount}
                    sx={{ '& .MuiBadge-badge': { bgcolor: '#C85A17', color: '#FFFFFF' } }}
                  >
                    <ShoppingCart fontSize="small" />
                  </Badge>
                }
              >
                <Box sx={{ display: { xs: 'none', xl: 'block' }, textAlign: 'left', ml: 0.5 }}>
                  <Typography variant="caption" sx={{ display: 'block', fontSize: '0.65rem', color: '#CBD5E1', lineHeight: 1 }}>
                    Cart
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.75rem' }} className="tabular-nums">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </Typography>
                </Box>
              </Button>

              {user ? (
                <>
                  <Button
                    size="small"
                    startIcon={<Person fontSize="small" />}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{ color: '#FFFFFF', textTransform: 'none', fontWeight: 600 }}
                  >
                    {user.name?.split(' ')[0] || 'Account'}
                  </Button>
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                    <MenuItem onClick={() => { setAnchorEl(null); setOrdersOpen(true); }}>
                      <ReceiptLong fontSize="small" sx={{ mr: 1 }} /> My Orders ({orders.length})
                    </MenuItem>
                    <MenuItem onClick={() => { setAnchorEl(null); setWishlistOpen(true); }}>
                      <Favorite fontSize="small" sx={{ mr: 1, color: '#C85A17' }} /> Wishlist ({wishlist.length})
                    </MenuItem>
                    <MenuItem onClick={() => { setAnchorEl(null); logout(); }}>
                      <Logout fontSize="small" sx={{ mr: 1 }} /> Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => navigate('/login')}
                  sx={{
                    color: '#FFFFFF',
                    borderColor: '#3D4858',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    px: 1.5,
                    '&:hover': { borderColor: '#FFFFFF', bgcolor: '#1D2530' },
                  }}
                >
                  Sign In
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Secondary Flipkart/Amazon Quick Category Strip */}
      <Box
        sx={{
          bgcolor: '#232F3E',
          color: '#F1F5F9',
          py: 0.55,
        }}
      >
        <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, overflowX: 'auto' }}>
          <Button
            size="small"
            startIcon={<Storefront sx={{ fontSize: 15, color: '#E0793B' }} />}
            onClick={() => navigate('/products')}
            sx={{
              color: '#FFFFFF',
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '0.78rem',
              whiteSpace: 'nowrap',
            }}
          >
            All Categories
          </Button>
          {STORE_CATEGORIES.filter((c) => c.id !== 'All').map((cat) => (
            <Button
              key={cat.id}
              size="small"
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.id)}`)}
              sx={{
                color: '#E2E8F0',
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.78rem',
                whiteSpace: 'nowrap',
                '&:hover': { color: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              {cat.label}
            </Button>
          ))}
          <Button
            size="small"
            startIcon={<LocalOffer sx={{ fontSize: 14, color: '#FDE047' }} />}
            onClick={() => navigate('/offers')}
            sx={{ color: '#FDE047', textTransform: 'none', fontWeight: 700, fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            Today's Deals
          </Button>
          <Button
            size="small"
            startIcon={<Build sx={{ fontSize: 14 }} />}
            onClick={() => navigate('/repair')}
            sx={{ color: '#CBD5E1', textTransform: 'none', fontWeight: 500, fontSize: '0.78rem', whiteSpace: 'nowrap', ml: 'auto' }}
          >
            Care &amp; Repair
          </Button>
        </Container>
      </Box>

      {/* Pincode Serviceability Modal (Live India Postal API) */}
      <Dialog open={pincodeDialog} onClose={() => setPincodeDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Choose Delivery Location</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Verify real-time delivery SLA, post office hub, and Cash on Delivery eligibility via India Postal Pincode API.
          </Typography>
          <TextField
            fullWidth
            size="small"
            label="6-digit Indian Pincode"
            value={pincodeInput}
            onChange={(e) => setPincodeInput(e.target.value)}
            inputProps={{ maxLength: 6 }}
            placeholder="e.g. 560001 or 244001"
          />
          {pincodeFeedback && !pincodeFeedback.valid && (
            <Alert severity="warning" sx={{ mt: 1.5 }}>{pincodeFeedback.message}</Alert>
          )}
          {deliveryInfo?.valid && (
            <Alert severity="success" sx={{ mt: 1.5 }}>
              <strong>{deliveryInfo.hub || deliveryInfo.city}</strong> ({deliveryInfo.pincode}): {deliveryInfo.eta} · COD &amp; Free Shipping ₹499+
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPincodeDialog(false)} sx={{ textTransform: 'none' }}>Close</Button>
          <Button
            variant="contained"
            disabled={checkingPin}
            onClick={handleApplyPincode}
            sx={{ bgcolor: '#C85A17', textTransform: 'none', '&:hover': { bgcolor: '#9E430E' } }}
          >
            {checkingPin ? 'Checking...' : 'Apply Pincode'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Wishlist Drawer */}
      <Drawer anchor="right" open={wishlistOpen} onClose={() => setWishlistOpen(false)}>
        <Box sx={{ width: { xs: 320, sm: 380 }, p: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Your Wishlist ({wishlist.length})</Typography>
            <IconButton onClick={() => setWishlistOpen(false)}><Close /></IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />
          {wishlist.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Save products using the heart icon to compare or purchase later.
            </Typography>
          ) : (
            <List disablePadding>
              {wishlist.map((item) => (
                <ListItem
                  key={item._id}
                  sx={{ px: 0, py: 1.25, borderBottom: '1px solid #F0EAE0', alignItems: 'flex-start' }}
                >
                  <ListItemAvatar>
                    <Avatar variant="rounded" src={item.image} sx={{ width: 52, height: 52, bgcolor: '#FAF7F2' }} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, cursor: 'pointer' }}
                        onClick={() => {
                          setWishlistOpen(false);
                          navigate(`/product/${item._id}`);
                        }}
                      >
                        {item.name}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 800, color: '#1B5E3A' }}>
                          ₹{Number(item.price).toLocaleString('en-IN')}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 0.75 }}>
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => addToCart(item, 1)}
                            sx={{ bgcolor: '#C85A17', textTransform: 'none', fontSize: '0.72rem', py: 0.3 }}
                          >
                            Move to Cart
                          </Button>
                          <IconButton size="small" onClick={() => toggleWishlist(item)}>
                            <DeleteOutline fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Drawer>

      {/* Orders Drawer */}
      <Drawer anchor="right" open={ordersOpen} onClose={() => setOrdersOpen(false)}>
        <Box sx={{ width: { xs: 330, sm: 420 }, p: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Your Orders ({orders.length})</Typography>
            <IconButton onClick={() => setOrdersOpen(false)}><Close /></IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />
          {orders.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No orders placed yet. Complete checkout on any product to view live payment receipts and order tracking here.
            </Typography>
          ) : (
            orders.map((ord) => {
              const stage = Number(ord.trackingStage ?? 0);
              const progressPct = ((stage + 1) / 4) * 100;
              return (
                <Paper key={ord.orderId} elevation={0} sx={{ p: 2, mb: 1.75, border: '1px solid #E6DFD3', borderRadius: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5, gap: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{ord.orderId}</Typography>
                    <Chip
                      label={ord.status}
                      size="small"
                      sx={{ bgcolor: '#EAF4EE', color: '#1B5E3A', fontWeight: 700, fontSize: '0.68rem' }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                    {new Date(ord.createdAt).toLocaleString()} · {ord.maskedInstrument || ord.paymentMethod?.toUpperCase()}
                  </Typography>
                  {ord.transactionId && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>
                      Txn: <strong>{ord.transactionId}</strong> · {ord.paymentStatus || 'CAPTURED'}
                    </Typography>
                  )}

                  {/* Fulfillment Progress */}
                  <Box sx={{ my: 1.25 }}>
                    <LinearProgress
                      variant="determinate"
                      value={progressPct}
                      sx={{ height: 6, borderRadius: 3, bgcolor: '#F3EDE2', '& .MuiLinearProgress-bar': { bgcolor: '#1B5E3A' } }}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                      {['Confirmed', 'Packed', 'Shipped', 'Delivered'].map((lbl, idx) => (
                        <Typography
                          key={lbl}
                          variant="caption"
                          sx={{
                            fontSize: '0.65rem',
                            fontWeight: idx <= stage ? 800 : 500,
                            color: idx <= stage ? '#1B5E3A' : '#9CA3AF',
                          }}
                        >
                          {lbl}
                        </Typography>
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>
                      ₹{Number(ord.total || 0).toLocaleString('en-IN')} ({ord.items?.length || 0} items)
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 0.75 }}>
                      {stage < 3 && (
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => advanceOrderStage(ord.orderId)}
                          sx={{ textTransform: 'none', fontSize: '0.7rem', py: 0.25, borderColor: '#1B5E3A', color: '#1B5E3A' }}
                        >
                          Next Stage
                        </Button>
                      )}
                      {ord.items?.length > 0 && (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => {
                            reorderItems(ord.items);
                            setOrdersOpen(false);
                            navigate('/cart');
                          }}
                          sx={{ bgcolor: '#C85A17', textTransform: 'none', fontSize: '0.7rem', py: 0.25 }}
                        >
                          Reorder
                        </Button>
                      )}
                    </Box>
                  </Box>
                </Paper>
              );
            })
          )}
        </Box>
      </Drawer>
    </Box>
  );
}
