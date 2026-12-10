import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Chip,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  LocalShipping,
  VerifiedUser,
  CompareArrows,
  Replay,
  CreditCard,
  Close,
  Smartphone,
  LaptopMac,
  Checkroom,
  Weekend,
  Headphones,
  Spa,
  Bolt,
  ArrowForward,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PondRippleSurface from '../components/effects/PondRippleSurface';
import BookFlipShowcase from '../components/effects/BookFlipShowcase';
import PhotoTrailStage from '../components/effects/PhotoTrailStage';
import {
  FALLBACK_PRODUCTS,
  fetchCatalogProducts,
  lookupPincodeLive,
  getProductFallbackSvg,
} from '../services/catalogApi';

const CATEGORIES = [
  'All',
  'Smartphones & Tech',
  'Laptops & Audio',
  'Fashion & Apparel',
  'Home & Living',
  'Accessories',
  'Daily Essentials',
];

const FLIPKART_TILES = [
  { label: 'Mobiles & 5G', category: 'Smartphones & Tech', icon: <Smartphone />, bg: '#FDF0E8', color: '#C85A17' },
  { label: 'Laptops & Pro', category: 'Laptops & Audio', icon: <LaptopMac />, bg: '#EDF4FC', color: '#1D4ED8' },
  { label: 'Fashion Studio', category: 'Fashion & Apparel', icon: <Checkroom />, bg: '#F4EEFA', color: '#6D28D9' },
  { label: 'Home & Kitchen', category: 'Home & Living', icon: <Weekend />, bg: '#EAF4EE', color: '#1B5E3A' },
  { label: 'MagSafe & Audio', category: 'Accessories', icon: <Headphones />, bg: '#FEF5E6', color: '#B45309' },
  { label: 'Beauty & Care', category: 'Daily Essentials', icon: <Spa />, bg: '#FCEEEF', color: '#BE185D' },
];

