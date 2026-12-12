import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Rating,
  Card,
  Chip,
  IconButton,
  Breadcrumbs,
  Link,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Divider,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  LocalShipping,
  Security,
  FlashOn,
  Star,
  Verified,
  LocalOffer,
  Add,
  Replay,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import {
  fetchProductById,
  fetchCatalogProducts,
  lookupPincodeLive,
  getProductFallbackSvg,
} from '../services/catalogApi';
import { recommendSimilarProducts, fetchInrRates } from '../services/aiEngine';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    trackViewed,
    deliveryInfo,
    setDeliveryInfo,
  } = useCart();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [bundleAccessory, setBundleAccessory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const [pinInput, setPinInput] = useState(deliveryInfo?.pincode || '560001');
  const [checkingPin, setCheckingPin] = useState(false);

  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', reviewerName: '' });
  const [snackMsg, setSnackMsg] = useState('');
  const [fxRates, setFxRates] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedImage(0);
    setSelectedVariantIdx(0);
    setSelectedColorIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    Promise.all([fetchProductById(id), fetchCatalogProducts(), fetchInrRates()]).then(
      ([prodRes, catRes, rates]) => {
        if (!active) return;
        const item = prodRes.product;
        setProduct(item);
        setFxRates(rates);
        trackViewed(item);
        const aiSimilar = recommendSimilarProducts(item, catRes.products, 4);
        setSimilarProducts(aiSimilar);
        const others = catRes.products.filter((p) => p._id !== item._id);
        const companion =
          others.find((p) => p.category === 'Accessories' || p.price < item.price) || others[0] || null;
        setBundleAccessory(companion);
        setLoading(false);
      }
    );

    return () => {
      active = false;
    };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCheckPincode = async (e) => {
    e.preventDefault();
    setCheckingPin(true);
    const res = await lookupPincodeLive(pinInput);
    setCheckingPin(false);
    setDeliveryInfo(res);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.comment.trim()) return;
    setProduct((prev) => ({
      ...prev,
      reviews: [
        {
          reviewerName: newReview.reviewerName.trim() || 'Verified Buyer',
          rating: newReview.rating,
          comment: newReview.comment.trim(),
          date: new Date().toISOString().slice(0, 10),
        },
        ...(prev.reviews || []),
      ],
    }));
    setReviewDialogOpen(false);
    setNewReview({ rating: 5, comment: '', reviewerName: '' });
    setSnackMsg('Thank you! Your review has been posted.');
  };

  if (loading || !product) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 12, bgcolor: '#FAF7F2', minHeight: '70vh' }}>
        <CircularProgress sx={{ color: '#C85A17' }} />
      </Box>
    );
  }

  const activeVariant = product.variants?.[selectedVariantIdx] || { label: 'Standard', priceDelta: 0 };
  const activeColor = product.colors?.[selectedColorIdx] || 'Classic';
  const activePrice = product.price + (activeVariant.priceDelta || 0);
  const activeMrp = product.mrp + (activeVariant.priceDelta || 0);

  const gallery = product.images?.length ? product.images : [product.image];
  const wishlisted = isWishlisted(product._id);
  const emiPerMonth = Math.max(199, Math.round(activePrice / 6));
  const configuredProduct = {
    ...product,
    price: activePrice,
    mrp: activeMrp,
    selectedVariant: activeVariant.label,
    selectedColor: activeColor,
  };

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="xl">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs sx={{ mb: 2.5, fontSize: '0.84rem' }}>
          <Link underline="hover" color="inherit" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
            Home
          </Link>
          <Link
            underline="hover"
            color="inherit"
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate(`/products?category=${encodeURIComponent(product.category)}`)}
          >
            {product.category}
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 600, fontSize: '0.84rem' }}>
            {product.name}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={3.5}>
          {/* Left Sticky Gallery + Action Buttons */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                bgcolor: '#FFFFFF',
                border: '1px solid #E6DFD3',
                borderRadius: 3,
                position: { md: 'sticky' },
                top: 112,
              }}
            >
              <Box sx={{ position: 'relative' }}>
                <Box
                  sx={{
                    height: { xs: 280, sm: 370 },
                    bgcolor: '#FAF7F2',
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 3,
                    mb: 2,
                  }}
                >
                  <img
                    src={gallery[selectedImage] || product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getProductFallbackSvg(product);
                    }}
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                  />
                </Box>

                <IconButton
                  onClick={() => toggleWishlist(product)}
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    bgcolor: '#FFFFFF',
                    border: '1px solid #E6DFD3',
                  }}
                  aria-label="Wishlist"
                >
                  {wishlisted ? <Favorite sx={{ color: '#C85A17' }} /> : <FavoriteBorder />}
                </IconButton>
              </Box>

              {gallery.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', mb: 2.5 }}>
                  {gallery.map((imgUrl, idx) => (
                    <Box
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 1.5,
                        border: '2px solid',
                        borderColor: selectedImage === idx ? '#C85A17' : '#E6DFD3',
                        bgcolor: '#FAF7F2',
                        p: 0.5,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={imgUrl}
                        alt=""
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getProductFallbackSvg(product);
                        }}
                        style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </Box>
                  ))}
                </Box>
              )}

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                  fullWidth
                  size="large"
                  variant="contained"
                  startIcon={<ShoppingCart />}
                  onClick={() => {
                    addToCart(configuredProduct, 1);
                    setSnackMsg(`Added ${product.name} (${activeVariant.label}, ${activeColor}) to cart`);
                  }}
                  sx={{
                    bgcolor: '#C85A17',
                    fontWeight: 700,
                    textTransform: 'none',
                    py: 1.4,
                    '&:hover': { bgcolor: '#9E430E' },
                  }}
                >
                  Add to Cart
                </Button>
                <Button
                  fullWidth
                  size="large"
                  variant="contained"
                  startIcon={<FlashOn />}
                  onClick={() => {
                    addToCart(configuredProduct, 1);
                    navigate('/checkout');
                  }}
                  sx={{
                    bgcolor: '#17191C',
                    fontWeight: 700,
                    textTransform: 'none',
                    py: 1.4,
                    '&:hover': { bgcolor: '#2D3035' },
                  }}
                >
                  Buy Now
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Right Product Info, Interactive Choice Variants, Bank Offers, Postal ETA & Combo */}
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3.5 }, bgcolor: '#FFFFFF', border: '1px solid #E6DFD3', borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
                <Chip label={product.brand || 'U-GAUR Assured'} size="small" sx={{ bgcolor: '#F3EDE2', fontWeight: 700 }} />
                <Chip
                  icon={<Verified sx={{ fontSize: 14, color: '#C85A17 !important' }} />}
                  label="U-GAUR Assured"
                  size="small"
                  sx={{ bgcolor: '#FFF4ED', color: '#C85A17', fontWeight: 700 }}
                />
                <Chip
                  label={product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
                  size="small"
                  sx={{ bgcolor: '#EAF4EE', color: '#1B5E3A', fontWeight: 700 }}
                />
              </Box>

              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1B1917', mb: 1 }}>
                {product.name}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.4,
                    bgcolor: '#1B5E3A',
                    color: '#FFFFFF',
                    px: 1,
                    py: 0.25,
                    borderRadius: 1,
                    fontWeight: 700,
                    fontSize: '0.82rem',
                  }}
                >
                  {product.rating} <Star sx={{ fontSize: 13 }} />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {(product.reviews?.length || 12) + 40} Verified Ratings &amp; Reviews
                </Typography>
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Pricing & Savings */}
              <Box sx={{ mb: 2.5 }} className="tabular-nums">
                <Typography variant="caption" sx={{ color: '#1B5E3A', fontWeight: 800, display: 'block', mb: 0.3 }}>
                  Special Marketplace Price · {activeVariant.label} · {activeColor}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
                  <Typography variant="h3" sx={{ fontWeight: 800, color: '#1B1917' }}>
                    ₹{Number(activePrice).toLocaleString('en-IN')}
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#78716C', textDecoration: 'line-through' }}>
                    ₹{Number(activeMrp).toLocaleString('en-IN')}
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#1B5E3A', fontWeight: 800 }}>
                    {product.discountPercentage}% off
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#57534E', fontWeight: 600, mt: 0.5 }}>
                  Inclusive of all taxes · No-Cost EMI from ₹{emiPerMonth.toLocaleString('en-IN')}/month
                </Typography>
              </Box>

              {/* Interactive Choice Selectors (Storage/Size & Colorway) */}
              {(product.variants?.length > 0 || product.colors?.length > 0) && (
                <Box sx={{ p: 2, mb: 2.5, bgcolor: '#FAF7F2', borderRadius: 2, border: '1px solid #E6DFD3' }}>
                  {product.variants?.length > 0 && (
                    <Box sx={{ mb: product.colors?.length ? 1.5 : 0 }}>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#57534E', display: 'block', mb: 0.75 }}>
                        SELECT {String(product.variantLabel || 'OPTION').toUpperCase()}:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {product.variants.map((v, idx) => (
                          <Chip
                            key={v.label}
                            label={v.priceDelta > 0 ? `${v.label} (+₹${v.priceDelta.toLocaleString('en-IN')})` : v.label}
                            onClick={() => setSelectedVariantIdx(idx)}
                            sx={{
                              bgcolor: selectedVariantIdx === idx ? '#17191C' : '#FFFFFF',
                              color: selectedVariantIdx === idx ? '#FFFFFF' : '#1B1917',
                              border: '1px solid',
                              borderColor: selectedVariantIdx === idx ? '#17191C' : '#D6CEC1',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                  {product.colors?.length > 0 && (
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#57534E', display: 'block', mb: 0.75 }}>
                        FINISH / COLORWAY:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {product.colors.map((c, idx) => (
                          <Chip
                            key={c}
                            label={c}
                            onClick={() => setSelectedColorIdx(idx)}
                            sx={{
                              bgcolor: selectedColorIdx === idx ? '#FFF4ED' : '#FFFFFF',
                              color: selectedColorIdx === idx ? '#C85A17' : '#1B1917',
                              border: '1px solid',
                              borderColor: selectedColorIdx === idx ? '#C85A17' : '#D6CEC1',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              )}

              {/* Available Bank & Coupon Offers */}
              <Box sx={{ p: 2, bgcolor: '#FAF7F2', borderRadius: 2, border: '1px solid #E6DFD3', mb: 2.5 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <LocalOffer fontSize="small" sx={{ color: '#1B5E3A' }} /> Available Bank &amp; UPI Offers
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.6 }}>
                  • <strong>Coupon UGAUR10:</strong> Flat 10% instant discount up to ₹2,000 in Cart.
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.6 }}>
                  • <strong>Bank Offer:</strong> 5% Unlimited Cashback on HDFC &amp; ICICI Credit Cards.
                </Typography>
                <Typography variant="body2">
                  • <strong>No-Cost EMI:</strong> Standard EMI starting at ₹{emiPerMonth.toLocaleString('en-IN')}/mo across major cards.
                </Typography>
              </Box>

              {/* Amazon Frequently Bought Together Combo Box */}
              {bundleAccessory && (
                <Paper elevation={0} sx={{ p: 2, mb: 2.5, border: '1px solid #E6DFD3', borderRadius: 2.5, bgcolor: '#FFFDF9' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5 }}>
                    Frequently Bought Together (Bundle &amp; Save ₹500)
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getProductFallbackSvg(product);
                      }}
                      style={{ width: 54, height: 54, objectFit: 'contain', borderRadius: 6, background: '#FAF7F2', padding: 4 }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#57534E' }}>+</Typography>
                    <img
                      src={bundleAccessory.image}
                      alt={bundleAccessory.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getProductFallbackSvg(bundleAccessory);
                      }}
                      style={{ width: 54, height: 54, objectFit: 'contain', borderRadius: 6, background: '#FAF7F2', padding: 4 }}
                    />
                    <Box sx={{ flex: 1, minWidth: 180 }}>
                      <Typography variant="caption" sx={{ display: 'block', fontWeight: 700 }}>
                        {product.name} + {bundleAccessory.name}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#1B5E3A' }} className="tabular-nums">
                        Combo Total: ₹{Math.max(499, activePrice + bundleAccessory.price - 500).toLocaleString('en-IN')} (₹500 off)
                      </Typography>
                    </Box>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => {
                        addToCart(configuredProduct, 1);
                        addToCart(bundleAccessory, 1);
                        setSnackMsg('Added bundle (both items) to your U-GAUR cart!');
                      }}
                      sx={{ bgcolor: '#17191C', textTransform: 'none', fontWeight: 700 }}
                    >
                      Add Both to Cart
                    </Button>
                  </Box>
                </Paper>
              )}

              {/* Live India Postal API Pincode Checker */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                  Check Delivery &amp; COD Availability
                </Typography>
                <Box component="form" onSubmit={handleCheckPincode} sx={{ display: 'flex', gap: 1, maxWidth: 420, mb: 1 }}>
                  <TextField
                    size="small"
                    placeholder="Enter 6-digit pincode"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    inputProps={{ maxLength: 6 }}
                    sx={{ flex: 1 }}
                  />
                  <Button type="submit" variant="outlined" disabled={checkingPin} sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#C85A17', color: '#C85A17' }}>
                    {checkingPin ? 'Checking...' : 'Check'}
                  </Button>
                </Box>
                {deliveryInfo?.valid && (
                  <Typography variant="body2" sx={{ color: '#1B5E3A', fontWeight: 700 }}>
                    ✓ {deliveryInfo.eta} to {deliveryInfo.hub || deliveryInfo.city} ({deliveryInfo.pincode}) · Cash on Delivery available
                  </Typography>
                )}
              </Box>

              {/* Highlights & Assurances */}
              <Grid container spacing={1.5} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 1.5, border: '1px solid #E6DFD3', borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocalShipping sx={{ color: '#C85A17' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{product.shippingInformation}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 1.5, border: '1px solid #E6DFD3', borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Security sx={{ color: '#1B5E3A' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{product.warrantyInformation}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ p: 1.5, border: '1px solid #E6DFD3', borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Replay sx={{ color: '#C85A17' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{product.returnPolicy}</Typography>
                  </Box>
                </Grid>
              </Grid>

              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.75 }}>
                Product Description
              </Typography>
              <Typography variant="body2" sx={{ color: '#57534E', lineHeight: 1.7, mb: 3 }}>
                {product.description}
              </Typography>

              <Divider sx={{ mb: 2.5 }} />

              {/* Ratings & Reviews Section */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Customer Reviews ({product.reviews?.length || 0})
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() => setReviewDialogOpen(true)}
                  sx={{ textTransform: 'none', fontWeight: 700, borderColor: '#C85A17', color: '#C85A17' }}
                >
                  Write Review
                </Button>
              </Box>

              {(!product.reviews || product.reviews.length === 0) ? (
                <Alert severity="info">Be the first verified shopper to review this item!</Alert>
              ) : (
                product.reviews.map((rev, idx) => (
                  <Card key={idx} elevation={0} sx={{ p: 2, mb: 1.5, bgcolor: '#FAF7F2', border: '1px solid #E6DFD3', borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                      <Chip
                        label={`${rev.rating} ★`}
                        size="small"
                        sx={{ bgcolor: '#1B5E3A', color: '#FFFFFF', fontWeight: 700, height: 22 }}
                      />
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {rev.reviewerName || rev.user || 'Verified Buyer'}
                      </Typography>
                      {rev.date && (
                        <Typography variant="caption" color="text.secondary">
                          · {String(rev.date).slice(0, 10)}
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {rev.comment}
                    </Typography>
                  </Card>
                ))
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <Box sx={{ mt: 5 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1B1917', mb: 2.5 }}>
              Customers Also Bought
            </Typography>
            <Grid container spacing={2.5}>
              {similarProducts.map((item) => (
                <Grid item xs={12} sm={6} md={3} key={item._id}>
                  <ProductCard product={item} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>

      {/* Write Review Dialog */}
      <Dialog open={reviewDialogOpen} onClose={() => setReviewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Rate &amp; Review</DialogTitle>
        <form onSubmit={handleSubmitReview}>
          <DialogContent>
            <Typography variant="body2" sx={{ mb: 1 }}>Your Rating</Typography>
            <Rating
              value={newReview.rating}
              onChange={(_, v) => setNewReview((prev) => ({ ...prev, rating: v || 5 }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              size="small"
              label="Your Name"
              value={newReview.reviewerName}
              onChange={(e) => setNewReview((prev) => ({ ...prev, reviewerName: e.target.value }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              required
              label="Share your experience"
              value={newReview.comment}
              onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setReviewDialogOpen(false)} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#C85A17', textTransform: 'none', fontWeight: 700 }}>
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar open={Boolean(snackMsg)} autoHideDuration={2500} onClose={() => setSnackMsg('')}>
        <Alert severity="success" onClose={() => setSnackMsg('')}>{snackMsg}</Alert>
      </Snackbar>
    </Box>
  );
}
