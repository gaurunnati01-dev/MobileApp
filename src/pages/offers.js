import React from 'react';
import {
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box,
  Chip,
  Button,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  LocalOffer,
  AccessTime,
  CalendarToday,
  Whatshot,
  Share,
  Favorite,
  ShoppingCart,
} from '@mui/icons-material';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: 'Weekend Special',
      description: 'Get flat 25% off on all smartphones this weekend',
      discount: '25% OFF',
      type: 'deal-of-the-day',
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=250&fit=crop',
      validUntil: '2024-02-04',
      category: 'Smartphones',
      code: 'WEEKEND25',
    },
    {
      id: 2,
      title: 'New Year Bonanza',
      description: 'Up to 40% off on latest mobile accessories',
      discount: '40% OFF',
      type: 'deal-of-the-month',
      image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400&h=250&fit=crop',
      validUntil: '2024-02-28',
      category: 'Accessories',
      code: 'NEWYEAR40',
    },
    {
      id: 3,
      title: 'Clearance Sale',
      description: 'Clearance stock - Up to 60% off on previous models',
      discount: '60% OFF',
      type: 'clearance',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=250&fit=crop',
      validUntil: '2024-02-15',
      category: 'All Products',
      code: 'CLEAR60',
    },
    {
      id: 4,
      title: 'Student Special',
      description: 'Extra 15% off for students on all products',
      discount: '15% OFF',
      type: 'special',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=250&fit=crop',
      validUntil: '2024-03-31',
      category: 'All Products',
      code: 'STUDENT15',
    },
    {
      id: 5,
      title: 'Exchange Offer',
      description: 'Get best value for your old phone + additional discount',
      discount: 'UPTO 70%',
      type: 'exchange',
      image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=250&fit=crop',
      validUntil: '2024-02-29',
      category: 'Smartphones',
      code: 'EXCHANGE70',
    },
    {
      id: 6,
      title: 'Free Accessories',
      description: 'Buy any smartphone and get free earphones + case',
      discount: 'FREE',
      type: 'combo',
      image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400&h=250&fit=crop',
      validUntil: '2024-02-20',
      category: 'Smartphones',
      code: 'FREEGIFTS',
    },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'deal-of-the-day':
        return '#ff4444';
      case 'deal-of-the-month':
        return '#ff6b35';
      case 'clearance':
        return '#4caf50';
      case 'special':
        return '#2196f3';
      case 'exchange':
        return '#ff9800';
      case 'combo':
        return '#9c27b0';
      default:
        return '#666';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'deal-of-the-day':
        return <AccessTime />;
      case 'deal-of-the-month':
        return <CalendarToday />;
      case 'clearance':
        return <Whatshot />;
      default:
        return <LocalOffer />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'deal-of-the-day':
        return 'Deal of the Day';
      case 'deal-of-the-month':
        return 'Deal of the Month';
      case 'clearance':
        return 'Clearance Sale';
      case 'special':
        return 'Special Offer';
      case 'exchange':
        return 'Exchange Offer';
      case 'combo':
        return 'Combo Offer';
      default:
        return 'Offer';
    }
  };

  const handleShareOffer = (offer) => {
    if (navigator.share) {
      navigator.share({
        title: offer.title,
        text: offer.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${offer.title}: ${offer.description} - Use code: ${offer.code}`);
      alert('Offer details copied to clipboard!');
    }
  };

  const handleAddToCart = (offer) => {
    // Here you would typically navigate to products page with offer filter
    alert(`Redirecting to products with offer: ${offer.code}`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <LocalOffer sx={{ fontSize: 60, color: '#ff6b35', mb: 2 }} />
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
            Special Offers & Deals
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Don't miss out on these amazing deals at Chaudhary Mobile Centre
          </Typography>
        </Box>
      </motion.div>

      {/* Offers Grid */}
      <Grid container spacing={3}>
        {offers.map((offer, index) => (
          <Grid item xs={12} md={6} lg={4} key={offer.id}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card sx={{ 
                height: '100%', 
                position: 'relative',
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: 6,
                }
              }}>
                {/* Discount Badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    zIndex: 2,
                  }}
                >
                  <Chip
                    label={offer.discount}
                    sx={{
                      bgcolor: getTypeColor(offer.type),
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '1rem',
                      px: 1,
                    }}
                  />
                </Box>

                {/* Type Badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    zIndex: 2,
                  }}
                >
                  <Chip
                    icon={getTypeIcon(offer.type)}
                    label={getTypeLabel(offer.type)}
                    variant="outlined"
                    sx={{
                      borderColor: getTypeColor(offer.type),
                      color: getTypeColor(offer.type),
                      fontWeight: 'bold',
                      bgcolor: 'white',
                    }}
                    size="small"
                  />
                </Box>

                <CardMedia
                  component="img"
                  height="200"
                  image={offer.image}
                  alt={offer.title}
                  sx={{
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    }
                  }}
                />

                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {offer.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                    {offer.description}
                  </Typography>

                  {/* Offer Details */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={`Category: ${offer.category}`}
                      variant="outlined"
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                    />
                    <Chip
                      icon={<CalendarToday />}
                      label={`Valid until: ${new Date(offer.validUntil).toLocaleDateString()}`}
                      variant="outlined"
                      size="small"
                      sx={{ mb: 1 }}
                    />
                  </Box>

                  {/* Offer Code */}
                  <Box sx={{ 
                    bgcolor: 'grey.50', 
                    p: 2, 
                    borderRadius: 2, 
                    mb: 2,
                    border: '2px dashed',
                    borderColor: 'primary.main'
                  }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Use Code:
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#ff6b35', fontWeight: 'bold' }}>
                      {offer.code}
                    </Typography>
                  </Box>

                  {/* Action Buttons */}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="contained"
                      startIcon={<ShoppingCart />}
                      onClick={() => handleAddToCart(offer)}
                      sx={{ 
                        flex: 1,
                        bgcolor: '#ff6b35',
                        '&:hover': {
                          bgcolor: '#e55a2b',
                        }
                      }}
                    >
                      Shop Now
                    </Button>
                    <IconButton
                      onClick={() => handleShareOffer(offer)}
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Share />
                    </IconButton>
                    <IconButton
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Favorite />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Additional Info Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Box sx={{ mt: 6, p: 4, bgcolor: 'grey.50', borderRadius: 3, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            🎉 More Offers Coming Soon!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Stay tuned for weekly flash sales and exclusive member-only deals
          </Typography>
          <Button 
            variant="outlined" 
            sx={{ 
              borderColor: '#ff6b35', 
              color: '#ff6b35',
              '&:hover': {
                borderColor: '#e55a2b',
                bgcolor: 'rgba(255,107,53,0.04)'
              }
            }}
          >
            Notify Me About New Offers
          </Button>
        </Box>
      </motion.div>
    </Container>
  );
};

export default Offers;