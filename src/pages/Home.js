import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Rating,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  AppBar,
  Toolbar,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Checkbox,
  FormControlLabel,
  Switch,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  ThemeProvider,
  createTheme,
  CssBaseline,
  useMediaQuery,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight,
  Smartphone,
  Watch,
  Headphones,
  MusicNote,
  Bolt,
  Security,
  FilterList,
  Close,
  ShoppingCart,
  Favorite,
  Share,
  LocalOffer,
  BatteryFull,
  CameraAlt,
  Memory,
  Storage,
  Speed,
  Wifi,
  Bluetooth,
  WaterDrop,
  SportsEsports,
  //MonitorHeart,
  ElectricBolt,
  Palette,
  Inventory,
  WorkspacePremium,
  DarkMode,
  LightMode,
  LocalShipping,
  SupportAgent,
  Build,
  CreditCard,
  Phone,
  Email,
  LocationOn,
  Star,
  CheckCircle,
  Groups,
  Security as SecurityIcon,
} from '@mui/icons-material';
import axios from 'axios';

// Create light and dark themes
const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#ff6b35',
      light: '#ff9b68',
      dark: '#c53a04',
    },
    secondary: {
      main: '#2196f3',
      light: '#6ec6ff',
      dark: '#0069c0',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#333333',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      '@media (min-width:600px)': {
        fontSize: '3rem',
      },
      '@media (min-width:960px)': {
        fontSize: '3.5rem',
      },
    },
    h2: {
      fontSize: '2rem',
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
      '@media (min-width:960px)': {
        fontSize: '3rem',
      },
    },
    h3: {
      fontSize: '1.75rem',
      '@media (min-width:600px)': {
        fontSize: '2rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2.5rem',
      },
    },
    h4: {
      fontSize: '1.5rem',
      '@media (min-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2rem',
      },
    },
    h5: {
      fontSize: '1.25rem',
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h6: {
      fontSize: '1.1rem',
      '@media (min-width:600px)': {
        fontSize: '1.25rem',
      },
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: '#333333',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: '#333333',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
          '@media (min-width:600px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
        },
      },
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ff6b35',
      light: '#ff9b68',
      dark: '#c53a04',
    },
    secondary: {
      main: '#2196f3',
      light: '#6ec6ff',
      dark: '#0069c0',
    },
    background: {
      default: '#0a0a0a',
      paper: '#1a1a2e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      '@media (min-width:600px)': {
        fontSize: '3rem',
      },
      '@media (min-width:960px)': {
        fontSize: '3.5rem',
      },
    },
    h2: {
      fontSize: '2rem',
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
      '@media (min-width:960px)': {
        fontSize: '3rem',
      },
    },
    h3: {
      fontSize: '1.75rem',
      '@media (min-width:600px)': {
        fontSize: '2rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2.5rem',
      },
    },
    h4: {
      fontSize: '1.5rem',
      '@media (min-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2rem',
      },
    },
    h5: {
      fontSize: '1.25rem',
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h6: {
      fontSize: '1.1rem',
      '@media (min-width:600px)': {
        fontSize: '1.25rem',
      },
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a2e',
          color: '#ffffff',
          border: '1px solid #333',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          color: '#ffffff',
          boxShadow: 'none',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
          '@media (min-width:600px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
        },
      },
    },
  },
});

