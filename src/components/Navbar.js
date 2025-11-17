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
  alpha,
  styled,
  Menu,
  MenuItem,
  Divider,
  Container,
  Grid,
  Chip,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  Person,
  // KeyboardArrowDown,
  Laptop,
  LocalOffer,
  PhoneIphone,
  Watch,
  Headphones,
  ChargingStation,
  Security,
  Cable,
  Power,
  Memory,
  SelfImprovement,
  Favorite,
  History,
  Logout,
  Login,
  PersonAdd,
  Close,
  LocationOn,
  Map,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '25px',
  backgroundColor: alpha(theme.palette.common.white, 0.08),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.12),
  },
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ff6b35',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: '25ch',
      '&:focus': {
        width: '30ch',
      },
    },
    [theme.breakpoints.up('md')]: {
      width: '35ch',
      '&:focus': {
        width: '40ch',
      },
    },
    [theme.breakpoints.up('lg')]: {
      width: '40ch',
      '&:focus': {
        width: '45ch',
      },
    },
  },
}));

const MegaMenu = ({ anchorEl, open, onClose, category }) => {
  const navigate = useNavigate();
  //const location = useLocation();
  const isMobile = useMediaQuery('(max-width:768px)');
  const isTablet = useMediaQuery('(max-width:960px)');
  
/*  const isCurrentCategory = (categoryName) => {
    return location.pathname.includes(categoryName);
  };*/

  if (!category) return null;

  const menuData = {
    mobiles: {
      title: 'Mobiles & Tablets',
      icon: <PhoneIphone sx={{ mr: 1, color: '#ff6b35' }} />,
      sections: [
        {
          title: 'Smartphones',
          items: [
            { name: 'Samsung Phones', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> },
            { name: 'Apple iPhone', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> },
            { name: 'OnePlus', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> },
            { name: 'Xiaomi', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> },
            { name: 'Realme', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> },
            { name: 'Oppo & Vivo', icon: <PhoneIphone sx={{ color: '#ff6b35' }} /> }
          ]
        },
        {
          title: 'Tablets',
          items: [
            { name: 'iPad', icon: <Laptop sx={{ color: '#2196f3' }} /> },
            { name: 'Samsung Tablets', icon: <Laptop sx={{ color: '#2196f3' }} /> },
            { name: 'Android Tablets', icon: <Laptop sx={{ color: '#2196f3' }} /> },
            { name: 'Tablet Accessories', icon: <Laptop sx={{ color: '#2196f3' }} /> }
          ]
        }
      ]
    },
    accessories: {
      title: 'Mobile Accessories',
      icon: <LocalOffer sx={{ mr: 1, color: '#4caf50' }} />,
      sections: [
        {
          title: 'Protection & Cases',
          items: [
            { name: 'Phone Cases', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Tempered Glass', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Back Covers', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Screen Protectors', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Bumper Cases', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Privacy Screen Guards', icon: <Security sx={{ color: '#ff9800' }} /> }
          ]
        },
        {
          title: 'Charging Solutions',
          items: [
            { name: 'Fast Chargers', icon: <ChargingStation sx={{ color: '#9c27b0' }} /> },
            { name: 'Wireless Chargers', icon: <Power sx={{ color: '#9c27b0' }} /> },
            { name: 'Car Chargers', icon: <ChargingStation sx={{ color: '#9c27b0' }} /> },
            { name: 'Power Banks', icon: <Power sx={{ color: '#9c27b0' }} /> },
            { name: 'Charging Cables', icon: <Cable sx={{ color: '#9c27b0' }} /> },
            { name: 'Charging Docks', icon: <ChargingStation sx={{ color: '#9c27b0' }} /> }
          ]
        },
        {
          title: 'Audio & Sound',
          items: [
            { name: 'Wireless Earphones', icon: <Headphones sx={{ color: '#2196f3' }} /> },
            { name: 'Wired Earphones', icon: <Headphones sx={{ color: '#2196f3' }} /> },
            { name: 'Bluetooth Headphones', icon: <Headphones sx={{ color: '#2196f3' }} /> },
            { name: 'Neckbands', icon: <Headphones sx={{ color: '#2196f3' }} /> },
            { name: 'Earphone Cases', icon: <Headphones sx={{ color: '#2196f3' }} /> },
            { name: 'Audio Adapters', icon: <Cable sx={{ color: '#2196f3' }} /> }
          ]
        },
        {
          title: 'Connectivity & Storage',
          items: [
            { name: 'USB Cables', icon: <Cable sx={{ color: '#4caf50' }} /> },
            { name: 'OTG Adapters', icon: <Cable sx={{ color: '#4caf50' }} /> },
            { name: 'Memory Cards', icon: <Memory sx={{ color: '#4caf50' }} /> },
            { name: 'USB Drives', icon: <Memory sx={{ color: '#4caf50' }} /> },
            { name: 'HDMI Adapters', icon: <Cable sx={{ color: '#4caf50' }} /> },
            { name: 'Data Transfer Cables', icon: <Cable sx={{ color: '#4caf50' }} /> }
          ]
        }
      ]
    },
    wearables: {
      title: 'Smart Wearables',
      icon: <Watch sx={{ mr: 1, color: '#ff4081' }} />,
      sections: [
        {
          title: 'Smart Watches',
          items: [
            { name: 'Apple Watch', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Samsung Galaxy Watch', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Noise Smartwatches', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Boat Smartwatches', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Fire-Boltt', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Amazfit', icon: <Watch sx={{ color: '#ff4081' }} /> }
          ]
        },
        {
          title: 'Fitness Trackers',
          items: [
            { name: 'Fitbit', icon: <SelfImprovement sx={{ color: '#4caf50' }} /> },
            { name: 'Mi Band', icon: <SelfImprovement sx={{ color: '#4caf50' }} /> },
            { name: 'Realme Band', icon: <SelfImprovement sx={{ color: '#4caf50' }} /> },
            { name: 'Fitness Accessories', icon: <SelfImprovement sx={{ color: '#4caf50' }} /> }
          ]
        },
        {
          title: 'Wearable Accessories',
          items: [
            { name: 'Watch Straps', icon: <Watch sx={{ color: '#ff4081' }} /> },
            { name: 'Charging Cables', icon: <Cable sx={{ color: '#ff4081' }} /> },
            { name: 'Screen Guards', icon: <Security sx={{ color: '#ff4081' }} /> },
            { name: 'Protective Cases', icon: <Security sx={{ color: '#ff4081' }} /> }
          ]
        }
      ]
    },
    repair: {
      title: 'Repair Services',
      icon: <LocalOffer sx={{ mr: 1, color: '#ff6b35' }} />,
      sections: [
        {
          title: 'Screen Services',
          items: [
            { name: 'Screen Replacement', icon: <Security sx={{ color: '#2196f3' }} /> },
            { name: 'Touch Repair', icon: <Security sx={{ color: '#2196f3' }} /> },
            { name: 'LCD Replacement', icon: <Security sx={{ color: '#2196f3' }} /> },
            { name: 'Display Repair', icon: <Security sx={{ color: '#2196f3' }} /> }
          ]
        },
        {
          title: 'Hardware Repair',
          items: [
            { name: 'Battery Replacement', icon: <Power sx={{ color: '#4caf50' }} /> },
            { name: 'Charging Port Repair', icon: <ChargingStation sx={{ color: '#4caf50' }} /> },
            { name: 'Camera Repair', icon: <PhoneIphone sx={{ color: '#4caf50' }} /> },
            { name: 'Speaker Repair', icon: <Headphones sx={{ color: '#4caf50' }} /> }
          ]
        },
        {
          title: 'Software Services',
          items: [
            { name: 'Software Update', icon: <Laptop sx={{ color: '#9c27b0' }} /> },
            { name: 'Virus Removal', icon: <Security sx={{ color: '#9c27b0' }} /> },
            { name: 'Data Recovery', icon: <Memory sx={{ color: '#9c27b0' }} /> },
            { name: 'OS Installation', icon: <Laptop sx={{ color: '#9c27b0' }} /> }
          ]
        },
        {
          title: 'Other Services',
          items: [
            { name: 'Water Damage Repair', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Motherboard Repair', icon: <Laptop sx={{ color: '#ff9800' }} /> },
            { name: 'Back Glass Replacement', icon: <Security sx={{ color: '#ff9800' }} /> },
            { name: 'Button Repair', icon: <PhoneIphone sx={{ color: '#ff9800' }} /> }
          ]
        }
      ]
    }
  };

  const data = menuData[category] || menuData.mobiles;

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      sx={{ 
        mt: 1,
        '& .MuiPaper-root': {
          width: isMobile ? '95vw' : isTablet ? 800 : 900,
          maxHeight: isMobile ? '80vh' : 500,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          border: '1px solid #333',
          color: 'white',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }
      }}
    >
      <Box sx={{ p: { xs: 2, sm: 3 }, position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'grey.400',
            '&:hover': {
              color: '#ff6b35',
            }
          }}
        >
          <Close />
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          {data.icon}
          <Typography variant="h6" sx={{ 
            fontWeight: 'bold', 
            background: 'linear-gradient(45deg, #ff6b35, #f7931e)', 
            backgroundClip: 'text', 
            WebkitBackgroundClip: 'text', 
            color: 'transparent',
            fontSize: { xs: '1.1rem', sm: '1.25rem' }
          }}>
            {data.title}
          </Typography>
        </Box>
        <Grid container spacing={isMobile ? 2 : 4}>
          {data.sections.map((section, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Typography variant="subtitle1" sx={{ 
                fontWeight: 'bold', 
                mb: 2, 
                color: '#ff6b35', 
                borderBottom: '2px solid #ff6b35', 
                pb: 1,
                fontSize: { xs: '0.9rem', sm: '1rem' }
              }}>
                {section.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Button
                      startIcon={item.icon}
                      onClick={() => {
                        navigate(`/products?category=${category}&subcategory=${item.name.toLowerCase().replace(/\s+/g, '-')}`);
                        onClose();
                      }}
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        color: 'grey.300',
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        p: 1,
                        borderRadius: 1,
                        '&:hover': {
                          color: '#ff6b35',
                          backgroundColor: 'rgba(255, 107, 53, 0.1)'
                        }
                      }}
                    >
                      {item.name}
                    </Button>
                  </motion.div>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Menu>
  );
};

const Navbar = () => {
  const [categoryAnchor, setCategoryAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const [megaMenuAnchor, setMegaMenuAnchor] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [mapDialogOpen, setMapDialogOpen] = useState(false);
  const { getCartItemsCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const isMobile = useMediaQuery('(max-width:768px)');
  const isTablet = useMediaQuery('(max-width:960px)');
  const cartItemsCount = getCartItemsCount();

  const mobileSearchPlaceholder = isMobile ? "Search..." : "Search mobiles, accessories, repair...";

  const categories = [
    { name: 'mobiles', label: 'Mobiles', icon: <PhoneIphone sx={{ fontSize: { xs: 16, sm: 18 }, mr: 1, color: '#ff6b35' }} /> },
    { name: 'accessories', label: 'Accessories', icon: <LocalOffer sx={{ fontSize: { xs: 16, sm: 18 }, mr: 1, color: '#4caf50' }} /> },
    { name: 'wearables', label: 'Wearables', icon: <Watch sx={{ fontSize: { xs: 16, sm: 18 }, mr: 1, color: '#ff4081' }} /> },
    { name: 'repair', label: 'Repair', icon: <LocalOffer sx={{ fontSize: { xs: 16, sm: 18 }, mr: 1, color: '#2196f3' }} /> },
  ];

  const handleCategoryOpen = (event) => {
    setCategoryAnchor(event.currentTarget);
  };

  const handleCategoryClose = () => {
    setCategoryAnchor(null);
  };

  const handleProfileOpen = (event) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  const handleMegaMenuOpen = (event, category) => {
    setMegaMenuAnchor(event.currentTarget);
    setActiveCategory(category);
  };

  const handleMegaMenuClose = () => {
    setMegaMenuAnchor(null);
    setActiveCategory(null);
  };

  const handleMapOpen = () => {
    setMapDialogOpen(true);
  };

  const handleMapClose = () => {
    setMapDialogOpen(false);
  };

  const showBackButton = location.pathname !== '/';

  const getActiveCategory = () => {
    const path = location.pathname;
    if (path.includes('mobiles')) return 'mobiles';
    if (path.includes('accessories')) return 'accessories';
    if (path.includes('wearables')) return 'wearables';
    if (path.includes('repair')) return 'repair';
    return null;
  };
  

  const activeNavCategory = getActiveCategory();

  const MobileIcon = () => (
    <Box
      sx={{
        width: { xs: 24, sm: 28, md: 32 },
        height: { xs: 24, sm: 28, md: 32 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mr: 1,
      }}
    >
      <svg 
        width={isMobile ? "20" : isTablet ? "24" : "26"} 
        height={isMobile ? "20" : isTablet ? "24" : "26"} 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect 
          x="6" 
          y="3" 
          width="12" 
          height="18" 
          rx="2" 
          fill="#1a1a1a" 
          stroke="#333" 
          strokeWidth="1.5"
        />
        <rect 
          x="7.5" 
          y="5" 
          width="9" 
          height="12" 
          rx="1" 
          fill="#2d3748" 
        />
        <circle 
          cx="12" 
          cy="4.5" 
          r="0.75" 
          fill="#4a5568" 
        />
        <rect 
          x="10.5" 
          y="18" 
          width="3" 
          height="0.75" 
          rx="0.375" 
          fill="#4a5568" 
        />
        <circle cx="9" cy="7" r="0.5" fill="#4299e1" />
        <circle cx="11" cy="7" r="0.5" fill="#48bb78" />
        <circle cx="13" cy="7" r="0.5" fill="#ed8936" />
        <circle cx="15" cy="7" r="0.5" fill="#9f7aea" />
      </svg>
    </Box>
  );

  return (
    <>
      {/* Main Navigation Bar - Scrollable on Mobile */}
      <AppBar position="static" sx={{ 
        bgcolor: 'transparent', 
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        borderBottom: '1px solid #333',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        overflow: 'hidden',
      }}>
        <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2 } }}>
          <Toolbar sx={{ 
            minHeight: { xs: '60px', sm: '64px', md: '70px' },
            py: 1, 
            gap: { xs: 1, sm: 2, md: 3 },
            flexWrap: 'nowrap',
            overflowX: 'auto',
            overflowY: 'hidden',
            '&::-webkit-scrollbar': {
              height: '4px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '2px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#ff6b35',
              borderRadius: '2px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: '#e55a2b',
            },
            // Hide scrollbar for Firefox
            scrollbarWidth: 'thin',
            scrollbarColor: '#ff6b35 rgba(255,255,255,0.1)',
          }}>

            {/* Back Button */}
            {showBackButton && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ flexShrink: 0 }}
              >
                <IconButton
                  color="inherit"
                  onClick={() => navigate(-1)}
                  sx={{
                    color: 'grey.400',
                    '&:hover': {
                      color: '#ff6b35',
                    },
                  }}
                >
                  <Close fontSize={isMobile ? "small" : "medium"} />
                </IconButton>
              </motion.div>
            )}

            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ flexShrink: 0 }}
            >
              <Typography
                variant={isMobile ? "h6" : isTablet ? "h5" : "h4"}
                component="div"
                sx={{
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #ff6b35, #f7931e)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  fontSize: { xs: '1.1rem', sm: '1.5rem', md: '2rem' },
                  display: 'flex',
                  alignItems: 'center',
                  whiteSpace: 'nowrap',
                }}
                onClick={() => navigate('/')}
              >
                <MobileIcon />
                {isMobile ? 'CMC' : isTablet ? 'Chaudhary Mobile' : 'Chaudhary Mobile Centre'}
              </Typography>
            </motion.div>

            {/* Search Bar - Scrollable on Mobile */}
            <Box sx={{ 
              display: 'flex', 
              flexGrow: 1, 
              minWidth: { xs: '120px', sm: '200px' },
              maxWidth: { xs: '150px', sm: '300px', md: '400px', lg: '500px' },
              mx: { xs: 1, sm: 2 },
              flexShrink: 0
            }}>
              <SearchContainer sx={{ flexGrow: 1 }}>
                <SearchIconWrapper>
                  <Search fontSize={isMobile ? "small" : "medium"} />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder={mobileSearchPlaceholder}
                  inputProps={{ 'aria-label': 'search' }}
                />
              </SearchContainer>
              {!isMobile && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: '25px',
                      bgcolor: '#ff6b35',
                      color: 'white',
                      fontWeight: 'bold',
                      '&:hover': { 
                        bgcolor: '#e55a2b',
                      },
                      px: { sm: 2, md: 3 },
                      ml: 1,
                      flexShrink: 0,
                      fontSize: { sm: '0.8rem', md: '0.9rem' },
                      minWidth: 'auto',
                    }}
                  >
                    Search
                  </Button>
                </motion.div>
              )}
            </Box>

            {/* Categories Dropdown for Mobile */}
            {isMobile && (
              <motion.div whileHover={{ scale: 1.05 }} style={{ flexShrink: 0 }}>
                <Button
                  color="inherit"
                  onClick={handleCategoryOpen}
                  sx={{
                    textTransform: 'none',
                    color: 'grey.300',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    minWidth: 'auto',
                    px: 1,
                    borderRadius: 2,
                    border: '1px solid #333',
                    '&:hover': {
                      color: '#ff6b35',
                      backgroundColor: 'rgba(255,107,53,0.1)',
                      borderColor: '#ff6b35'
                    },
                  }}
                >
                  Categories
                </Button>
              </motion.div>
            )}

            {/* Right Side Actions */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: { xs: 0.5, sm: 1, md: 2 },
              flexShrink: 0
            }}>

              {/* Profile Menu */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <IconButton
                  color="inherit"
                  onClick={handleProfileOpen}
                  sx={{
                    color: 'grey.300',
                    '&:hover': {
                      color: '#ff6b35',
                    }
                  }}
                >
                  <Person fontSize={isMobile ? "small" : "medium"} />
                </IconButton>
              </motion.div>

              <Menu
                anchorEl={profileAnchor}
                open={Boolean(profileAnchor)}
                onClose={handleProfileClose}
                sx={{
                  '& .MuiPaper-root': {
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
                    border: '1px solid #333',
                    color: 'white',
                    width: { xs: 180, sm: 200, md: 240 },
                  }
                }}
              >
                {user ? (
                  [
                    <MenuItem key="profile" onClick={() => { navigate('/profile'); handleProfileClose(); }}>
                      <Person sx={{ mr: 1, color: '#ff6b35' }} /> My Profile
                    </MenuItem>,
                    <MenuItem key="orders" onClick={() => { navigate('/orders'); handleProfileClose(); }}>
                      <History sx={{ mr: 1, color: '#2196f3' }} /> Orders
                    </MenuItem>,
                    <MenuItem key="wishlist" onClick={() => { navigate('/wishlist'); handleProfileClose(); }}>
                      <Favorite sx={{ mr: 1, color: '#ff4081' }} /> Wishlist
                    </MenuItem>,
                    <Divider key="divider" sx={{ bgcolor: '#333' }} />,
                    <MenuItem key="logout" onClick={() => { logout(); handleProfileClose(); }}>
                      <Logout sx={{ mr: 1, color: '#ff6b6b' }} /> Logout
                    </MenuItem>,
                  ]
                ) : (
                  [
                    <MenuItem key="login" onClick={() => { navigate('/login'); handleProfileClose(); }}>
                      <Login sx={{ mr: 1, color: '#4caf50' }} /> Login
                    </MenuItem>,
                    <MenuItem key="register" onClick={() => { navigate('/register'); handleProfileClose(); }}>
                      <PersonAdd sx={{ mr: 1, color: '#2196f3' }} /> Sign Up
                    </MenuItem>,
                  ]
                )}
              </Menu>

              {/* Cart */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <IconButton 
                  color="inherit" 
                  onClick={() => navigate('/cart')}
                  sx={{
                    color: 'grey.300',
                    '&:hover': {
                      color: '#ff6b35',
                    }
                  }}
                >
                  <Badge 
                    badgeContent={cartItemsCount} 
                    color="error"
                    sx={{
                      '& .MuiBadge-badge': {
                        bgcolor: '#ff6b35',
                        fontWeight: 'bold',
                        fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
                        minWidth: { xs: 16, sm: 18 },
                        height: { xs: 16, sm: 18 },
                      }
                    }}
                  >
                    <ShoppingCart fontSize={isMobile ? "small" : isTablet ? "medium" : "medium"} />
                  </Badge>
                </IconButton>
              </motion.div>

              {/* Map Location */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <IconButton 
                  color="inherit" 
                  onClick={handleMapOpen}
                  sx={{
                    color: 'grey.300',
                    '&:hover': {
                      color: '#4caf50',
                    }
                  }}
                >
                  <Map fontSize={isMobile ? "small" : isTablet ? "medium" : "medium"} />
                </IconButton>
              </motion.div>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Second Navigation Bar - Categories - Scrollable */}
      <Box sx={{ 
        bgcolor: 'transparent',
        background: 'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(26,26,26,0.95) 100%)',
        borderBottom: '1px solid #333',
        backdropFilter: 'blur(10px)',
      }}>
        <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2 } }}>
          <Box sx={{ 
            py: 1,
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.5, sm: 1 },
            overflowX: 'auto',
            overflowY: 'hidden',
            '&::-webkit-scrollbar': {
              height: '4px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '2px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#ff6b35',
              borderRadius: '2px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: '#e55a2b',
            },
            // Hide scrollbar for Firefox
            scrollbarWidth: 'thin',
            scrollbarColor: '#ff6b35 rgba(255,255,255,0.1)',
          }}>
            
            {/* All Categories Button */}
            <motion.div whileHover={{ scale: 1.05 }} style={{ flexShrink: 0 }}>
              <Button
                onClick={handleCategoryOpen}
                sx={{
                  textTransform: 'none',
                  color: 'grey.300',
                  fontWeight: 'bold',
                  fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' },
                  minWidth: 'auto',
                  px: { xs: 1, sm: 2 },
                  borderRadius: 2,
                  border: '1px solid #333',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    color: '#ff6b35',
                    backgroundColor: 'rgba(255,107,53,0.1)',
                    borderColor: '#ff6b35'
                  }
                }}
              >
                All Categories
              </Button>
            </motion.div>

            {/* Category Links with Mega Menu */}
            {categories.map((category) => (
              <motion.div
                key={category.name}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ flexShrink: 0 }}
              >
                <Button
                  startIcon={category.icon}
                  onMouseEnter={(e) => handleMegaMenuOpen(e, category.name)}
                  sx={{
                    textTransform: 'none',
                    color: activeNavCategory === category.name ? '#ff6b35' : 'grey.300',
                    fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' },
                    minWidth: 'auto',
                    px: { xs: 1, sm: 2 },
                    borderRadius: 2,
                    border: activeNavCategory === category.name ? '1px solid #ff6b35' : '1px solid transparent',
                    backgroundColor: activeNavCategory === category.name ? 'rgba(255,107,53,0.1)' : 'transparent',
                    '&:hover': {
                      color: '#ff6b35',
                      backgroundColor: 'rgba(255,107,53,0.1)',
                      borderColor: '#ff6b35'
                    },
                    whiteSpace: 'nowrap',
                  }}
                >
                  {category.label}
                </Button>
              </motion.div>
            ))}

            {/* Special Offers Chip */}
            <Chip
              icon={<LocalOffer sx={{ color: '#ffd700', fontSize: { xs: 14, sm: 16 } }} />}
              label="Special Offers"
              sx={{
                bgcolor: 'rgba(255,215,0,0.1)',
                color: '#ffd700',
                border: '1px solid #ffd700',
                fontWeight: 'bold',
                ml: 'auto',
                fontSize: { xs: '0.7rem', sm: '0.8rem' },
                '&:hover': {
                  bgcolor: 'rgba(255,215,0,0.2)',
                },
                flexShrink: 0,
                whiteSpace: 'nowrap',
              }}
              onClick={() => navigate('/offers')}
            />

            {/* Repair Service Button */}
            <motion.div whileHover={{ scale: 1.05 }} style={{ flexShrink: 0 }}>
              <Button
                startIcon={<LocalOffer sx={{ color: '#4caf50' }} />}
                sx={{
                  textTransform: 'none',
                  color: '#4caf50',
                  fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' },
                  minWidth: 'auto',
                  px: { xs: 1, sm: 2 },
                  borderRadius: 2,
                  border: '1px solid #4caf50',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: '#4caf50',
                  },
                  whiteSpace: 'nowrap',
                }}
                onClick={() => navigate('/repair')}
              >
                Repair Service
              </Button>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Categories Menu */}
      <Menu
        anchorEl={categoryAnchor}
        open={Boolean(categoryAnchor)}
        onClose={handleCategoryClose}
        sx={{ 
          mt: 1,
          '& .MuiPaper-root': {
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '1px solid #333',
            color: 'white',
            minWidth: 200,
          }
        }}
      >
        {categories.map((category) => (
          <MenuItem
            key={category.name}
            onClick={() => {
              navigate(`/products?category=${category.name}`);
              handleCategoryClose();
            }}
            sx={{ 
              '&:hover': {
                backgroundColor: 'rgba(255,107,53,0.1)',
              }
            }}
          >
            {category.icon}
            <Typography sx={{ ml: 1, color: 'grey.300', fontSize: '0.9rem' }}>
              {category.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>

      {/* Mega Menu for Categories */}
      <MegaMenu
        anchorEl={megaMenuAnchor}
        open={Boolean(megaMenuAnchor)}
        onClose={handleMegaMenuClose}
        category={activeCategory}
      />

      {/* Map Dialog */}
      <Dialog
        open={mapDialogOpen}
        onClose={handleMapClose}
        maxWidth="md"
        fullWidth
        fullScreen={isMobile}
        PaperProps={{
          sx: {
            borderRadius: isMobile ? 0 : 3,
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            border: '1px solid #333',
            color: 'white',
            m: isMobile ? 0 : 2,
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderBottom: '1px solid #333',
          pb: 2,
          px: { xs: 2, sm: 3 }
        }}>
          <Typography variant={isMobile ? "h6" : "h5"} sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn sx={{ color: '#ff6b35' }} />
            Our Store Location
          </Typography>
          <IconButton onClick={handleMapClose} sx={{ color: 'grey.400' }}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ mb: 1, color: '#ff6b35' }}>
              Chaudhary Mobile Centre
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.300', mb: 1, fontSize: { xs: '0.9rem', sm: '1rem' } }}>
              123 Mobile Street, Electronics City
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.300', mb: 1, fontSize: { xs: '0.9rem', sm: '1rem' } }}>
              Delhi, India - 110001
            </Typography>
            <Typography variant="body2" sx={{ color: 'grey.400', fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
              📞 +91 9876543210
            </Typography>
          </Box>
          
          {/* Map Placeholder */}
          <Box
            sx={{
              width: '100%',
              height: { xs: '200px', sm: '250px', md: '300px' },
              background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #333',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                color: 'grey.400',
              }}
            >
              <Map sx={{ fontSize: { xs: 40, sm: 50, md: 60 }, mb: 2, color: '#ff6b35' }} />
              <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ mb: 1 }}>
                3D Store Map
              </Typography>
              <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                Interactive store location map
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ mt: 3, p: 2, bgcolor: 'rgba(255,107,53,0.1)', borderRadius: 2 }}>
            <Typography variant="body2" sx={{ color: '#ff6b35', fontWeight: 'bold', fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
              🕒 Store Hours: 9:00 AM - 9:00 PM (Monday - Sunday)
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 }, borderTop: '1px solid #333' }}>
          <Button 
            onClick={handleMapClose}
            sx={{ 
              color: 'grey.400',
              '&:hover': {
                color: '#ff6b35',
              }
            }}
          >
            Close
          </Button>
          <Button 
            variant="contained"
            startIcon={<LocationOn />}
            sx={{ 
              bgcolor: '#ff6b35',
              '&:hover': {
                bgcolor: '#e55a2b',
              }
            }}
            onClick={() => {
              window.open('https://maps.google.com/?q=Chaudhary+Mobile+Centre+Delhi', '_blank');
            }}
          >
            {isMobile ? 'Maps' : 'Open in Google Maps'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Navbar;