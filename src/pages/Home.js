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
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
} from '@mui/material';
import {
  LocalShipping,
  VerifiedUser,
  CompareArrows,
  Replay,
  CreditCard,
  Close,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PondRippleSurface from '../components/effects/PondRippleSurface';
import BookFlipShowcase from '../components/effects/BookFlipShowcase';
import PhotoTrailStage from '../components/effects/PhotoTrailStage';
import {
  fetchCatalogProducts,
  checkPincodeServiceability,
} from '../services/catalogApi';

const CATEGORIES = [
  'All',
  'Smartphones & Tech',
  'Fashion & Apparel',
  'Home & Living',
  'Accessories',
  'Daily Essentials',
];

export default function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [catalogSource, setCatalogSource] = useState('loading');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const [pincode, setPincode] = useState('560001');
  const [pincodeResult, setPincodeResult] = useState(() =>
    checkPincodeServiceability('560001')
  );

  const [inspectProduct, setInspectProduct] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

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

  const handleToggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item._id === product._id);
      if (exists) return prev.filter((item) => item._id !== product._id);
      if (prev.length >= 3) return [...prev.slice(1), product];
      return [...prev, product];
    });
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    setPincodeResult(checkPincodeServiceability(pincode));
  };

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '100vh', pb: 8 }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 3.5 } }}>
        {/* Hero Zone: Pond Ripple Surface + Book Flip Lookbook */}
        <PondRippleSurface
          sx={{
            bgcolor: '#F3EDE2',
            border: '1px solid #E6DFD3',
            borderRadius: 3.5,
            p: { xs: 2.5, sm: 4, md: 5 },
            mb: 3.5,
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} lg={6}>
              <Chip
                label={
                  catalogSource === 'live-api'
                    ? 'U-GAUR CURATED MARKETPLACE · LIVE API CATALOG'
                    : 'U-GAUR CURATED MARKETPLACE'
                }
                size="small"
                sx={{
                  bgcolor: '#FFFFFF',
                  border: '1px solid #E6DFD3',
                  color: '#C85A17',
                  fontWeight: 700,
                  fontSize: '0.7rem',
                  mb: 2,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' },
                  fontWeight: 800,
                  color: '#1B1917',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  mb: 1.5,
                }}
              >
                Built for everyday shopping, backed by real delivery clarity.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: '#57534E', maxWidth: 560, mb: 3, lineHeight: 1.6 }}
              >
                Shop verified electronics, wardrobe staples, and home gear with upfront pincode SLA estimates, side-by-side product comparisons, and No-Cost EMI breakdowns.
              </Typography>

              {/* Inline Pincode ETA Checker */}
              <Box
                component="form"
                onSubmit={handleCheckPincode}
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1.25,
                  alignItems: 'center',
                  maxWidth: 460,
                  mb: 1.5,
                }}
              >
                <TextField
                  size="small"
                  label="Check delivery pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  inputProps={{ maxLength: 6 }}
                  sx={{ bgcolor: '#FFFFFF', borderRadius: 1.5, flex: 1, minWidth: 180 }}
                />
                <Button
                  type="submit"
                  variant="contained"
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
                  Verify ETA
                </Button>
              </Box>
              {pincodeResult.valid ? (
                <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 700 }}>
                  ✓ Pincode {pincodeResult.pincode}: Delivery {pincodeResult.eta} · COD &amp; Free Shipping above ₹499
                </Typography>
              ) : (
                <Typography variant="caption" sx={{ color: '#B45309', fontWeight: 600 }}>
                  {pincodeResult.message}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12} lg={6}>
              <BookFlipShowcase
                items={products}
                onAddToCart={(item) => addToCart(item)}
                onInspect={(item) => setInspectProduct(item)}
              />
            </Grid>
          </Grid>
        </PondRippleSurface>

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
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    bgcolor: '#FAF7F2',
                    border: '1px solid #E6DFD3',
                    color: '#C85A17',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    shrink: 0,
                  }}
                >
                  {perk.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1B1917', lineHeight: 1.2 }}>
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

        {/* Interactive Cursor Photo Trail Banner */}
        <Box sx={{ mb: 4 }}>
          <PhotoTrailStage items={products.slice(0, 8)} />
        </Box>

        {/* Catalog Filter + Search + Sort Bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'stretch', md: 'center' },
            justifyContent: 'space-between',
            gap: 2,
            mb: 3,
          }}
        >
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                clickable
                onClick={() => setSelectedCategory(cat)}
                sx={{
                  fontWeight: 600,
                  bgcolor: selectedCategory === cat ? '#17191C' : '#FFFFFF',
                  color: selectedCategory === cat ? '#FFFFFF' : '#57534E',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? '#17191C' : '#E6DFD3',
                  '&:hover': {
                    bgcolor: selectedCategory === cat ? '#17191C' : '#F3EDE2',
                  },
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <TextField
              size="small"
              placeholder="Filter catalog..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              sx={{ bgcolor: '#FFFFFF', minWidth: 180 }}
            />
            <FormControl size="small" sx={{ minWidth: 165, bgcolor: '#FFFFFF' }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="featured">Featured Picks</MenuItem>
                <MenuItem value="price-asc">Price: Low to High</MenuItem>
                <MenuItem value="price-desc">Price: High to Low</MenuItem>
                <MenuItem value="rating">Customer Rating</MenuItem>
                <MenuItem value="discount">Biggest Savings</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Product Grid */}
        <Grid container spacing={2.5}>
          {visibleProducts.slice(0, 16).map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <ProductCard
                product={product}
                isCompared={compareList.some((c) => c._id === product._id)}
                onToggleCompare={handleToggleCompare}
                onQuickInspect={(item) => setInspectProduct(item)}
              />
            </Grid>
          ))}
        </Grid>

        {visibleProducts.length === 0 && (
          <Alert severity="info" sx={{ mt: 3 }}>
            No matching products found. Try clearing your filter or switching category.
          </Alert>
        )}
      </Container>

      {/* Sticky Compare Bar */}
      {compareList.length > 0 && (
        <Paper
          elevation={6}
          sx={{
            position: 'fixed',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1200,
            bgcolor: '#17191C',
            color: '#FFFFFF',
            borderRadius: 3,
            px: 2.5,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            maxWidth: '92vw',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CompareArrows sx={{ color: '#E0793B' }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Compare ({compareList.length}/3):
            </Typography>
            <Typography variant="caption" sx={{ color: '#D6D3D1' }}>
              {compareList.map((i) => i.brand).join(' · ')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="contained"
              onClick={() => setCompareOpen(true)}
              sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 600 }}
            >
              Compare Side-by-Side
            </Button>
            <Button
              size="small"
              onClick={() => setCompareList([])}
              sx={{ color: '#A8A29E', textTransform: 'none' }}
            >
              Clear
            </Button>
          </Box>
        </Paper>
      )}

      {/* Quick Product Inspect Modal */}
      <Dialog
        open={Boolean(inspectProduct)}
        onClose={() => setInspectProduct(null)}
        maxWidth="md"
        fullWidth
      >
        {inspectProduct && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 700 }}>
                  {inspectProduct.brand} · {inspectProduct.category}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  {inspectProduct.name}
                </Typography>
              </Box>
              <Button size="small" onClick={() => setInspectProduct(null)}>
                <Close />
              </Button>
            </DialogTitle>
            <Divider />
            <DialogContent>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={5}>
                  <Box
                    sx={{
                      bgcolor: '#FAF7F2',
                      borderRadius: 2,
                      p: 2,
                      height: 240,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={inspectProduct.image}
                      alt={inspectProduct.name}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={7}>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 1.5 }} className="tabular-nums">
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      ₹{inspectProduct.price.toLocaleString('en-IN')}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
                      ₹{inspectProduct.mrp.toLocaleString('en-IN')}
                    </Typography>
                    <Chip label={`${inspectProduct.discountPercentage}% OFF`} size="small" sx={{ bgcolor: '#EAF4EE', color: '#1B5E3A', fontWeight: 700 }} />
                  </Box>
                  <Typography variant="body2" sx={{ color: '#57534E', mb: 2, lineHeight: 1.6 }}>
                    {inspectProduct.description}
                  </Typography>
                  <Paper elevation={0} sx={{ p: 1.5, bgcolor: '#FAF7F2', border: '1px solid #E6DFD3', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: '#1B1917' }}>
                      Delivery: {inspectProduct.shippingInformation}
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', color: '#57534E' }}>
                      Warranty: {inspectProduct.warrantyInformation} · In Stock ({inspectProduct.stock} units)
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setInspectProduct(null)}>Close</Button>
              <Button
                variant="contained"
                onClick={() => {
                  addToCart(inspectProduct);
                  setInspectProduct(null);
                  navigate('/cart');
                }}
                sx={{ bgcolor: '#C85A17', '&:hover': { bgcolor: '#9E430E' }, textTransform: 'none', fontWeight: 700 }}
              >
                Add to Cart &amp; Checkout
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Compare Dialog */}
      <Dialog open={compareOpen} onClose={() => setCompareOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Side-by-Side Product Comparison</DialogTitle>
        <DialogContent>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Attribute</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id} sx={{ fontWeight: 700 }}>
                    {item.name}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Offer Price</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id} className="tabular-nums" sx={{ fontWeight: 700 }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Discount</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id} sx={{ color: '#1B5E3A', fontWeight: 700 }}>
                    {item.discountPercentage}% OFF
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Customer Rating</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id}>★ {item.rating} / 5</TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell>Warranty</TableCell>
                {compareList.map((item) => (
                  <TableCell key={item._id}>{item.warrantyInformation}</TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCompareOpen(false)}>Done</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