// ImageSlider Component
const ImageSlider = ({ offers, darkMode }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:960px)');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % offers.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [offers.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % offers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + offers.length) % offers.length);
  };

  const sliderHeight = isMobile ? 250 : isTablet ? 350 : 400;

  return (
    <Box sx={{ 
      position: 'relative', 
      height: `${sliderHeight}px`, 
      mb: { xs: 2, sm: 3, md: 4 }, 
      overflow: 'hidden', 
      borderRadius: { xs: 2, md: 3 } 
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -300 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: offers[currentSlide].bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            borderRadius: '16px',
          }}
        >
          <Box sx={{ 
            textAlign: 'center', 
            p: { xs: 2, sm: 3, md: 4 }, 
            width: '100%',
            maxWidth: '90%',
            mx: 'auto'
          }}>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Typography 
                variant={isMobile ? "h4" : isTablet ? "h3" : "h2"}
                sx={{ 
                  fontWeight: 'bold', 
                  mb: { xs: 1, md: 2 },
                  textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                  background: 'linear-gradient(45deg, #fff, #e0e0e0)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  lineHeight: 1.2,
                }}
              >
                {offers[currentSlide].title}
              </Typography>
              <Typography 
                variant={isMobile ? "h6" : "h5"}
                sx={{ 
                  mb: { xs: 1, md: 2 }, 
                  opacity: 0.9, 
                  fontWeight: 600,
                  fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' }
                }}
              >
                {offers[currentSlide].subtitle}
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  mb: { xs: 2, md: 3 }, 
                  opacity: 0.8, 
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                {offers[currentSlide].description}
              </Typography>
              <Button 
                variant="contained" 
                size={isMobile ? "medium" : "large"}
                sx={{
                  bgcolor: '#ff6b35',
                  color: 'white',
                  px: { xs: 3, md: 4 },
                  py: { xs: 1, md: 1.5 },
                  fontSize: { xs: '0.9rem', md: '1.1rem' },
                  fontWeight: 'bold',
                  borderRadius: '25px',
                  boxShadow: '0 8px 25px rgba(255,107,53,0.3)',
                  '&:hover': {
                    bgcolor: '#e55a2b',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(255,107,53,0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {offers[currentSlide].buttonText}
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </AnimatePresence>
          
          


      {/* Navigation Arrows */}
      <IconButton 
        onClick={prevSlide}
        sx={{
          position: 'absolute',
          left: { xs: 5, md: 10 },
          top: '50%',
          transform: 'translateY(-50%)',
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.3)',
          },
          display: { xs: 'none', sm: 'flex' }
        }}
        size={isMobile ? "small" : "medium"}
      >
        <ChevronLeft />
      </IconButton>
      <IconButton 
        onClick={nextSlide}
        sx={{
          position: 'absolute',
          right: { xs: 5, md: 10 },
          top: '50%',
          transform: 'translateY(-50%)',
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.3)',
          },
          display: { xs: 'none', sm: 'flex' }
        }}
        size={isMobile ? "small" : "medium"}
      >
        <ChevronRight />
      </IconButton>
      
      {/* Slide Indicators */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: { xs: 10, md: 20 }, 
        left: '50%', 
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 1,
      }}>
        {offers.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrentSlide(index)}
            sx={{
              width: { xs: 8, md: 12 },
              height: { xs: 8, md: 12 },
              borderRadius: '50%',
              bgcolor: currentSlide === index ? '#ff6b35' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                bgcolor: '#ff6b35',
                transform: 'scale(1.2)',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

const Home = () => {
  const [darkMode, setDarkMode] = useState(true);
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:960px)');
  
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [mobileProducts, setMobileProducts] = useState([]);
  const [accessoryProducts, setAccessoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [/*cartCount*/, setCartCount] = useState(0);
  const [searchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [filters, setFilters] = useState({
    priceRange: [0, 200000],
    brands: [],
    ratings: 0,
    inStock: false
  });

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Enhanced product data for Chaudhary Mobile
  const realProducts = useMemo(() => [
    // ... (product data remains the same)
    {
      _id: '1',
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
      isFeatured: true,
      isTrending: true,
      colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet'],
      tags: ['Flagship', 'Camera', 'Business'],
      connectivity: '5G, Wi-Fi 6E, Bluetooth 5.3',
      waterResistance: 'IP68',
      warranty: '2 Years'
    },
    {
      _id: '2',
      name: 'Apple iPhone 15 Pro Max',
      description: 'Titanium design with A17 Pro chip and advanced camera system.',
      detailedDescription: 'The iPhone 15 Pro Max features aerospace-grade titanium design, making it the lightest Pro model ever. The A17 Pro chip enables console-level gaming performance. The pro camera system with 48MP Main camera delivers incredible detail.',
      price: 159900,
      originalPrice: 169900,
      category: 'Smartphones',
      brand: 'Apple',
      images: [
        'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-naturaltitanium',
        'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-bluetitanium',
      ],
      stock: 6,
      features: ['Titanium Design', 'A17 Pro Chip', 'Action Button', 'USB-C', '48MP Camera', 'ProMotion Display'],
      specifications: {
        'Display': '6.7" Super Retina XDR',
        'Processor': 'A17 Pro',
        'RAM': '8GB',
        'Storage': '256GB',
        'Camera': '48MP + 12MP + 12MP',
        'Battery': '4422mAh',
        'OS': 'iOS 17',
        'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3'
      },
      discount: 6,
      rating: 4.9,
      reviews: [
        { user: 'Amit Kumar', rating: 5, comment: 'Best iPhone ever! The titanium feels amazing.' },
        { user: 'Neha Singh', rating: 5, comment: 'Camera quality is outstanding for photography' }
      ],
      isFeatured: true,
      isTrending: true,
      colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
      tags: ['Premium', 'Camera', 'iOS'],
      connectivity: '5G, Wi-Fi 6E, Bluetooth 5.3',
      waterResistance: 'IP68',
      warranty: '1 Year'
    },
    {
      _id: '3',
      name: 'OnePlus Buds Pro 2',
      description: 'Premium noise cancelling earbuds with crystal clear sound.',
      detailedDescription: 'The OnePlus Buds Pro 2 feature advanced noise cancellation technology with up to 48dB noise reduction. With Hi-Res Audio Wireless support and 39-hour total battery life, these earbuds deliver exceptional sound quality.',
      price: 11999,
      originalPrice: 14999,
      category: 'Wireless Earbuds',
      brand: 'OnePlus',
      images: [
        'https://oasis.opstatics.com/content/dam/oasis/page/2023/buds-pro-2/spec/obsidian-black-spec.png',
        'https://oasis.opstatics.com/content/dam/oasis/page/2023/buds-pro-2/spec/arbor-green-spec.png',
      ],
      stock: 25,
      features: ['Active Noise Cancellation', 'Hi-Res Audio', '39H Battery', 'Fast Charging', 'IP55 Water Resistance'],
      specifications: {
        'Battery': '9H + 30H (case)',
        'Noise Cancellation': 'Up to 48dB',
        'Connectivity': 'Bluetooth 5.2',
        'Water Resistance': 'IP55',
        'Driver': '11mm + 6mm',
        'Charging': 'Warp Charge'
      },
      discount: 20,
      rating: 4.5,
      reviews: [
        { user: 'Vikram Mehta', rating: 5, comment: 'Excellent noise cancellation and sound quality' },
        { user: 'Sonia Reddy', rating: 4, comment: 'Comfortable for long listening sessions' }
      ],
      isFeatured: true,
      isTrending: false,
      colors: ['Obsidian Black', 'Arbor Green'],
      tags: ['Premium', 'Noise Cancellation', 'Wireless'],
      connectivity: 'Bluetooth 5.2',
      waterResistance: 'IP55',
      warranty: '1 Year'
    },
    {
      _id: '4',
      name: 'Noise ColorFit Pulse 3',
      description: 'Advanced smartwatch with 1.96" display and health monitoring.',
      detailedDescription: 'The Noise ColorFit Pulse 3 features a 1.96" AMOLED display with 500 nits brightness. Track your blood oxygen levels with SpO2 monitoring and choose from 100+ sports modes. 7-day battery life ensures uninterrupted usage.',
      price: 2999,
      originalPrice: 3999,
      category: 'Smart Watches',
      brand: 'Noise',
      images: [
        'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/1161-black_600x.png',
        'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/1161-blue_600x.png',
      ],
      stock: 40,
      features: ['1.96" AMOLED', 'Spo2 Monitoring', '100+ Sports Modes', '7 Days Battery', 'Heart Rate Monitor'],
      specifications: {
        'Display': '1.96" AMOLED, 500 nits',
        'Battery': '280mAh, 7 days',
        'Connectivity': 'Bluetooth 5.3',
        'Water Resistance': 'IP68',
        'Sports Modes': '100+',
        'Compatibility': 'Android & iOS'
      },
      discount: 25,
      rating: 4.3,
      reviews: [
        { user: 'Rajesh Kumar', rating: 4, comment: 'Great value for money with accurate tracking' },
        { user: 'Pooja Verma', rating: 5, comment: 'Display is very bright and clear' }
      ],
      isFeatured: true,
      isTrending: true,
      colors: ['Jet Black', 'Midnight Blue', 'Rose Pink'],
      tags: ['Fitness', 'Smartwatch', 'Budget'],
      connectivity: 'Bluetooth 5.3',
      waterResistance: 'IP68',
      warranty: '1 Year'
    },
    {
      _id: '5',
      name: 'Sony WH-1000XM5',
      description: 'Industry-leading noise canceling with 30H battery life.',
      detailedDescription: 'The Sony WH-1000XM5 wireless headphones feature industry-leading noise cancellation with Dual Noise Sensor technology. With 30-hour battery life, touch controls, and speak-to-chat technology.',
      price: 29990,
      originalPrice: 34990,
      category: 'Headphones',
      brand: 'Sony',
      images: [
        'https://www.sony.co.in/image/5c8d0b0c9e7d191771f802d5d3e7f5d6',
        'https://www.sony.co.in/image/5c8d0b0c9e7d191771f802d5d3e7f5d6_1',
      ],
      stock: 15,
      features: ['Noise Cancellation', '30H Battery', 'Touch Controls', 'Voice Assistant', 'Quick Charge'],
      specifications: {
        'Battery': '30 hours with ANC',
        'Fast Charge': '3 hours in 3 min',
        'Noise Cancellation': 'Yes, Dual Noise Sensor',
        'Weight': '250g',
        'Connectivity': 'Bluetooth 5.2',
        'Driver': '30mm dome type'
      },
      discount: 14,
      rating: 4.8,
      reviews: [
        { user: 'Anil Kapoor', rating: 5, comment: 'Best noise cancellation I have ever experienced' },
        { user: 'Meera Nair', rating: 4, comment: 'Very comfortable for long flights' }
      ],
      isFeatured: true,
      isTrending: false,
      colors: ['Black', 'Silver'],
      tags: ['Premium', 'Noise Cancellation', 'Wireless'],
      connectivity: 'Bluetooth 5.2',
      waterResistance: 'None',
      warranty: '2 Years'
    },
    {
      _id: '6',
      name: 'Anker 733 Power Bank',
      description: '10,000mAh Power Bank with 65W Fast Charging.',
      detailedDescription: 'The Anker 733 Power Bank features 65W fast charging capability with 10,000mAh capacity. Can charge laptops, smartphones, and tablets simultaneously with its multiple ports.',
      price: 4999,
      originalPrice: 6999,
      category: 'Power Banks',
      brand: 'Anker',
      images: [
        'https://www.anker.com/cdn/shop/files/733_1.jpg',
      ],
      stock: 30,
      features: ['65W Fast Charging', '10,000mAh', 'Multiple Ports', 'LED Display', 'Portable'],
      specifications: {
        'Capacity': '10,000mAh',
        'Output': '65W Max',
        'Input': '65W Max',
        'Ports': '2 USB-C, 1 USB-A',
        'Weight': '220g',
        'Display': 'LED Power Indicator'
      },
      discount: 29,
      rating: 4.6,
      reviews: [
        { user: 'Sanjay Gupta', rating: 5, comment: 'Charges my laptop and phone simultaneously!' },
        { user: 'Ritu Sharma', rating: 4, comment: 'Compact and powerful, perfect for travel' }
      ],
      isFeatured: true,
      isTrending: true,
      colors: ['Black'],
      tags: ['Fast Charging', 'Portable', 'Multi-Device'],
      connectivity: 'USB-C, USB-A',
      warranty: '18 Months'
    }
  ], []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Using axios for API call demonstration
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1', {
          timeout: 5000
        });
        
        console.log('API Response:', response.data);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const products = realProducts;
        setFeaturedProducts(products.filter(p => p.isFeatured));
        setTrendingProducts(products.filter(p => p.isTrending));
        setMobileProducts(products.filter(p => p.category === 'Smartphones'));
        setAccessoryProducts(products.filter(p => p.category !== 'Smartphones').slice(0, 4));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        const products = realProducts;
        setFeaturedProducts(products.filter(p => p.isFeatured));
        setTrendingProducts(products.filter(p => p.isTrending));
        setMobileProducts(products.filter(p => p.category === 'Smartphones'));
        setAccessoryProducts(products.filter(p => p.category !== 'Smartphones').slice(0, 4));
        setLoading(false);
      }
    };

    fetchProducts();
  }, [realProducts]);

  const categories = [
    {
      name: 'Smartphones',
      icon: <Smartphone sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }} />,
      description: 'Latest smartphones',
      color: '#2196f3',
      count: `${mobileProducts.length}+ Products`
    },
    {
      name: 'Smart Watches',
      icon: <Watch sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }} />,
      description: 'Smartwatches & fitness bands',
      color: '#ff9800',
      count: `${accessoryProducts.filter(p => p.category === 'Smart Watches').length}+ Products`
    },
    {
      name: 'Wireless Earbuds',
      icon: <Headphones sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }} />,
      description: 'Wireless earphones',
      color: '#4caf50',
      count: `${accessoryProducts.filter(p => p.category === 'Wireless Earbuds').length}+ Products`
    },
    {
      name: 'Power Banks',
      icon: <BatteryFull sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }} />,
      description: 'Portable chargers',
      color: '#9c27b0',
      count: `${accessoryProducts.filter(p => p.category === 'Power Banks').length}+ Products`
    },
  ];

  const offers = [
    {
      title: "CHAUDHARY MOBILE",
      subtitle: "Premium Mobile Accessories & Repair",
      description: "Genuine products, professional service, and unbeatable prices",
      bgColor: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      buttonText: "Shop Products"
    },
    {
      title: "FREE SHIPPING",
      subtitle: "On orders above ₹1999",
      description: "Across all products with no hidden charges",
      bgColor: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
      buttonText: "Explore Offers"
    },
    {
      title: "EXPERT REPAIR",
      subtitle: "Certified Technicians",
      description: "Professional mobile repair services with warranty",
      bgColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      buttonText: "Book Repair"
    }
  ];

  const stats = [
    { icon: <Groups sx={{ fontSize: { xs: 30, md: 40 } }} />, value: '10K+', label: 'Happy Customers' },
    { icon: <SupportAgent sx={{ fontSize: { xs: 30, md: 40 } }} />, value: '24/7', label: 'Support' },
    { icon: <SecurityIcon sx={{ fontSize: { xs: 30, md: 40 } }} />, value: '1Yr', label: 'Warranty' },
  ];

  const services = [
    { icon: <LocalShipping sx={{ fontSize: { xs: 30, md: 40 } }} />, title: 'Free Shipping', description: 'On orders above 1999' },
    { icon: <CheckCircle sx={{ fontSize: { xs: 30, md: 40 } }} />, title: '1 Year Warranty', description: 'On all products' },
    { icon: <Build sx={{ fontSize: { xs: 30, md: 40 } }} />, title: 'Expert Repair', description: 'Certified technicians' },
    { icon: <CreditCard sx={{ fontSize: { xs: 30, md: 40 } }} />, title: 'Easy EMI', description: 'No cost options' },
  ];

  const nextCategory = () => {
    setCurrentCategoryIndex((prev) => (prev + 1) % categories.length);
  };

  const prevCategory = () => {
    setCurrentCategoryIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const currentCategory = categories[currentCategoryIndex];

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCategoryDialogOpen(true);
  };

  const handleBuyNow = (product) => {
    setCartCount(prev => prev + 1);
    alert(`Added ${product.name} to cart!`);
  };

  const handleAddToCart = (product) => {
    setCartCount(prev => prev + 1);
    alert(`Added ${product.name} to cart!`);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const applyFilters = () => {
    setFilterDialogOpen(false);
    console.log('Filters applied:', filters);
  };

  const resetFilters = () => {
    setFilters({
      priceRange: [0, 200000],
      brands: [],
      ratings: 0,
      inStock: false
    });
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const handleBrandChange = (event) => {
    setBrandFilter(event.target.value);
  };

  // Filtered products based on search and filters
  const filteredProducts = useMemo(() => {
    let filtered = realProducts;
    
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (brandFilter) {
      filtered = filtered.filter(product => product.brand === brandFilter);
    }
    
    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }
    
    // Apply additional filters
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1] &&
      product.rating >= filters.ratings &&
      (!filters.inStock || product.stock > 0)
    );
    
    return filtered;
  }, [realProducts, searchQuery, sortBy, brandFilter, filters]);

  // Floating Icons for Background Animation
  const FloatingIcons = () => (
    <Box sx={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
      <AnimatePresence>
        {[...Array(isMobile ? 8 : 15)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              fontSize: isMobile ? '16px' : '24px',
              opacity: darkMode ? 0.05 : 0.1,
              color: ['#ff6b35', '#2196f3', '#4caf50', '#9c27b0'][i % 4],
              left: `${(i * 7) % 100}%`,
              top: `${(i * 11) % 100}%`
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.sin(i) * 50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[
              <Smartphone />, <Watch />, <Headphones />, <MusicNote />, 
              <Bolt />, <Security />, <BatteryFull />, <CameraAlt />,
              <Memory />, <Storage />, <Speed />, <Wifi />,
              <Bluetooth />, <WaterDrop />, <SportsEsports />
            ][i % 15]}
          </motion.div>
        ))}
      </AnimatePresence>
    </Box>
  );

  // Animated Background Gradient
  const AnimatedBackground = () => (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: darkMode 
          ? 'linear-gradient(-45deg, #0f0f23, #1a1a2e, #16213e, #0f3460)'
          : 'linear-gradient(-45deg, #f5f5f5, #e0e0e0, #ffffff, #f0f0f0)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        zIndex: -1,
        '@keyframes gradient': {
          '0%': {
            backgroundPosition: '0% 50%'
          },
          '50%': {
            backgroundPosition: '100% 50%'
          },
          '100%': {
            backgroundPosition: '0% 50%'
          }
        }
      }}
    />
  );

  // Specification Icons Component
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
      />
      <Chip 
        icon={<CameraAlt />} 
        label={`${product.specifications.Camera?.split('+')[0]}`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
      />
      <Chip 
        icon={<Memory />} 
        label={`${product.specifications.RAM} RAM`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
      />
      <Chip 
        icon={<Storage />} 
        label={`${product.specifications.Storage} Storage`} 
        variant="outlined" 
        size={isMobile ? "small" : "medium"}
      />
    </Box>
  );

  // Enhanced Product Card Component
  const ProductCard = ({ product, showStars = false }) => (
    <Card 
      sx={{ 
        maxWidth: { xs: 280, sm: 300, md: 350 }, 
        width: '100%',
        m: { xs: 0.5, sm: 1 }, 
        boxShadow: { xs: 1, sm: 3 },
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        background: darkMode 
          ? 'linear-gradient(145deg, #1e1e1e, #2d2d2d)' 
          : 'linear-gradient(145deg, #ffffff, #f5f5f5)',
        border: darkMode ? '1px solid #333' : '1px solid #e0e0e0',
        '&:hover': {
          transform: { xs: 'translateY(-4px)', sm: 'translateY(-8px)' },
          boxShadow: '0 12px 28px rgba(255,107,53,0.3)',
        }
      }}
      onClick={() => handleProductClick(product)}
    >
      <Box sx={{ position: 'relative' }}>
        <img 
          src={product.images[0]} 
          alt={product.name}
          style={{
            width: '100%',
            height: isMobile ? '150px' : isTablet ? '180px' : '200px',
            objectFit: 'cover',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px'
          }}
        />
        <Chip 
          label={`${product.discount}% OFF`}
          color="error"
          size={isMobile ? "small" : "medium"}
          sx={{ 
            position: 'absolute', 
            top: { xs: 5, sm: 10 }, 
            left: { xs: 5, sm: 10 },
            fontWeight: 'bold',
            bgcolor: '#ff6b35',
            fontSize: { xs: '0.7rem', sm: '0.8rem' }
          }}
        />
        <Box sx={{ 
          position: 'absolute', 
          top: { xs: 5, sm: 10 }, 
          right: { xs: 5, sm: 10 }, 
          display: 'flex', 
          gap: 0.5,
          flexDirection: 'column'
        }}>
          {product.tags?.slice(0, 2).map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ 
                bgcolor: darkMode ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.9)',
                color: darkMode ? 'white' : 'black',
                fontSize: { xs: '0.5rem', sm: '0.6rem' },
                height: { xs: '18px', sm: '20px' },
                display: { xs: 'none', sm: 'flex' }
              }}
            />
          ))}
        </Box>
        {showStars && product.isTrending && (
          <Box sx={{ position: 'absolute', bottom: 10, left: 10 }}>
            <Star sx={{ color: '#ffd700', fontSize: { xs: 16, sm: 20 } }} />
          </Box>
        )}
      </Box>
      <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
        <Typography 
          variant={isMobile ? "subtitle1" : "h6"} 
          gutterBottom 
          sx={{ 
            fontWeight: 'bold', 
            height: { xs: '40px', sm: '48px' }, 
            overflow: 'hidden', 
            color: darkMode ? 'white' : 'black',
            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
          }}
        >
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating 
            value={product.rating} 
            readOnly 
            precision={0.1} 
            size={isMobile ? "small" : "medium"} 
          />
          <Typography 
            variant="body2" 
            color={darkMode ? "grey.400" : "grey.600"} 
            sx={{ ml: 1, fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
          >
            ({product.rating})
          </Typography>
        </Box>
        <Typography 
          variant="body2" 
          color={darkMode ? "grey.400" : "grey.600"} 
          sx={{ 
            mb: 2, 
            height: { xs: '32px', sm: '40px' }, 
            overflow: 'hidden',
            fontSize: { xs: '0.75rem', sm: '0.8rem' },
            display: { xs: 'none', sm: 'block' }
          }}
        >
          {product.description}
        </Typography>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          mb: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 0 },
         // alignItems: { xs: 'flex-start', sm: 'center' }
        }}>
          <Box>
            <Typography 
              variant={isMobile ? "subtitle1" : "h6"} 
              color="#ff6b35" 
              sx={{ 
                fontWeight: 'bold',
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
              }}
            >
              ₹{product.price.toLocaleString()}
            </Typography>
            <Typography 
              variant="body2" 
              color={darkMode ? "grey.400" : "grey.600"} 
              sx={{ 
                textDecoration: 'line-through',
                fontSize: { xs: '0.7rem', sm: '0.8rem' }
              }}
            >
              ₹{product.originalPrice.toLocaleString()}
            </Typography>
          </Box>
          <Chip 
            label={`Save ₹${(product.originalPrice - product.price).toLocaleString()}`}
            color="success"
            size={isMobile ? "small" : "medium"}
            variant="outlined"
            sx={{ 
              fontSize: { xs: '0.6rem', sm: '0.7rem' },
              display: { xs: 'none', sm: 'flex' }
            }}
          />
        </Box>
        <Button 
          variant="contained" 
          fullWidth
          startIcon={<ShoppingCart />}
          onClick={(e) => {
            e.stopPropagation();
            handleBuyNow(product);
          }}
          size={isMobile ? "small" : "medium"}
          sx={{
            bgcolor: '#ff6b35',
            fontSize: { xs: '0.8rem', sm: '0.9rem' },
            '&:hover': {
              bgcolor: '#e55a2b',
            }
          }}
        >
          Buy Now
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box sx={{ 
        position: 'relative', 
        minHeight: '100vh', 
        overflow: 'hidden',
        bgcolor: darkMode ? '#0a0a0a' : '#f5f5f5',
        color: darkMode ? 'white' : 'black'
      }}>
        <AnimatedBackground />
        <FloatingIcons />
        
        {/* App Bar */}
        <AppBar position="static" sx={{ 
          bgcolor: darkMode ? 'transparent' : '#ffffff',
          boxShadow: darkMode ? 'none' : '0 2px 10px rgba(0,0,0,0.1)',
          mb: { xs: 1, sm: 2 } 
        }}>
          <Toolbar sx={{ 
            minHeight: { xs: '56px', sm: '64px' },
            px: { xs: 1, sm: 2 }
          }}>
            <Typography 
              variant={isMobile ? "h6" : "h5"} 
              component="div" 
              sx={{ 
                flexGrow: 1, 
                color: darkMode ? 'white' : 'black',
                fontSize: { xs: '1rem', sm: '1.25rem' }
              }}
            >
              Chaudhary Mobile Centre
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={darkMode}
                  onChange={toggleDarkMode}
                  icon={<LightMode />}
                  checkedIcon={<DarkMode />}
                  color="primary"
                  size={isMobile ? "small" : "medium"}
                />
              }
              label={isMobile ? "" : (darkMode ? "Light" : "Dark")}
              sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
            />
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <ImageSlider offers={offers} darkMode={darkMode} />
          
          <Container maxWidth="xl" sx={{ py: { xs: 1, sm: 2, md: 3 } }}>
            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Paper elevation={3} sx={{ 
                mb: { xs: 3, sm: 4, md: 6 }, 
                p: { xs: 2, sm: 3, md: 4 }, 
                background: darkMode 
                  ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
                  : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: { xs: 2, md: 3 }, 
                border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
              }}>
                <Grid container spacing={{ xs: 2, md: 4 }} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <Typography 
                      variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
                      sx={{ 
                        fontWeight: 'bold', 
                        mb: { xs: 1, md: 2 },
                        background: 'linear-gradient(45deg, #ff6b35, #f7931e)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        textAlign: { xs: 'center', md: 'left' }
                      }}
                    >
                      Chaudhary Mobile Centre
                    </Typography>
                    <Typography 
                      variant={isMobile ? "h6" : "h5"} 
                      sx={{ 
                        mb: { xs: 1, md: 2 }, 
                        color: darkMode ? '#e0e0e0' : '#666666',
                        textAlign: { xs: 'center', md: 'left' }
                      }}
                    >
                      Premium Mobile Accessories & Repair
                    </Typography>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        mb: { xs: 2, md: 3 }, 
                        color: darkMode ? '#b0b0b0' : '#777777', 
                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                        textAlign: { xs: 'center', md: 'left' }
                      }}
                    >
                      Genuine products, professional service, and unbeatable prices.  
                      Your one-stop solution for all mobile needs with authorized service centers.
                    </Typography>
                    <Box sx={{ 
                      display: 'flex', 
                      gap: { xs: 1, sm: 2 }, 
                      flexWrap: 'wrap',
                      justifyContent: { xs: 'center', md: 'flex-start' }
                    }}>
                      <Button 
                        variant="contained" 
                        size={isMobile ? "medium" : "large"}
                        sx={{
                          bgcolor: '#ff6b35',
                          px: { xs: 3, md: 4 },
                          fontSize: { xs: '0.8rem', sm: '0.9rem' },
                          '&:hover': {
                            bgcolor: '#e55a2b',
                          }
                        }}
                      >
                        Shop Products
                      </Button>
                      <Button 
                        variant="outlined" 
                        size={isMobile ? "medium" : "large"}
                        sx={{
                          borderColor: '#ff6b35',
                          color: '#ff6b35',
                          px: { xs: 3, md: 4 },
                          fontSize: { xs: '0.8rem', sm: '0.9rem' },
                          '&:hover': {
                            borderColor: '#e55a2b',
                            bgcolor: 'rgba(255,107,53,0.1)',
                          }
                        }}
                      >
                        Book Repair
                      </Button>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                      {stats.map((stat, index) => (
                        <Grid item xs={4} key={index}>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Card sx={{ 
                              textAlign: 'center', 
                              p: { xs: 1, sm: 2, md: 3 }, 
                              background: darkMode 
                                ? 'linear-gradient(135deg, #252540 0%, #1e1e38 100%)'
                                : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                              border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
                            }}>
                              <CardContent sx={{ p: { xs: '8px !important', sm: 2 } }}>
                                <Box sx={{ color: '#ff6b35', mb: { xs: 0.5, sm: 1 } }}>
                                  {stat.icon}
                                </Box>
                                <Typography 
                                  variant={isMobile ? "h5" : "h4"} 
                                  sx={{ 
                                    fontWeight: 'bold', 
                                    color: darkMode ? 'white' : 'black', 
                                    mb: { xs: 0.5, sm: 1 },
                                    fontSize: { xs: '1.1rem', sm: '1.5rem', md: '2rem' }
                                  }}
                                >
                                  {stat.value}
                                </Typography>
                                <Typography 
                                  variant="body2" 
                                  sx={{ 
                                    color: darkMode ? '#b0b0b0' : '#666666',
                                    fontSize: { xs: '0.7rem', sm: '0.8rem' }
                                  }}
                                >
                                  {stat.label}
                                </Typography>
                              </CardContent>
                            </Card>
                          </motion.div>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>

            {/* Services Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                <Typography 
                  variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
                  sx={{ 
                    textAlign: 'center', 
                    mb: { xs: 2, sm: 3, md: 4 }, 
                    fontWeight: 'bold',
                    background: 'linear-gradient(45deg, #2196f3, #21CBF3)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent'
                  }}
                >
                  Our Services
                </Typography>
                <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                  {services.map((service, index) => (
                    <Grid item xs={6} sm={6} md={3} key={index}>
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card sx={{ 
                          textAlign: 'center', 
                          p: { xs: 1.5, sm: 2, md: 3 }, 
                          height: '100%',
                          background: darkMode 
                            ? 'linear-gradient(135deg, #252540 0%, #1e1e38 100%)'
                            : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                          border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
                        }}>
                          <CardContent sx={{ p: { xs: '8px !important', sm: 2 } }}>
                            <Box sx={{ color: '#ff6b35', mb: { xs: 1, sm: 2 } }}>
                              {service.icon}
                            </Box>
                            <Typography 
                              variant={isMobile ? "subtitle1" : "h6"} 
                              sx={{ 
                                fontWeight: 'bold', 
                                color: darkMode ? 'white' : 'black', 
                                mb: { xs: 0.5, sm: 1 },
                                fontSize: { xs: '0.9rem', sm: '1rem' }
                              }}
                            >
                              {service.title}
                            </Typography>
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                color: darkMode ? '#b0b0b0' : '#666666',
                                fontSize: { xs: '0.7rem', sm: '0.8rem' }
                              }}
                            >
                              {service.description}
                            </Typography>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </motion.div>

{/* Category Navigation with Arrows */}
<Box sx={{ 
  display: 'flex', 
  justifyContent: 'center', 
  alignItems: 'center', 
  mb: { xs: 2, sm: 3, md: 4 }, 
  gap: { xs: 1, sm: 2 },
  flexDirection: { xs: 'column', sm: 'row' },
  position: 'relative', // Add this for absolute positioning
  minHeight: '60px' // Ensure consistent height
}}>
  {/* Left Arrow - Positioned absolutely on left */}
  <IconButton 
    onClick={prevCategory} 
    size={isMobile ? "small" : "medium"}
    sx={{ 
      bgcolor: darkMode ? 'rgba(45,55,72,0.9)' : 'rgba(248,249,250,0.9)',
      color: darkMode ? 'white' : 'black',
      position: { xs: 'absolute', sm: 'static' }, // Absolute on mobile, normal on larger screens
      left: { xs: 10, sm: 'auto' }, // Position from left on mobile
      top: '50%',
      transform: { xs: 'translateY(-50%)', sm: 'none' }, // Center vertically on mobile
      zIndex: 1
    }}
  >
    <ChevronLeft />
  </IconButton>
  
  {/* Category Card */}
  <Card sx={{ 
    p: { xs: 1, sm: 2 }, 
    bgcolor: darkMode ? 'rgba(45,55,72,0.9)' : 'rgba(248,249,250,0.9)',
    backdropFilter: 'blur(10px)',
    border: darkMode ? '1px solid #4a5568' : '1px solid #ced4da',
    minWidth: { xs: '200px', sm: 'auto' }, // Ensure minimum width on mobile
    textAlign: 'center'
  }}>
    <Typography 
      variant={isMobile ? "subtitle1" : "h6"} 
      sx={{ 
        fontWeight: 'bold', 
        textAlign: 'center', 
        color: darkMode ? 'white' : 'black',
        fontSize: { xs: '0.9rem', sm: '1rem' }
      }}
    >
      Featured: {currentCategory.name}
    </Typography>
  </Card>

  {/* Right Arrow - Positioned absolutely on right */}
  <IconButton 
    onClick={nextCategory} 
    size={isMobile ? "small" : "medium"}
    sx={{ 
      bgcolor: darkMode ? 'rgba(45,55,72,0.9)' : 'rgba(248,249,250,0.9)',
      color: darkMode ? 'white' : 'black',
      position: { xs: 'absolute', sm: 'static' }, // Absolute on mobile, normal on larger screens
      right: { xs: 10, sm: 'auto' }, // Position from right on mobile
      top: '50%',
      transform: { xs: 'translateY(-50%)', sm: 'none' }, // Center vertically on mobile
      zIndex: 1
    }}
  >
    <ChevronRight />
  </IconButton>
</Box>

{/* Featured Products Section */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <Box sx={{ 
    mb: { xs: 3, sm: 4, md: 6 }, 
    p: { xs: 2, sm: 3, md: 4 }, 
    background: darkMode 
      ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
      : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
    borderRadius: { xs: 2, md: 3 }, 
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
  }}>
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      mb: { xs: 2, sm: 3, md: 4 }, 
      flexWrap: 'wrap', 
      gap: 2,
      flexDirection: { xs: 'column', sm: 'row' }
    }}>
      <Typography 
        variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
        sx={{ 
          fontWeight: 'bold', 
          background: 'linear-gradient(45deg, #ff6b35, #f7931e)', 
          backgroundClip: 'text', 
          WebkitBackgroundClip: 'text', 
          color: 'transparent',
          textAlign: { xs: 'center', sm: 'left' }
        }}
      >
        <ElectricBolt sx={{ 
          fontSize: { xs: 24, sm: 30, md: 40 }, 
          mr: { xs: 1, sm: 2 }, 
          verticalAlign: 'middle' 
        }} />
        Featured Products ({featuredProducts.length})
      </Typography>
      
      <Box sx={{ 
        display: 'flex', 
        gap: { xs: 1, sm: 2 }, 
        alignItems: 'center', 
        flexWrap: 'wrap',
        justifyContent: { xs: 'center', sm: 'flex-end' },
        width: { xs: '100%', sm: 'auto' }
      }}>
        <FormControl 
          size={isMobile ? "small" : "medium"} 
          sx={{ 
            minWidth: { xs: 100, sm: 120 },
            width: { xs: '48%', sm: 'auto' }
          }}
        >
          <InputLabel sx={{ 
            color: darkMode ? 'grey.400' : 'grey.600',
            fontSize: { xs: '0.8rem', sm: '0.9rem' }
          }}>
            Sort By
          </InputLabel>
          <Select 
            value={sortBy} 
            onChange={handleSortChange} 
            label="Sort By"
            sx={{ 
              bgcolor: darkMode ? '#2d3748' : '#f8f9fa',
              color: darkMode ? 'white' : 'black',
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: darkMode ? '#4a5568' : '#ced4da',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#ff6b35',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#ff6b35',
              },
            }}
          >
            <MenuItem value="">Default</MenuItem>
            <MenuItem value="price-low">Price: Low to High</MenuItem>
            <MenuItem value="price-high">Price: High to Low</MenuItem>
            <MenuItem value="rating">Highest Rated</MenuItem>
          </Select>
        </FormControl>
        
        <FormControl 
          size={isMobile ? "small" : "medium"} 
          sx={{ 
            minWidth: { xs: 100, sm: 120 },
            width: { xs: '48%', sm: 'auto' }
          }}
        >
          <InputLabel sx={{ 
            color: darkMode ? 'grey.400' : 'grey.600',
            fontSize: { xs: '0.8rem', sm: '0.9rem' }
          }}>
            Brand
          </InputLabel>
          <Select 
            value={brandFilter} 
            onChange={handleBrandChange} 
            label="Brand"
            sx={{ 
              bgcolor: darkMode ? '#2d3748' : '#f8f9fa',
              color: darkMode ? 'white' : 'black',
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: darkMode ? '#4a5568' : '#ced4da',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#ff6b35',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#ff6b35',
              },
            }}
          >
            <MenuItem value="">All Brands</MenuItem>
            <MenuItem value="Samsung">Samsung</MenuItem>
            <MenuItem value="Apple">Apple</MenuItem>
            <MenuItem value="OnePlus">OnePlus</MenuItem>
            <MenuItem value="Noise">Noise</MenuItem>
            <MenuItem value="Sony">Sony</MenuItem>
            <MenuItem value="Anker">Anker</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
    
    {loading ? (
      <Typography 
        textAlign="center" 
        variant={isMobile ? "body1" : "h6"} 
        sx={{ 
          color: darkMode ? 'grey.400' : 'grey.600',
          py: 4
        }}
      >
        Loading featured products...
      </Typography>
    ) : featuredProducts.length === 0 ? (
      <Typography 
        textAlign="center" 
        variant={isMobile ? "body1" : "h6"} 
        sx={{ 
          color: darkMode ? 'grey.400' : 'grey.600',
          py: 4
        }}
      >
        No featured products found matching your criteria.
      </Typography>
    ) : (
      <Grid container spacing={{ xs: 1, sm: 2, md: 3 }} justifyContent="center">
        {featuredProducts.map((product, index) => (
          <Grid item xs={6} sm={6} md={4} lg={3} key={product._id}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          </Grid>
        ))}
      </Grid>
    )}
  </Box>