export default function Home() {
  const { addToCart, recentlyViewed, deliveryInfo, setDeliveryInfo } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [catalogSource, setCatalogSource] = useState('curated-seed');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const [pincode, setPincode] = useState(deliveryInfo?.pincode || '560001');
  const [checkingPin, setCheckingPin] = useState(false);

  const [inspectProduct, setInspectProduct] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Deal countdown state (4h 22m live tick)
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 22 * 60 + 18);

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 4 * 3600)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let active = true;
    fetchCatalogProducts().then(({ products: items, source }) => {
      if (!active) return;
      setProducts(items);
      setCatalogSource(source);
    });
    return () => {
      active = false;
    };
  }, []);

  const visibleProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'discount')
      return [...list].sort((a, b) => b.discountPercentage - a.discountPercentage);
    return list;
  }, [products, selectedCategory, searchText, sortBy]);

  // Amazon Quad Bento Buckets
  const quadBuckets = useMemo(() => {
    const topTech = products.filter((p) => p.category === 'Smartphones & Tech' || p.category === 'Laptops & Audio').slice(0, 4);
    const wardrobe = products.filter((p) => p.category === 'Fashion & Apparel').slice(0, 4);
    const home = products.filter((p) => p.category === 'Home & Living' || p.category === 'Daily Essentials').slice(0, 4);
    const bigDiscounts = [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 4);

    return [
      { title: 'Up to 35% off | Flagship Tech', items: topTech.length ? topTech : products.slice(0, 4), cat: 'Smartphones & Tech' },
      { title: 'Refresh Wardrobe | Bestsellers', items: wardrobe.length ? wardrobe : products.slice(0, 4), cat: 'Fashion & Apparel' },
      { title: 'Home, Kitchen & Care Picks', items: home.length ? home : products.slice(0, 4), cat: 'Home & Living' },
      { title: 'Lowest Prices Today | Super Deals', items: bigDiscounts, cat: 'All' },
    ];
  }, [products]);

  const handleToggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item._id === product._id);
      if (exists) return prev.filter((item) => item._id !== product._id);
      if (prev.length >= 3) return [...prev.slice(1), product];
      return [...prev, product];
    });
  };

  const handleCheckPincode = async (e) => {
    e.preventDefault();
    setCheckingPin(true);
    const res = await lookupPincodeLive(pincode);
    setCheckingPin(false);
    setDeliveryInfo(res);
  };

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '100vh', pb: 8 }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 2, md: 3 } }}>
        {/* Flipkart-Style Visual Category Quick-Jump Row */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.5, md: 2 },
            mb: 3,
            bgcolor: '#FFFFFF',
            border: '1px solid #E6DFD3',
            borderRadius: 2.5,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: 1.5,
          }}
        >
          {FLIPKART_TILES.map((tile) => (
            <Box
              key={tile.label}
              onClick={() => navigate(`/products?category=${encodeURIComponent(tile.category)}`)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.75,
                py: 1,
                px: 1,
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'transform 0.2s ease, background-color 0.2s ease',
                '&:hover': { bgcolor: '#FAF7F2', transform: 'translateY(-2px)' },
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '14px',
                  bgcolor: tile.bg,
                  color: tile.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {tile.icon}
              </Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#1B1917', textAlign: 'center' }}>
                {tile.label}
              </Typography>
            </Box>
          ))}
        </Paper>

        {/* Hero Zone: Pond Ripple Surface + 3D Book Flip Lookbook */}
        <PondRippleSurface
          sx={{
            bgcolor: '#F3EDE2',
            border: '1px solid #E6DFD3',
            borderRadius: 3.5,
            p: { xs: 2.5, sm: 4, md: 4.5 },
            mb: 3,
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} lg={6}>
              <Chip
                label={
                  catalogSource === 'live-api'
                    ? 'U-GAUR MARKETPLACE · LIVE API + INDIA POSTAL PINCODE'
                    : 'U-GAUR CURATED MARKETPLACE'
                }
                size="small"
                sx={{
                  bgcolor: '#FFFFFF',
                  border: '1px solid #E6DFD3',
                  color: '#C85A17',
                  fontWeight: 700,
                  fontSize: '0.68rem',
                  mb: 1.75,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.9rem', sm: '2.5rem', md: '2.9rem' },
                  fontWeight: 800,
                  color: '#1B1917',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  mb: 1.5,
                }}
              >
                Everyday shopping at scale, with honest delivery clarity.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#57534E', maxWidth: 560, mb: 2.75, lineHeight: 1.6 }}
              >
                Shop verified smartphones, laptops, fashion, and home essentials with live postal pincode ETA verification, Bank/UPI instant offers, side-by-side comparisons, and No-Cost EMI.
              </Typography>

              {/* Inline Live Postal Pincode SLA Checker */}
              <Box
                component="form"
                onSubmit={handleCheckPincode}
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1.25,
                  alignItems: 'center',
                  maxWidth: 460,
                  mb: 1.25,
                }}
              >
                <TextField
                  size="small"
                  label="Check delivery pincode (e.g. 560001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  inputProps={{ maxLength: 6 }}
                  sx={{ bgcolor: '#FFFFFF', borderRadius: 1.5, flex: 1, minWidth: 200 }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  disabled={checkingPin}
                  disableElevation
                  sx={{
                    bgcolor: '#17191C',
                    color: '#FFFFFF',
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2.5,
                    py: 1,
                    '&:hover': { bgcolor: '#2D3035' },
                  }}
                >
                  {checkingPin ? 'Checking...' : 'Verify ETA'}
                </Button>
              </Box>
              {deliveryInfo?.valid ? (
                <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700, display: 'block' }}>
                  ✓ Delivering to {deliveryInfo.hub || deliveryInfo.city} ({deliveryInfo.pincode}): {deliveryInfo.eta} · COD &amp; Free Shipping above ₹499
                </Typography>
              ) : (
                <Typography variant="caption" sx={{ color: '#B45309', fontWeight: 600 }}>
                  {deliveryInfo?.message}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12} lg={6}>
              <BookFlipShowcase
                items={products}
                onAddToCart={(item) => addToCart(item, 1)}
                onInspect={(item) => setInspectProduct(item)}
              />
            </Grid>
          </Grid>
        </PondRippleSurface>

        {/* Bank Offers & Live Countdown Deal Strip */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.75, sm: 2.25 },
            mb: 3,
            bgcolor: '#17191C',
            color: '#FFFFFF',
            borderRadius: 2.5,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Bolt sx={{ color: '#FDE047' }} />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                Flash Deals of the Day
              </Typography>
              <Typography variant="caption" sx={{ color: '#CBD5E1' }}>
                Extra 10% Instant Savings on HDFC/ICICI Cards &amp; U-GAUR UPI · Code: UGAUR10
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Chip
              label={`Ends in ${hrs}h : ${mins}m : ${secs}s`}
              sx={{ bgcolor: '#C85A17', color: '#FFFFFF', fontWeight: 800 }}
              className="tabular-nums"
            />
            <Button
              size="small"
              endIcon={<ArrowForward fontSize="small" />}
              onClick={() => navigate('/offers')}
              sx={{ color: '#FDE047', textTransform: 'none', fontWeight: 700 }}
            >
              All Coupons
            </Button>
          </Box>
        </Paper>

        {/* Lightning Deals Row (Amazon/Flipkart Claimed Meter Cards) */}
        <Box sx={{ mb: 3.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
              Lightning Deals · Up to 42% Off
            </Typography>
            <Button size="small" onClick={() => navigate('/offers')} sx={{ color: '#C85A17', fontWeight: 700, textTransform: 'none' }}>
              See all deals →
            </Button>
          </Box>
          <Grid container spacing={2}>
            {[...products]
              .sort((a, b) => b.discountPercentage - a.discountPercentage)
              .slice(0, 4)
              .map((deal) => (
                <Grid item xs={12} sm={6} md={3} key={deal._id}>
                  <Paper
                    elevation={0}
                    onClick={() => navigate(`/product/${deal._id}`)}
                    sx={{
                      p: 2,
                      bgcolor: '#FFFFFF',
                      border: '1px solid #E6DFD3',
                      borderRadius: 2.5,
                      cursor: 'pointer',
                      '&:hover': { borderColor: '#C85A17' },
                    }}
                  >
                    <Box sx={{ height: 118, bgcolor: '#FAF7F2', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 1, mb: 1.25 }}>
                      <img
                        src={deal.image}
                        alt={deal.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getProductFallbackSvg(deal);
                        }}
                        style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </Box>
                    <Chip label={`${deal.discountPercentage}% OFF`} size="small" sx={{ bgcolor: '#C85A17', color: '#FFFFFF', fontWeight: 800, height: 20, fontSize: '0.68rem', mb: 0.75 }} />
                    <Typography variant="body2" noWrap sx={{ fontWeight: 700, color: '#1B1917', mb: 0.4 }}>
                      {deal.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.75 }} className="tabular-nums">
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>₹{Number(deal.price).toLocaleString('en-IN')}</Typography>
                      <Typography variant="caption" sx={{ color: '#78716C', textDecoration: 'line-through' }}>₹{Number(deal.mrp).toLocaleString('en-IN')}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.35 }}>
                      <Typography variant="caption" sx={{ color: '#C85A17', fontWeight: 700, fontSize: '0.7rem' }}>
                        {deal.claimedPercent || 74}% claimed
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700, fontSize: '0.7rem' }}>
                        In stock
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={deal.claimedPercent || 74}
                      sx={{ height: 5, borderRadius: 3, bgcolor: '#F3EDE2', '& .MuiLinearProgress-bar': { bgcolor: '#C85A17' } }}
                    />
                  </Paper>
                </Grid>
              ))}
          </Grid>
        </Box>

        {/* Amazon Quad-Grid Curated Bento Cards */}
        <Grid container spacing={2.25} sx={{ mb: 3.5 }}>
          {quadBuckets.map((bucket) => (
            <Grid item xs={12} sm={6} lg={3} key={bucket.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  bgcolor: '#FFFFFF',
                  border: '1px solid #E6DFD3',
                  borderRadius: 2.5,
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1B1917', mb: 1.5 }}>
                  {bucket.title}
                </Typography>
                <Grid container spacing={1.25} sx={{ flex: 1 }}>
                  {bucket.items.slice(0, 4).map((item) => (
                    <Grid item xs={6} key={item._id}>
                      <Box
                        onClick={() => navigate(`/product/${item._id}`)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover img': { transform: 'scale(1.05)' },
                        }}
                      >
                        <Box
                          sx={{
                            height: 84,
                            bgcolor: '#FAF7F2',
                            borderRadius: 1.5,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            p: 1,
                            mb: 0.5,
                          }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = getProductFallbackSvg(item);
                            }}
                            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', transition: 'transform 0.2s ease' }}
                          />
                        </Box>
                        <Typography variant="caption" noWrap sx={{ display: 'block', fontWeight: 600, color: '#1B1917' }}>
                          {item.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700 }} className="tabular-nums">
                          ₹{Number(item.price).toLocaleString('en-IN')}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Button
                  size="small"
                  onClick={() =>
                    navigate(
                      bucket.cat === 'All'
                        ? '/products'
                        : `/products?category=${encodeURIComponent(bucket.cat)}`
                    )
                  }
                  sx={{
                    mt: 1.5,
                    p: 0,
                    justifyContent: 'flex-start',
                    color: '#C85A17',
                    textTransform: 'none',
                    fontWeight: 700,
                  }}
                >
                  Explore collection →
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Value Proposition Trust Strip */}
        <Grid container spacing={2} sx={{ mb: 3.5 }}>
          {[
            { icon: <LocalShipping fontSize="small" />, title: 'Free Delivery ₹499+', desc: 'Same-day hub dispatch' },
            { icon: <VerifiedUser fontSize="small" />, title: '100% Authentic', desc: 'GST bill on every order' },
            { icon: <CreditCard fontSize="small" />, title: 'No-Cost EMI', desc: 'Instant card & UPI split' },
            { icon: <Replay fontSize="small" />, title: '7-Day Replacement', desc: 'Zero-hassle pickup returns' },
          ].map((perk) => (
            <Grid item xs={6} md={3} key={perk.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: '#FFFFFF',
                  border: '1px solid #E6DFD3',
                  borderRadius: 2.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    bgcolor: '#FFF4ED',
                    color: '#C85A17',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {perk.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1B1917' }}>
                    {perk.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#57534E' }}>
                    {perk.desc}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Photo Trail Discovery Strip */}
        <PhotoTrailStage items={products} />

        {/* Category Filter + Sort Bar */}
        <Box
          sx={{
            mt: 4,
            mb: 3,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  sx={{
                    bgcolor: active ? '#17191C' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#1B1917',
                    border: '1px solid',
                    borderColor: active ? '#17191C' : '#E6DFD3',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                />
              );
            })}
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="Filter visible catalog..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              sx={{ bgcolor: '#FFFFFF', minWidth: 200 }}
            />
            <FormControl size="small" sx={{ minWidth: 165, bgcolor: '#FFFFFF' }}>
              <InputLabel>Sort By</InputLabel>
              <Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="featured">Featured Picks</MenuItem>
                <MenuItem value="price-asc">Price: Low to High</MenuItem>
                <MenuItem value="price-desc">Price: High to Low</MenuItem>
                <MenuItem value="rating">Customer Rating</MenuItem>
                <MenuItem value="discount">Biggest Savings</MenuItem>
              </Select>
            </FormControl>
            <Button
              size="small"
              variant="outlined"
              onClick={() => navigate('/products')}
              sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#C85A17', color: '#C85A17' }}
            >
              View All Filters →
            </Button>
          </Box>
        </Box>

        {/* Product Catalog Grid */}
        <Grid container spacing={2.5}>
          {visibleProducts.slice(0, 16).map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <ProductCard
                product={product}
                isCompared={compareList.some((i) => i._id === product._id)}
                onToggleCompare={handleToggleCompare}
                onQuickInspect={(item) => setInspectProduct(item)}
              />
            </Grid>
          ))}
        </Grid>

        {/* Recently Viewed Section (if any) */}
        {recentlyViewed.length > 0 && (
          <Box sx={{ mt: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917', mb: 2 }}>
              Recently Viewed Items
            </Typography>
            <Grid container spacing={2}>
              {recentlyViewed.slice(0, 4).map((item) => (
                <Grid item xs={6} sm={3} key={item._id}>
                  <Paper
                    elevation={0}
                    onClick={() => navigate(`/product/${item._id}`)}
                    sx={{
                      p: 1.5,
                      bgcolor: '#FFFFFF',
                      border: '1px solid #E6DFD3',
                      borderRadius: 2,
                      cursor: 'pointer',
                      '&:hover': { borderColor: '#C85A17' },
                    }}
                  >
                    <Box sx={{ height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getProductFallbackSvg(item);
                        }}
                        style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </Box>
                    <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>{item.name}</Typography>
                    <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700 }}>
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>

      {/* Floating Comparison Bar */}
      {compareList.length > 0 && (
        <Paper
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1200,
            px: 2.5,
            py: 1.25,
            bgcolor: '#17191C',
            color: '#FFFFFF',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <CompareArrows sx={{ color: '#E0793B' }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {compareList.length} selected for comparison
          </Typography>
          <Button
            size="small"
            variant="contained"
            disabled={compareList.length < 2}
            onClick={() => setCompareOpen(true)}
            sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700 }}
          >
            Compare Now
          </Button>
          <Button
            size="small"
            onClick={() => setCompareList([])}
            sx={{ color: '#CBD5E1', textTransform: 'none' }}
          >
            Clear
          </Button>
        </Paper>
      )}

      {/* Side-by-Side Comparison Modal */}
      <Dialog open={compareOpen} onClose={() => setCompareOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800 }}>
          Side-by-Side Specification Comparison
          <Button size="small" onClick={() => setCompareOpen(false)} startIcon={<Close />}>
            Close
          </Button>
        </DialogTitle>
        <DialogContent dividers>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Metric</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id} sx={{ fontWeight: 700 }}>{item.name}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Price</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id} sx={{ fontWeight: 800, color: '#C85A17' }}>
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Rating</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id}>{item.rating} / 5</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Warranty</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id}>{item.warrantyInformation}</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Delivery</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id}>{item.shippingInformation}</TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </DialogContent>
      </Dialog>

      {/* Product Quick Inspect Modal */}
      <Dialog open={Boolean(inspectProduct)} onClose={() => setInspectProduct(null)} maxWidth="sm" fullWidth>
        {inspectProduct && (
          <>
            <DialogTitle sx={{ fontWeight: 800 }}>{inspectProduct.name}</DialogTitle>
            <DialogContent dividers>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5 }}>
                <Box
                  sx={{
                    width: { xs: '100%', sm: 200 },
                    height: 200,
                    bgcolor: '#FAF7F2',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={inspectProduct.image}
                    alt={inspectProduct.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getProductFallbackSvg(inspectProduct);
                    }}
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                  />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#1B1917', mb: 0.5 }} className="tabular-nums">
                    ₹{Number(inspectProduct.price).toLocaleString('en-IN')}
                  </Typography>
                  <Alert severity="success" sx={{ py: 0.25, mb: 1.5 }}>
                    {inspectProduct.shippingInformation} · {inspectProduct.warrantyInformation}
                  </Alert>
                  <Typography variant="body2" sx={{ color: '#57534E', lineHeight: 1.6 }}>
                    {inspectProduct.description}
                  </Typography>
                </Box>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setInspectProduct(null)} sx={{ textTransform: 'none' }}>Close</Button>
              <Button
                variant="outlined"
                onClick={() => {
                  const id = inspectProduct._id;
                  setInspectProduct(null);
                  navigate(`/product/${id}`);
                }}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Full Details
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  addToCart(inspectProduct, 1);
                  setInspectProduct(null);
                }}
                sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700 }}
              >
                Add to Cart
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
