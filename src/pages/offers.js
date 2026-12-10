import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Chip,
  Button,
  Paper,
  Snackbar,
  Alert,
  LinearProgress,
} from '@mui/material';
import { LocalOffer, Bolt, ContentCopy, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { FALLBACK_PRODUCTS, fetchCatalogProducts } from '../services/catalogApi';

const COUPONS = [
  { code: 'UGAUR10', title: '10% Instant Bank & UPI Offer', desc: 'Valid up to ₹2,000 on orders ₹1,499+', tag: 'POPULAR' },
  { code: 'FESTIVE15', title: '15% Mega Category Saver', desc: 'Extra savings on electronics, watches & wardrobe', tag: 'LIMITED TIME' },
  { code: 'FIRST50', title: 'Flat ₹250 Welcome Credit', desc: 'No minimum order value on first checkout', tag: 'NEW SHOPPER' },
];

export default function Offers() {
  const navigate = useNavigate();
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    let active = true;
    fetchCatalogProducts().then(({ products: list }) => {
      if (active && list.length) setProducts(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const topDeals = useMemo(
    () => [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 12),
    [products]
  );

  const copyCoupon = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
  };

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '88vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Hero Deals Banner */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            bgcolor: '#17191C',
            color: '#FFFFFF',
            borderRadius: 3,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box>
            <Chip
              icon={<Bolt sx={{ color: '#FDE047 !important' }} />}
              label="U-GAUR LIGHTNING DEALS & BANK COUPONS"
              size="small"
              sx={{ bgcolor: '#262D38', color: '#FDE047', fontWeight: 700, mb: 1.5 }}
            />
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
              Today's Highest Savings
            </Typography>
            <Typography variant="body1" sx={{ color: '#CBD5E1', maxWidth: 600 }}>
              Real-time markdowns across 194+ API-synced products plus instant promo codes redeemable directly in your Cart.
            </Typography>
          </Box>
          <Button
            variant="contained"
            endIcon={<ArrowForward />}
            onClick={() => navigate('/products')}
            sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700, px: 3, py: 1.25 }}
          >
            Browse Full Catalog
          </Button>
        </Paper>

        {/* Active Promo Coupons */}
        <Grid container spacing={2.5} sx={{ mb: 5 }}>
          {COUPONS.map((c) => (
            <Grid item xs={12} md={4} key={c.code}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  height: '100%',
                  bgcolor: '#FFFFFF',
                  border: '1px solid #E6DFD3',
                  borderRadius: 2.5,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Chip label={c.tag} size="small" sx={{ bgcolor: '#FFF4ED', color: '#C85A17', fontWeight: 800, fontSize: '0.68rem' }} />
                    <LocalOffer sx={{ color: '#1B5E3A', fontSize: 18 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917', mb: 0.5 }}>
                    {c.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {c.desc}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.25, bgcolor: '#FAF7F2', borderRadius: 2, border: '1px dashed #C85A17' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '0.06em', color: '#C85A17' }}>
                    {c.code}
                  </Typography>
                  <Button
                    size="small"
                    startIcon={<ContentCopy fontSize="small" />}
                    onClick={() => copyCoupon(c.code)}
                    sx={{ textTransform: 'none', fontWeight: 700, color: '#1B1917' }}
                  >
                    Copy Code
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Lightning Deals Catalog Grid */}
        <Typography variant="h5" sx={{ fontWeight: 800, color: '#1B1917', mb: 2.5 }}>
          Top Discounted Picks ({topDeals.length})
        </Typography>
        <Grid container spacing={2.5}>
          {topDeals.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ flex: 1 }}>
                  <ProductCard product={product} />
                </Box>
                <Paper elevation={0} sx={{ mt: 0.75, px: 1.5, py: 0.75, bgcolor: '#FFFFFF', border: '1px solid #E6DFD3', borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#C85A17' }}>
                      {product.claimedPercent || 72}% Claimed
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#57534E', fontWeight: 600 }}>
                      Limited Stock
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={product.claimedPercent || 72}
                    sx={{ height: 5, borderRadius: 3, bgcolor: '#F3EDE2', '& .MuiLinearProgress-bar': { bgcolor: '#C85A17' } }}
                  />
                </Paper>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Snackbar open={Boolean(copiedCode)} autoHideDuration={2400} onClose={() => setCopiedCode('')}>
        <Alert severity="success" onClose={() => setCopiedCode('')}>
          Copied coupon <strong>{copiedCode}</strong> — apply it in your U-GAUR Cart!
        </Alert>
      </Snackbar>
    </Box>
  );
}