</motion.div>


            {/* Trending Products Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Box sx={{ 
                mb: { xs: 3, sm: 4, md: 6 }, 
                p: { xs: 2, sm: 3, md: 4 }, 
                background: darkMode 
                  ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
                  : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: { xs: 2, md: 3 }, 
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
              }}>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  mb: { xs: 2, sm: 3, md: 4 },
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 2, sm: 0 }
                }}>
                  <Typography 
                    variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
                    sx={{ 
                      fontWeight: 'bold', 
                      background: 'linear-gradient(45deg, #ff4081, #f50057)', 
                      backgroundClip: 'text', 
                      WebkitBackgroundClip: 'text', 
                      color: 'transparent',
                      textAlign: { xs: 'center', sm: 'left' }
                    }}
                  >
                    <LocalOffer sx={{ 
                      fontSize: { xs: 24, sm: 30, md: 40 }, 
                      mr: { xs: 1, sm: 2 }, 
                      verticalAlign: 'middle' 
                    }} />
                    Trending Now ({trendingProducts.length})
                  </Typography>
                  <Button 
                    variant="outlined" 
                    color="primary" 
                    size={isMobile ? "medium" : "large"}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                  >
                    View All
                  </Button>
                </Box>
                {loading ? (
                  <Typography 
                    textAlign="center" 
                    variant={isMobile ? "body1" : "h6"} 
                    sx={{ 
                      color: darkMode ? 'grey.400' : 'grey.600',
                      py: 4
                    }}
                  >
                    Loading trending products...
                  </Typography>
                ) : trendingProducts.length === 0 ? (
                  <Typography 
                    textAlign="center" 
                    variant={isMobile ? "body1" : "h6"} 
                    sx={{ 
                      color: darkMode ? 'grey.400' : 'grey.600',
                      py: 4
                    }}
                  >
                    No trending products available.
                  </Typography>
                ) : (
                  <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                    {trendingProducts.map((product, index) => (
                      <Grid item xs={6} sm={6} md={3} key={product._id}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <ProductCard product={product} showStars={true} />
                        </motion.div>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Box>
            </motion.div>

            {/* Categories Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Box sx={{ 
                mb: { xs: 3, sm: 4, md: 6 }, 
                p: { xs: 2, sm: 3, md: 4 }, 
                background: darkMode 
                  ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
                  : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: { xs: 2, md: 3 }, 
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: darkMode ? '1px solid #333' : '1px solid #e0e0e0'
              }}>
                <Typography 
                  variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
                  sx={{ 
                    fontWeight: 'bold', 
                    textAlign: 'center', 
                    mb: { xs: 2, sm: 3, md: 4 }, 
                    background: 'linear-gradient(45deg, #2196f3, #21CBF3)', 
                    backgroundClip: 'text', 
                    WebkitBackgroundClip: 'text', 
                    color: 'transparent'
                  }}
                >
                  <WorkspacePremium sx={{ 
                    fontSize: { xs: 24, sm: 30, md: 40 }, 
                    mr: { xs: 1, sm: 2 }, 
                    verticalAlign: 'middle' 
                  }} />
                  Browse Categories
                </Typography>
                <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                  {categories.map((category, index) => (
                    <Grid item xs={6} sm={6} md={3} key={category.name}>
                      <motion.div
                        whileHover={{ 
                          scale: 1.1, 
                          y: -10,
                          rotateZ: [0, -3, 3, 0]
                        }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 30, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ 
                          delay: index * 0.15,
                          type: "spring",
                          stiffness: 100,
                          damping: 10
                        }}
                      >
                        <Card 
                          sx={{
                            textAlign: 'center',
                            p: { xs: 1.5, sm: 2, md: 3 },
                            borderRadius: { xs: 2, md: 3 },
                            cursor: 'pointer',
                            background: `linear-gradient(135deg, ${category.color}15, ${category.color}30)`,
                            border: `2px solid ${category.color}30`,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              background: `linear-gradient(135deg, ${category.color}25, ${category.color}40)`,
                              border: `2px solid ${category.color}`,
                              boxShadow: `0 12px 35px ${category.color}40`,
                            },
                          }}
                          onClick={() => handleCategoryClick(category)}
                        >
                          <CardContent sx={{ p: { xs: '8px !important', sm: 2 } }}>
                            <motion.div
                              whileHover={{ 
                                scale: 1.3,
                                rotate: 360,
                                transition: { duration: 0.5 }
                              }}
                            >
                              <Box 
                                sx={{ 
                                  display: 'flex', 
                                  justifyContent: 'center', 
                                  mb: { xs: 1, sm: 2 },
                                  color: category.color,
                                }}
                              >
                                {category.icon}
                              </Box>
                            </motion.div>
                            <Typography 
                              variant={isMobile ? "subtitle1" : "h6"} 
                              gutterBottom 
                              sx={{ 
                                fontWeight: 'bold', 
                                color: darkMode ? 'white' : 'black',
                                fontSize: { xs: '0.9rem', sm: '1rem' }
                              }}
                            >
                              {category.name}
                            </Typography>
                            <Typography 
                              variant="body2" 
                              color={darkMode ? "grey.400" : "grey.600"} 
                              sx={{ 
                                mb: { xs: 1, sm: 2 },
                                fontSize: { xs: '0.7rem', sm: '0.8rem' }
                              }}
                            >
                              {category.description}
                            </Typography>
                            <Chip 
                              label={category.count} 
                              size="small" 
                              sx={{ 
                                bgcolor: category.color, 
                                color: 'white', 
                                fontWeight: 'bold',
                                fontSize: { xs: '0.6rem', sm: '0.7rem' }
                              }}
                            />
                          </CardContent>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </motion.div>

            {/* Contact Information */}
            <Paper elevation={3} sx={{ 
              p: { xs: 2, sm: 3, md: 4 }, 
              mb: { xs: 3, sm: 4, md: 6 }, 
              background: darkMode 
                ? 'linear-gradient(135deg, #252540 0%, #1e1e38 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)', 
              border: darkMode ? '1px solid #333' : '1px solid #e0e0e0' 
            }}>
              <Typography 
                variant={isMobile ? "h5" : "h4"} 
                gutterBottom 
                sx={{ 
                  textAlign: 'center', 
                  color: darkMode ? 'white' : 'black', 
                  mb: { xs: 2, sm: 3 } 
                }}
              >
                Contact Information
              </Typography>
              <Divider sx={{ mb: { xs: 2, sm: 3 }, bgcolor: darkMode ? '#444' : '#e0e0e0' }} />
              <Grid container spacing={{ xs: 2, sm: 3 }}>
                <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                  <Phone sx={{ fontSize: { xs: 30, sm: 40 }, color: '#ff6b35', mb: 1 }} />
                  <Typography variant={isMobile ? "subtitle1" : "h6"} color={darkMode ? 'white' : 'black'}>Phone</Typography>
                  <Typography variant="body2" color={darkMode ? 'grey.400' : 'grey.600'}>+91 9876543210</Typography>
                </Grid>
                <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                  <Email sx={{ fontSize: { xs: 30, sm: 40 }, color: '#ff6b35', mb: 1 }} />
                  <Typography variant={isMobile ? "subtitle1" : "h6"} color={darkMode ? 'white' : 'black'}>Email</Typography>
                  <Typography variant="body2" color={darkMode ? 'grey.400' : 'grey.600'}>info@chaudharymobile.com</Typography>
                </Grid>
                <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                  <LocationOn sx={{ fontSize: { xs: 30, sm: 40 }, color: '#ff6b35', mb: 1 }} />
                  <Typography variant={isMobile ? "subtitle1" : "h6"} color={darkMode ? 'white' : 'black'}>Address</Typography>
                  <Typography variant="body2" color={darkMode ? 'grey.400' : 'grey.600'}>123 Mobile Street, City</Typography>
                </Grid>
              </Grid>
            </Paper>

            {/* Repair Services Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Box sx={{ 
                mb: { xs: 3, sm: 4, md: 6 }, 
                p: { xs: 2, sm: 3, md: 4 }, 
                background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                borderRadius: { xs: 2, md: 3 }, 
                boxShadow: '0 8px 32px rgba(255,107,53,0.3)',
              }}>
                <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} alignItems="center">
                  <Grid item xs={12} md={8}>
                    <Typography 
                      variant={isMobile ? "h4" : isTablet ? "h3" : "h2"} 
                      sx={{ 
                        fontWeight: 'bold', 
                        mb: { xs: 1, sm: 2 },
                        color: 'white',
                        textAlign: { xs: 'center', md: 'left' }
                      }}
                    >
                      Professional Repair Services
                    </Typography>
                    <Typography 
                      variant={isMobile ? "h6" : "h5"} 
                      sx={{ 
                        mb: { xs: 2, sm: 3 }, 
                        color: 'white', 
                        opacity: 0.9,
                        textAlign: { xs: 'center', md: 'left' }
                      }}
                    >
                      Get your devices repaired by certified technicians with genuine parts
                    </Typography>
                    <List sx={{ color: 'white' }}>
                      {['Screen Replacement', 'Battery Replacement', 'Water Damage Repair', 'Software Issues'].map((service, index) => (
                        <ListItem key={index} sx={{ py: { xs: 0.5, sm: 1 } }}>
                          <ListItemIcon sx={{ minWidth: { xs: 30, sm: 40 } }}>
                            <CheckCircle sx={{ color: 'white', fontSize: { xs: 20, sm: 24 } }} />
                          </ListItemIcon>
                          <ListItemText 
                            primary={service} 
                            primaryTypographyProps={{ 
                              fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } 
                            }}
                            secondary={index === 0 ? "Original screens with warranty" : 
                                     index === 1 ? "Genuine batteries with 6 months warranty" :
                                     index === 2 ? "Expert cleaning and component replacement" :
                                     "OS installation, virus removal, and optimization"}
                            secondaryTypographyProps={{ 
                              color: 'rgba(255,255,255,0.8)',
                              fontSize: { xs: '0.7rem', sm: '0.8rem' }
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Card sx={{ 
                      textAlign: 'center', 
                      p: { xs: 2, sm: 3, md: 4 }, 
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <CardContent>
                        <Build sx={{ fontSize: { xs: 40, sm: 50, md: 60 }, color: 'white', mb: { xs: 1, sm: 2 } }} />
                        <Typography 
                          variant={isMobile ? "h6" : "h5"} 
                          sx={{ 
                            fontWeight: 'bold', 
                            color: 'white', 
                            mb: { xs: 1, sm: 2 },
                            fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' }
                          }}
                        >
                          Book Repair Now
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: 'white', 
                            mb: { xs: 2, sm: 3 }, 
                            opacity: 0.9,
                            fontSize: { xs: '0.8rem', sm: '0.9rem' }
                          }}
                        >
                          Fast, reliable, and affordable repair services
                        </Typography>
                        <Button 
                          variant="contained" 
                          size={isMobile ? "medium" : "large"}
                          fullWidth
                          sx={{
                            bgcolor: 'white',
                            color: '#ff6b35',
                            fontWeight: 'bold',
                            fontSize: { xs: '0.8rem', sm: '0.9rem' },
                            '&:hover': {
                              bgcolor: '#f5f5f5',
                            }
                          }}
                        >
                          Schedule Repair
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>

            {/* Product Detail Dialog */}
            <Dialog 
              open={!!selectedProduct} 
              onClose={() => setSelectedProduct(null)}
              maxWidth="lg"
              fullWidth
              fullScreen={isMobile}
              PaperProps={{
                sx: {
                  borderRadius: isMobile ? 0 : 3,
                  background: darkMode 
                    ? 'linear-gradient(145deg, #1a1a2e, #16213e)'
                    : 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                  color: darkMode ? 'white' : 'black'
                }
              }}
            >
              {selectedProduct && (
                <>
                  <DialogTitle sx={{ p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography 
                        variant={isMobile ? "h5" : "h4"} 
                        sx={{ 
                          fontWeight: 'bold', 
                          background: 'linear-gradient(45deg, #ff6b35, #f7931e)', 
                          backgroundClip: 'text', 
                          WebkitBackgroundClip: 'text', 
                          color: 'transparent' 
                        }}
                      >
                        {selectedProduct.name}
                      </Typography>
                      <IconButton 
                        onClick={() => setSelectedProduct(null)} 
                        size={isMobile ? "small" : "large"} 
                        sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
                      >
                        <Close />
                      </IconButton>
                    </Box>
                  </DialogTitle>
                  <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                      <Grid item xs={12} md={6}>
                        <motion.div
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <img 
                            src={selectedProduct.images[0]} 
                            alt={selectedProduct.name}
                            style={{
                              width: '100%',
                              borderRadius: '16px',
                              boxShadow: '0 12px 40px rgba(0,0,0,0.3)'
                            }}
                          />
                          <Box sx={{ 
                            display: 'flex', 
                            gap: 1, 
                            mt: 2, 
                            justifyContent: 'center',
                            overflowX: 'auto'
                          }}>
                            {selectedProduct.images.slice(0, 4).map((image, index) => (
                              <motion.img 
                                key={index}
                                src={image} 
                                alt={`${selectedProduct.name} ${index + 1}`}
                                whileHover={{ scale: 1.1 }}
                                style={{
                                  width: isMobile ? '60px' : '80px',
                                  height: isMobile ? '60px' : '80px',
                                  objectFit: 'cover',
                                  borderRadius: '12px',
                                  cursor: 'pointer',
                                  border: darkMode ? '2px solid #333' : '2px solid #e0e0e0'
                                }}
                              />
                            ))}
                          </Box>
                        </motion.div>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <motion.div
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                        >
                          <Box sx={{ mb: { xs: 2, sm: 3 } }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: { xs: 1, sm: 2 } }}>
                              <Rating 
                                value={selectedProduct.rating} 
                                readOnly 
                                size={isMobile ? "small" : "large"} 
                              />
                              <Typography 
                                variant={isMobile ? "subtitle1" : "h6"} 
                                sx={{ 
                                  ml: 1, 
                                  fontWeight: 'bold', 
                                  color: darkMode ? 'white' : 'black' 
                                }}
                              >
                                {selectedProduct.rating}/5
                              </Typography>
                              <Typography 
                                variant="body2" 
                                color={darkMode ? "grey.400" : "grey.600"} 
                                sx={{ ml: 1 }}
                              >
                                ({selectedProduct.reviews.length} reviews)
                              </Typography>
                            </Box>
                            
                            <Box sx={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: { xs: 1, sm: 2 }, 
                              mb: { xs: 1, sm: 2 }, 
                              flexWrap: 'wrap' 
                            }}>
                              <Typography 
                                variant={isMobile ? "h4" : "h3"} 
                                color="#ff6b35" 
                                sx={{ fontWeight: 'bold' }}
                              >
                                ₹{selectedProduct.price.toLocaleString()}
                              </Typography>
                              <Typography 
                                variant={isMobile ? "h6" : "h5"} 
                                color={darkMode ? "grey.400" : "grey.600"} 
                                sx={{ textDecoration: 'line-through' }}
                              >
                                ₹{selectedProduct.originalPrice.toLocaleString()}
                              </Typography>
                              <Chip 
                                label={`${selectedProduct.discount}% OFF`}
                                color="error"
                                sx={{ 
                                  fontWeight: 'bold', 
                                  fontSize: { xs: '0.8rem', sm: '1rem' }, 
                                  bgcolor: '#ff6b35' 
                                }}
                              />
                            </Box>
                            
                            <Chip 
                              label={`Save ₹${(selectedProduct.originalPrice - selectedProduct.price).toLocaleString()}`}
                              color="success"
                              variant="outlined"
                              sx={{ fontWeight: 'bold', mb: 2 }}
                            />
                          </Box>

                          <Typography 
                            variant="body1" 
                            sx={{ 
                              mb: { xs: 2, sm: 3 }, 
                              lineHeight: 1.6, 
                              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }, 
                              color: darkMode ? 'grey.300' : 'grey.700' 
                            }}
                          >
                            {selectedProduct.detailedDescription}
                          </Typography>

                          {/* Specification Icons */}
                          <SpecificationIcons product={selectedProduct} />

                          <Box sx={{ mb: { xs: 2, sm: 3 } }}>
                            <Typography 
                              variant={isMobile ? "subtitle1" : "h6"} 
                              gutterBottom 
                              sx={{ 
                                fontWeight: 'bold', 
                                display: 'flex', 
                                alignItems: 'center', 
                                color: darkMode ? 'white' : 'black' 
                              }}
                            >
                              <Palette sx={{ mr: 1, fontSize: { xs: 18, sm: 24 } }} />
                              Available Colors:
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {selectedProduct.colors.map((color) => (
                                <Chip 
                                  key={color}
                                  label={color}
                                  variant="outlined"
                                  clickable
                                  size={isMobile ? "small" : "medium"}
                                  sx={{ 
                                    fontWeight: 'bold', 
                                    color: darkMode ? 'white' : 'black', 
                                    borderColor: '#ff6b35' 
                                  }}
                                />
                              ))}
                            </Box>
                          </Box>

                          <Box sx={{ mb: { xs: 2, sm: 3 } }}>
                            <Typography 
                              variant={isMobile ? "subtitle1" : "h6"} 
                              gutterBottom 
                              sx={{ 
                                fontWeight: 'bold', 
                                display: 'flex', 
                                alignItems: 'center', 
                                color: darkMode ? 'white' : 'black' 
                              }}
                            >
                              <Inventory sx={{ mr: 1, fontSize: { xs: 18, sm: 24 } }} />
                              Stock Status:
                            </Typography>
                            <Chip 
                              label={selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock})` : 'Out of Stock'}
                              color={selectedProduct.stock > 0 ? 'success' : 'error'}
                              variant="filled"
                              size={isMobile ? "small" : "medium"}
                            />
                          </Box>

                          <Box sx={{ 
                            display: 'flex', 
                            gap: { xs: 1, sm: 2 }, 
                            flexWrap: 'wrap',
                            flexDirection: { xs: 'column', sm: 'row' }
                          }}>
                            <Button 
                              variant="contained" 
                              size={isMobile ? "medium" : "large"}
                              startIcon={<ShoppingCart />}
                              onClick={() => handleAddToCart(selectedProduct)}
                              sx={{
                                bgcolor: '#ff6b35',
                                px: { xs: 2, sm: 4 },
                                fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1.1rem' },
                                '&:hover': {
                                  bgcolor: '#e55a2b',
                                }
                              }}
                            >
                              Add to Cart
                            </Button>
                            <Button 
                              variant="outlined" 
                              size={isMobile ? "medium" : "large"}
                              startIcon={<Favorite />}
                              sx={{ 
                                fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1.1rem' }, 
                                borderColor: '#ff6b35', 
                                color: '#ff6b35' 
                              }}
                            >
                              Wishlist
                            </Button>
                            <Button 
                              variant="outlined" 
                              size={isMobile ? "medium" : "large"}
                              startIcon={<Share />}
                              sx={{ 
                                fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1.1rem' }, 
                                borderColor: '#ff6b35', 
                                color: '#ff6b35' 
                              }}
                            >
                              Share
                            </Button>
                          </Box>
                        </motion.div>
                      </Grid>
                    </Grid>
                  </DialogContent>
                  <DialogActions sx={{ p: { xs: 2, sm: 3 } }}>
                    <Button 
                      onClick={() => setSelectedProduct(null)} 
                      sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
                      size={isMobile ? "small" : "medium"}
                    >
                      Close
                    </Button>
                    <Button 
                      variant="contained" 
                      onClick={() => handleBuyNow(selectedProduct)}
                      sx={{ bgcolor: '#ff6b35' }}
                      size={isMobile ? "small" : "medium"}
                    >
                      Buy Now
                    </Button>
                  </DialogActions>
                </>
              )}
            </Dialog>

            {/* Category Products Dialog */}
            <Dialog 
              open={categoryDialogOpen} 
              onClose={() => setCategoryDialogOpen(false)}
              maxWidth="xl"
              fullWidth
              fullScreen={isMobile}
              PaperProps={{
                sx: {
                  borderRadius: isMobile ? 0 : 3,
                  background: darkMode 
                    ? 'linear-gradient(145deg, #1a1a2e, #16213e)'
                    : 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                  color: darkMode ? 'white' : 'black'
                }
              }}
            >
              {selectedCategory && (
                <>
                  <AppBar position="static" sx={{ 
                    bgcolor: selectedCategory.color,
                    borderTopLeftRadius: isMobile ? 0 : 12,
                    borderTopRightRadius: isMobile ? 0 : 12
                  }}>
                    <Toolbar sx={{ minHeight: { xs: '56px', sm: '64px' } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                        {React.cloneElement(selectedCategory.icon, { 
                          sx: { fontSize: { xs: '1.5rem', sm: '2rem' } } 
                        })}
                        <Typography 
                          variant={isMobile ? "h6" : "h5"} 
                          component="div" 
                          sx={{ ml: 2, fontWeight: 'bold' }}
                        >
                          {selectedCategory.name} - All Products ({filteredProducts.filter(p => p.category === selectedCategory.name).length})
                        </Typography>
                      </Box>
                      <IconButton 
                        color="inherit"
                        onClick={() => setFilterDialogOpen(true)}
                        size={isMobile ? "small" : "large"}
                      >
                        <FilterList />
                      </IconButton>
                      <IconButton 
                        color="inherit" 
                        onClick={() => setCategoryDialogOpen(false)} 
                        size={isMobile ? "small" : "large"}
                      >
                        <Close />
                      </IconButton>
                    </Toolbar>
                  </AppBar>
                  
                  <DialogContent sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
                    <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                      {filteredProducts
                        .filter(product => product.category === selectedCategory.name)
                        .map((product, index) => (
                          <Grid item xs={6} sm={6} md={4} key={product._id}>
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              <ProductCard product={product} />
                            </motion.div>
                          </Grid>
                        ))}
                    </Grid>
                  </DialogContent>
                  <DialogActions sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
                    <Button 
                      onClick={() => setCategoryDialogOpen(false)}
                      size={isMobile ? "small" : "medium"}
                    >
                      Close
                    </Button>
                  </DialogActions>
                </>
              )}
            </Dialog>

            {/* Filter Dialog */}
            <Dialog 
              open={filterDialogOpen} 
              onClose={() => setFilterDialogOpen(false)}
              maxWidth="sm"
              fullWidth
              fullScreen={isMobile}
              PaperProps={{
                sx: {
                  borderRadius: isMobile ? 0 : 3,
                  background: darkMode 
                    ? 'linear-gradient(145deg, #1a1a2e, #16213e)'
                    : 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                  color: darkMode ? 'white' : 'black'
                }
              }}
            >
              <DialogTitle sx={{ p: { xs: 2, sm: 3 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography 
                    variant={isMobile ? "h6" : "h5"} 
                    sx={{ fontWeight: 'bold' }}
                  >
                    <FilterList sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Filter Products
                  </Typography>
                  <IconButton 
                    onClick={() => setFilterDialogOpen(false)} 
                    sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
                    size={isMobile ? "small" : "medium"}
                  >
                    <Close />
                  </IconButton>
                </Box>
              </DialogTitle>
              <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Box sx={{ mt: { xs: 1, sm: 2 } }}>
                  <Typography 
                    gutterBottom 
                    variant={isMobile ? "subtitle1" : "h6"} 
                    sx={{ color: darkMode ? 'white' : 'black' }}
                  >
                    Price Range
                  </Typography>
                  <Slider
                    value={filters.priceRange}
                    onChange={(_, newValue) => handleFilterChange('priceRange', newValue)}
                    valueLabelDisplay="auto"
                    min={0}
                    max={200000}
                    step={1000}
                    valueLabelFormat={(value) => `₹${value.toLocaleString()}`}
                    sx={{ color: '#ff6b35' }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography 
                      variant="body2" 
                      sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
                    >
                      ₹{filters.priceRange[0].toLocaleString()}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ color: darkMode ? 'grey.400' : 'grey.600' }}
                    >
                      ₹{filters.priceRange[1].toLocaleString()}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mt: { xs: 2, sm: 3 } }}>
                  <Typography 
                    gutterBottom 
                    variant={isMobile ? "subtitle1" : "h6"} 
                    sx={{ color: darkMode ? 'white' : 'black' }}
                  >
                    Minimum Rating
                  </Typography>
                  <Rating
                    value={filters.ratings}
                    onChange={(_, newValue) => handleFilterChange('ratings', newValue)}
                    size={isMobile ? "medium" : "large"}
                    sx={{ color: '#ffd700' }}
                  />
                </Box>

                <Box sx={{ mt: { xs: 2, sm: 3 } }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={filters.inStock}
                        onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                        sx={{ color: '#4caf50' }}
                        size={isMobile ? "small" : "medium"}
                      />
                    }
                    label={
                      <Typography 
                        variant={isMobile ? "subtitle1" : "h6"} 
                        sx={{ color: darkMode ? 'white' : 'black' }}
                      >
                        <Inventory sx={{ fontSize: { xs: 16, sm: 20 }, mr: 1, verticalAlign: 'middle' }} />
                        In Stock Only
                      </Typography>
                    }
                  />
                </Box>
              </DialogContent>
              <DialogActions sx={{ p: { xs: 2, sm: 3 } }}>
                <Button 
                  onClick={resetFilters} 
                  variant="outlined" 
                  size={isMobile ? "medium" : "large"} 
                  sx={{ borderColor: '#ff6b35', color: '#ff6b35' }}
                >
                  Reset
                </Button>
                <Button 
                  onClick={applyFilters} 
                  variant="contained" 
                  size={isMobile ? "medium" : "large"} 
                  sx={{ bgcolor: '#ff6b35' }}
                >
                  Apply Filters
                </Button>
              </DialogActions>
            </Dialog>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Home;