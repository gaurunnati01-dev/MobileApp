import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Rating,
  Card,
  Tabs,
  Tab,
  Chip,
  IconButton,
  Breadcrumbs,
  Link,
  useMediaQuery,
  useTheme,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import {
  ShoppingCart,
  Favorite,
  Share,
  LocalShipping,
  Security,
  BatteryFull,
  CameraAlt,
  Memory,
  Storage,
  Home,
  Add,
} from '@mui/icons-material';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [tabValue, setTabValue] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', user: '' });
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        
        // Fallback to mock data if API fails
        const mockProduct = {
          _id: id,
          name: 'Samsung Galaxy S24 Ultra',
          description: 'Flagship smartphone with S Pen, 200MP camera, and AI features.',
          detailedDescription: 'The Samsung Galaxy S24 Ultra features a 6.8-inch Dynamic AMOLED 2X display with 120Hz refresh rate. Powered by Snapdragon 8 Gen 3 processor with 12GB RAM and 256GB storage. The quad camera system includes a 200MP main sensor with advanced AI capabilities.',
          price: 129999,
          originalPrice: 139999,
          category: 'Smartphones',
          brand: 'Samsung',
          images: [
            'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bztginu-539177543',
            'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bzwginu-539177564',
          ],
          stock: 8,
          features: ['200MP AI Camera', 'S Pen Included', '5000mAh Battery', 'Snapdragon 8 Gen 3', '120Hz Display', '5G Ready'],
          specifications: {
            'Display': '6.8" Dynamic AMOLED 2X, 120Hz',
            'Processor': 'Snapdragon 8 Gen 3',
            'RAM': '12GB',
            'Storage': '256GB',
            'Camera': '200MP + 12MP + 10MP + 10MP',
            'Battery': '5000mAh',
            'OS': 'Android 14',
            'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3'
          },
          discount: 7,
          rating: 4.8,
          reviews: [
            { user: 'Rahul Sharma', rating: 5, comment: 'Amazing camera quality and S Pen is very useful!' },
            { user: 'Priya Patel', rating: 4, comment: 'Great performance but a bit expensive' }
          ],
          colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet'],
          tags: ['Flagship', 'Camera', 'Business'],
          warranty: '2 Years'
        };
        
        setProduct(mockProduct);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/checkout');
  };

  const handleWishlist = async () => {
    try {
      if (isWishlisted) {
        // Remove from wishlist
        await axios.delete(`/api/wishlist/${product._id}`);
      } else {
        // Add to wishlist
        await axios.post('/api/wishlist', { productId: product._id });
      }
      setIsWishlisted(!isWishlisted);
    } catch (error) {
      console.error('Error updating wishlist:', error);
      // Fallback to local state change if API fails
      setIsWishlisted(!isWishlisted);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        // Web Share API
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        alert('Product link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing product:', error);
    }
  };

  const handleAddReview = async (reviewData) => {
    try {
      const response = await axios.post(`/api/products/${id}/reviews`, reviewData);
      // Update product with new review
      setProduct(prevProduct => ({
        ...prevProduct,
        reviews: [...prevProduct.reviews, response.data]
      }));
      setReviewDialogOpen(false);
      setNewReview({ rating: 5, comment: '', user: '' });
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  const handleReviewSubmit = () => {
    if (newReview.user.trim() && newReview.comment.trim()) {
      handleAddReview(newReview);
    }
  };

  const SpecificationIcons = ({ product }) => (
    <Box sx={{ 
      display: 'flex', 
      gap: { xs: 1, sm: 2 }, 
      flexWrap: 'wrap', 
      mb: { xs: 2, sm: 3 },
      justifyContent: { xs: 'center', sm: 'flex-start' }
    }}>
      <Chip 
        icon={<BatteryFull />} 
        label={`${product.specifications.Battery}`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
        sx={{ bgcolor: 'primary.50', borderColor: 'primary.200' }}
      />
      <Chip 
        icon={<CameraAlt />} 
        label={`${product.specifications.Camera?.split('+')[0]}`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
        sx={{ bgcolor: 'secondary.50', borderColor: 'secondary.200' }}
      />
      <Chip 
        icon={<Memory />} 
        label={`${product.specifications.RAM} RAM`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
        sx={{ bgcolor: 'success.50', borderColor: 'success.200' }}
      />
      <Chip 
        icon={<Storage />} 
        label={`${product.specifications.Storage} Storage`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
        sx={{ bgcolor: 'warning.50', borderColor: 'warning.200' }}
      />
    </Box>
  );

  if (loading) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h6">Loading product details...</Typography>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h6">Product not found</Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/')}
          sx={{ mt: 2, bgcolor: '#ff6b35' }}
        >
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/')}
          sx={{ display: 'flex', alignItems: 'center', color: 'text.primary', textDecoration: 'none' }}
        >
          <Home sx={{ mr: 0.5 }} fontSize="small" />
          Home
        </Link>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/products')}
          sx={{ color: 'text.primary', textDecoration: 'none' }}
        >
          Products
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ textAlign: 'center', position: 'relative' }}>
              <Card sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: 3 }}>
                <motion.img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  style={{ 
                    width: '100%', 
                    height: isMobile ? '300px' : '400px', 
                    objectFit: 'contain',
                    backgroundColor: '#f8f9fa'
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </Card>
              
              {product.discount > 0 && (
                <Chip
                  label={`${product.discount}% OFF`}
                  color="error"
                  size="medium"
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    fontWeight: 'bold',
                    bgcolor: '#ff6b35'
                  }}
                />
              )}
            </Box>
            
            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <Box sx={{ display: 'flex', gap: 1, mt: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                {product.images.map((image, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Box
                      component="img"
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      sx={{
                        width: 60,
                        height: 60,
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border: selectedImage === index ? '2px solid' : '1px solid',
                        borderColor: selectedImage === index ? '#ff6b35' : 'divider',
                        borderRadius: 2,
                        transition: 'all 0.2s ease'
                      }}
                      onClick={() => setSelectedImage(index)}
                    />
                  </motion.div>
                ))}
              </Box>
            )}
          </motion.div>
        </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Box sx={{ position: 'sticky', top: 100 }}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                {product.name}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Rating value={product.rating} readOnly precision={0.1} />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  ({product.rating}/5)
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • {product.reviews?.length || 0} reviews
                </Typography>
              </Box>

              {/* Price Section */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                  <Typography variant="h3" color="#ff6b35" sx={{ fontWeight: 'bold' }}>
                    ₹{product.price.toLocaleString()}
                  </Typography>
                  {product.originalPrice > product.price && (
                    <Typography variant="h5" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                      ₹{product.originalPrice.toLocaleString()}
                    </Typography>
                  )}
                </Box>
                {product.discount > 0 && (
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                    <Chip
                      label={`Save ₹${(product.originalPrice - product.price).toLocaleString()}`}
                      color="success"
                      variant="outlined"
                      sx={{ fontWeight: 'bold' }}
                    />
                    <Chip
                      label={`${product.discount}% OFF`}
                      color="error"
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </Box>
                )}
              </Box>

              <Typography variant="body1" paragraph sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                {product.description}
              </Typography>

              {/* Specification Icons */}
              <SpecificationIcons product={product} />

              {/* Colors */}
              {product.colors && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Available Colors:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {product.colors.map((color) => (
                      <Chip 
                        key={color}
                        label={color}
                        variant="outlined"
                        clickable
                        sx={{ 
                          fontWeight: 'bold', 
                          borderColor: '#ff6b35',
                          '&:hover': { bgcolor: 'rgba(255,107,53,0.1)' }
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {/* Stock Status */}
              <Box sx={{ mb: 3 }}>
                <Chip 
                  label={product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  color={product.stock > 0 ? 'success' : 'error'}
                  variant="filled"
                  sx={{ fontWeight: 'bold' }}
                />
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, mb: 3, flexDirection: isMobile ? 'column' : 'row' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  sx={{
                    flex: 1,
                    bgcolor: '#ff6b35',
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    '&:hover': { bgcolor: '#e55a2b' },
                    '&:disabled': { bgcolor: 'grey.300' }
                  }}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  sx={{
                    flex: 1,
                    borderColor: '#ff6b35',
                    color: '#ff6b35',
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    '&:hover': {
                      borderColor: '#e55a2b',
                      bgcolor: 'rgba(255,107,53,0.04)'
                    }
                  }}
                >
                  Buy Now
                </Button>
              </Box>

              {/* Additional Actions */}
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton
                  onClick={handleWishlist}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: isWishlisted ? 'error.50' : 'transparent'
                  }}
                >
                  <Favorite color={isWishlisted ? 'error' : 'action'} />
                </IconButton>
                <IconButton
                  onClick={handleShare}
                  sx={{ border: '1px solid', borderColor: 'divider' }}
                >
                  <Share />
                </IconButton>
              </Box>

              {/* Features */}
              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Key Features:
                </Typography>
                <Grid container spacing={1}>
                  {product.features?.map((feature, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                        • {feature}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Delivery Info */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocalShipping sx={{ fontSize: 20, color: 'success.main' }} />
                  <Typography variant="body2" color="success.main">
                    Free delivery
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Security sx={{ fontSize: 20, color: 'info.main' }} />
                  <Typography variant="body2" color="info.main">
                    {product.warranty} warranty
                  </Typography>
                </Box>
              </Box>
            </Box>
          </motion.div>
        </Grid>
      </Grid>

      {/* Product Details Tabs */}
      <Box sx={{ mt: 6 }}>
        <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
          <Tabs 
            value={tabValue} 
            onChange={(_, newValue) => setTabValue(newValue)}
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              '& .MuiTab-root': {
                fontWeight: 'bold',
                fontSize: '1rem'
              }
            }}
          >
            <Tab label="Specifications" />
            <Tab label="Reviews" />
            <Tab label="Features" />
          </Tabs>

          <Box sx={{ p: 3 }}>
            {tabValue === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
                  Technical Specifications
                </Typography>
                <Grid container spacing={2}>
                  {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                    <Grid item xs={12} sm={6} key={key}>
                      <Box sx={{ 
                        display: 'flex', 
                        py: 1.5, 
                        borderBottom: '1px solid', 
                        borderColor: 'divider',
                        '&:last-child': { borderBottom: 'none' }
                      }}>
                        <Typography variant="body1" sx={{ minWidth: 140, fontWeight: 'bold', color: 'text.primary' }}>
                          {key}:
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            )}

            {tabValue === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
                    Customer Reviews ({product.reviews?.length || 0})
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setReviewDialogOpen(true)}
                    sx={{ bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
                  >
                    Add Review
                  </Button>
                </Box>
                
                {product.reviews?.length > 0 ? (
                  product.reviews.map((review, index) => (
                    <Box key={index} sx={{ mb: 3, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, flexWrap: 'wrap', gap: 1 }}>
                        <Rating value={review.rating} readOnly size="small" />
                        <Typography variant="body1" sx={{ fontWeight: 'bold', ml: 1 }}>
                          {review.user}
                        </Typography>
                      </Box>
                      <Typography variant="body1" color="text.secondary">
                        {review.comment}
                      </Typography>
                    </Box>
                  ))
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No reviews yet
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Be the first to review this product!
                    </Typography>
                  </Box>
                )}
              </motion.div>
            )}

            {tabValue === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
                  Product Features
                </Typography>
                <Grid container spacing={2}>
                  {product.features?.map((feature, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'grey.50', border: 'none' }}>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {feature}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            )}
          </Box>
        </Card>
      </Box>

      {/* Add Review Dialog */}
      <Dialog open={reviewDialogOpen} onClose={() => setReviewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
          Add Your Review
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Your Name"
              value={newReview.user}
              onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
              sx={{ mb: 2 }}
            />
            <Box sx={{ mb: 2 }}>
              <Typography variant="body1" gutterBottom>
                Your Rating:
              </Typography>
              <Rating
                value={newReview.rating}
                onChange={(_, value) => setNewReview({ ...newReview, rating: value })}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              label="Your Review"
              multiline
              rows={4}
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleReviewSubmit}
            variant="contained"
            disabled={!newReview.user.trim() || !newReview.comment.trim()}
            sx={{ bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProductDetail;