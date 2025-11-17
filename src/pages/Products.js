import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Slider,
  Card,
  CardContent,
  Chip,
  Button,
  IconButton,
  InputAdornment,
  Divider,
  CircularProgress,
  Pagination,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Search,
  FilterList,
  Clear,
  Category,
  BrandingWatermark,
  AttachMoney,
  Sort,
  Smartphone,
  Watch,
  Headphones,
  BatteryChargingFull,
  Cable,
  ElectricBolt,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [productsPerPage] = useState(9);
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minPrice: 0,
    maxPrice: 200000,
    search: '',
    sort: 'newest',
    inStock: false,
  });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const categories = [
    { value: 'Smartphones', label: 'Smartphones', icon: <Smartphone sx={{ fontSize: 20 }} /> },
    { value: 'Smart Watches', label: 'Smart Watches', icon: <Watch sx={{ fontSize: 20 }} /> },
    { value: 'Wireless Earbuds', label: 'Wireless Earbuds', icon: <Headphones sx={{ fontSize: 20 }} /> },
    { value: 'Power Banks', label: 'Power Banks', icon: <BatteryChargingFull sx={{ fontSize: 20 }} /> },
    { value: 'Cables', label: 'Cables', icon: <Cable sx={{ fontSize: 20 }} /> },
  ];

  const brands = ['Samsung', 'Apple', 'OnePlus', 'Xiaomi', 'Realme', 'Oppo', 'Vivo', 'Boat', 'Noise', 'Fire-Boltt', 'Sony', 'Anker'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Mock product data matching home screen
        const mockProducts = [
          {
            _id: '1',
            name: 'Samsung Galaxy S24 Ultra',
            brand: 'Samsung',
            category: 'Smartphones',
            price: 129999,
            originalPrice: 139999,
            discount: 7,
            rating: 4.8,
            stock: 8,
            images: ['https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-s928-sm-s928bztginu-539177543'],
            features: ['200MP AI Camera', 'S Pen Included', '5000mAh Battery', 'Snapdragon 8 Gen 3', '120Hz Display', '5G Ready'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Display': '6.8" Dynamic AMOLED 2X, 120Hz',
              'Processor': 'Snapdragon 8 Gen 3',
              'RAM': '12GB',
              'Storage': '256GB',
              'Camera': '200MP + 12MP + 10MP + 10MP',
              'Battery': '5000mAh'
            }
          },
          {
            _id: '2',
            name: 'Apple iPhone 15 Pro Max',
            brand: 'Apple',
            category: 'Smartphones',
            price: 159900,
            originalPrice: 169900,
            discount: 6,
            rating: 4.9,
            stock: 6,
            images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-naturaltitanium'],
            features: ['Titanium Design', 'A17 Pro Chip', 'Action Button', 'USB-C', '48MP Camera', 'ProMotion Display'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Display': '6.7" Super Retina XDR',
              'Processor': 'A17 Pro',
              'RAM': '8GB',
              'Storage': '256GB',
              'Camera': '48MP + 12MP + 12MP',
              'Battery': '4422mAh'
            }
          },
          {
            _id: '3',
            name: 'OnePlus Buds Pro 2',
            brand: 'OnePlus',
            category: 'Wireless Earbuds',
            price: 11999,
            originalPrice: 14999,
            discount: 20,
            rating: 4.5,
            stock: 25,
            images: ['https://oasis.opstatics.com/content/dam/oasis/page/2023/buds-pro-2/spec/obsidian-black-spec.png'],
            features: ['Active Noise Cancellation', 'Hi-Res Audio', '39H Battery', 'Fast Charging', 'IP55 Water Resistance'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Battery': '9H + 30H (case)',
              'Noise Cancellation': 'Up to 48dB',
              'Connectivity': 'Bluetooth 5.2',
              'Water Resistance': 'IP55'
            }
          },
          {
            _id: '4',
            name: 'Noise ColorFit Pulse 3',
            brand: 'Noise',
            category: 'Smart Watches',
            price: 2999,
            originalPrice: 3999,
            discount: 25,
            rating: 4.3,
            stock: 40,
            images: ['https://cdn.shopify.com/s/files/1/0057/8938/4802/products/1161-black_600x.png'],
            features: ['1.96" AMOLED', 'SpO2 Monitoring', '100+ Sports Modes', '7 Days Battery', 'Heart Rate Monitor'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Display': '1.96" AMOLED, 500 nits',
              'Battery': '280mAh, 7 days',
              'Connectivity': 'Bluetooth 5.3',
              'Water Resistance': 'IP68'
            }
          },
          {
            _id: '5',
            name: 'Sony WH-1000XM5',
            brand: 'Sony',
            category: 'Headphones',
            price: 29990,
            originalPrice: 34990,
            discount: 14,
            rating: 4.8,
            stock: 15,
            images: ['https://www.sony.co.in/image/5c8d0b0c9e7d191771f802d5d3e7f5d6'],
            features: ['Noise Cancellation', '30H Battery', 'Touch Controls', 'Voice Assistant', 'Quick Charge'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Battery': '30 hours with ANC',
              'Fast Charge': '3 hours in 3 min',
              'Noise Cancellation': 'Yes, Dual Noise Sensor'
            }
          },
          {
            _id: '6',
            name: 'Anker 733 Power Bank',
            brand: 'Anker',
            category: 'Power Banks',
            price: 4999,
            originalPrice: 6999,
            discount: 29,
            rating: 4.6,
            stock: 30,
            images: ['https://www.anker.com/cdn/shop/files/733_1.jpg'],
            features: ['65W Fast Charging', '10,000mAh', 'Multiple Ports', 'LED Display', 'Portable'],
            reviews: [],
            createdAt: new Date().toISOString(),
            specifications: {
              'Capacity': '10,000mAh',
              'Output': '65W Max',
              'Input': '65W Max',
              'Ports': '2 USB-C, 1 USB-A'
            }
          },
        ];
        
        // Simulate API delay
        setTimeout(() => {
          setProducts(mockProducts);
          setFilteredProducts(mockProducts);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    if (filters.brand) {
      filtered = filtered.filter(product => product.brand === filters.brand);
    }
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.category.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }
    
    filtered = filtered.filter(product =>
      product.price >= filters.minPrice && product.price <= filters.maxPrice
    );

    // Apply sorting
    switch (filters.sort) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredProducts(filtered);
    setPage(1); // Reset to first page when filters change
  }, [filters, products]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      minPrice: 0,
      maxPrice: 200000,
      search: '',
      sort: 'newest',
      inStock: false,
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.search) count++;
    if (filters.inStock) count++;
    if (filters.minPrice > 0 || filters.maxPrice < 200000) count++;
    return count;
  };

  // Pagination
  const indexOfLastProduct = page * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography 
            variant={isMobile ? "h3" : "h2"} 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #ff6b35, #f7931e)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
          >
            <ElectricBolt sx={{ 
              fontSize: { xs: 30, md: 40 }, 
              mr: { xs: 1, sm: 2 }, 
              verticalAlign: 'middle' 
            }} />
            Our Products
          </Typography>
          <Typography variant={isMobile ? "h6" : "h5"} color="text.secondary">
            Discover the latest mobile devices and accessories
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={3}>
        {/* Filters Sidebar */}
        <Grid item xs={12} md={3}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card sx={{ 
              borderRadius: 3, 
              boxShadow: 3, 
              position: 'sticky', 
              top: 100,
              border: '1px solid #e0e0e0'
            }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FilterList color="primary" />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
                      Filters
                    </Typography>
                  </Box>
                  
                  {getActiveFiltersCount() > 0 && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip 
                        label={`${getActiveFiltersCount()} active`} 
                        size="small" 
                        color="primary" 
                        variant="outlined" 
                      />
                      <IconButton size="small" onClick={clearFilters} color="error">
                        <Clear />
                      </IconButton>
                    </Box>
                  )}
                </Box>

                {/* Search Filter */}
                <TextField
                  fullWidth
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />

                {/* Category Filter */}
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Category sx={{ fontSize: 20 }} />
                      Category
                    </Box>
                  </InputLabel>
                  <Select
                    value={filters.category}
                    label="Category"
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="">All Categories</MenuItem>
                    {categories.map(category => (
                      <MenuItem key={category.value} value={category.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {category.icon}
                          {category.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Brand Filter */}
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <BrandingWatermark sx={{ fontSize: 20 }} />
                      Brand
                    </Box>
                  </InputLabel>
                  <Select
                    value={filters.brand}
                    label="Brand"
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="">All Brands</MenuItem>
                    {brands.map(brand => (
                      <MenuItem key={brand} value={brand}>{brand}</MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Divider sx={{ my: 2 }} />

                {/* Price Range */}
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <AttachMoney sx={{ fontSize: 20, color: '#ff6b35' }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ff6b35' }}>
                      Price Range
                    </Typography>
                  </Box>
                  <Slider
                    value={[filters.minPrice, filters.maxPrice]}
                    onChange={(_, newValue) => {
                      handleFilterChange('minPrice', newValue[0]);
                      handleFilterChange('maxPrice', newValue[1]);
                    }}
                    valueLabelDisplay="auto"
                    valueLabelFormat={(value) => `₹${value.toLocaleString()}`}
                    min={0}
                    max={200000}
                    step={1000}
                    sx={{ color: '#ff6b35' }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      ₹{filters.minPrice.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ₹{filters.maxPrice.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Sort */}
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Sort sx={{ fontSize: 20 }} />
                      Sort By
                    </Box>
                  </InputLabel>
                  <Select
                    value={filters.sort}
                    label="Sort By"
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="newest">Newest First</MenuItem>
                    <MenuItem value="price_asc">Price: Low to High</MenuItem>
                    <MenuItem value="price_desc">Price: High to Low</MenuItem>
                    <MenuItem value="rating">Highest Rated</MenuItem>
                    <MenuItem value="discount">Best Discount</MenuItem>
                  </Select>
                </FormControl>

                {/* In Stock Filter */}
                <Button
                  variant={filters.inStock ? "contained" : "outlined"}
                  onClick={() => handleFilterChange('inStock', !filters.inStock)}
                  fullWidth
                  sx={{ 
                    borderRadius: 2,
                    fontWeight: 'bold',
                    bgcolor: filters.inStock ? '#ff6b35' : 'transparent',
                    borderColor: '#ff6b35',
                    color: filters.inStock ? 'white' : '#ff6b35',
                    '&:hover': {
                      bgcolor: filters.inStock ? '#e55a2b' : 'rgba(255,107,53,0.1)',
                      borderColor: '#e55a2b'
                    }
                  }}
                >
                  {filters.inStock ? '✓ In Stock Only' : 'Show In Stock'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Products Grid */}
        <Grid item xs={12} md={9}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Results Header */}
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              mb: 3, 
              flexWrap: 'wrap', 
              gap: 2,
              p: 2,
              bgcolor: 'grey.50',
              borderRadius: 2
            }}>
              <Typography variant="h6" color="text.secondary">
                Showing {filteredProducts.length} products
                {getActiveFiltersCount() > 0 && ` (${getActiveFiltersCount()} filter(s) applied)`}
              </Typography>
              
              {getActiveFiltersCount() > 0 && (
                <Button
                  startIcon={<Clear />}
                  onClick={clearFilters}
                  variant="outlined"
                  color="error"
                  size="small"
                  sx={{ borderRadius: 2, fontWeight: 'bold' }}
                >
                  Clear All
                </Button>
              )}
            </Box>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 }}>
                <CircularProgress size={60} sx={{ color: '#ff6b35' }} />
              </Box>
            ) : filteredProducts.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                  No products found
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Try adjusting your filters or search terms
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={clearFilters}
                  sx={{ bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
                >
                  Clear All Filters
                </Button>
              </Box>
            ) : (
              <>
                <Grid container spacing={3}>
                  <AnimatePresence>
                    {currentProducts.map((product, index) => (
                      <Grid item xs={12} sm={6} lg={4} key={product._id}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          layout
                        >
                          <ProductCard product={product} />
                        </motion.div>
                      </Grid>
                    ))}
                  </AnimatePresence>
                </Grid>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={handlePageChange}
                      color="primary"
                      size="large"
                      showFirstButton
                      showLastButton
                      sx={{
                        '& .MuiPaginationItem-root': {
                          borderRadius: 2,
                          fontWeight: 'bold'
                        },
                        '& .Mui-selected': {
                          bgcolor: '#ff6b35 !important',
                          color: 'white'
                        }
                      }}
                    />
                  </Box>
                )}
              </>
            )}
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Products;