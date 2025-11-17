import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Grid,
  IconButton,
  Paper,
  Divider,
  Button,
  Chip as MuiChip,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Phone,
  Email,
  LocationOn,
  LocalShipping,
  SupportAgent,
  Build,
  CreditCard,
  WorkspacePremium,
  Security,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Footer = ({ darkMode = true }) => {
  const footerSections = [
    {
      title: 'Chaudhary Mobile Centre',
      description: 'Your trusted partner for mobile phones and accessories. Quality products with best prices and professional repair services.',
      links: [],
      social: true
    },
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Repair Services', href: '/repair' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
      ]
    },
    {
      title: 'Categories',
      links: [
        { name: 'Smartphones', href: '/products?category=Smartphones' },
        { name: 'Smart Watches', href: '/products?category=Smart Watches' },
        { name: 'Wireless Earbuds', href: '/products?category=Wireless Earbuds' },
        { name: 'Headphones', href: '/products?category=Headphones' },
        { name: 'Power Banks', href: '/products?category=Power Banks' },
      ]
    },
    {
      title: 'Contact Info',
      links: [
        { 
          name: '123 Mobile Street, Electronics City, Delhi, India', 
          icon: <LocationOn sx={{ fontSize: '1rem' }} />,
          href: '#'
        },
        { 
          name: '+91 9876543210', 
          icon: <Phone sx={{ fontSize: '1rem' }} />,
          href: 'tel:+919876543210'
        },
        { 
          name: 'info@chaudharymobile.com', 
          icon: <Email sx={{ fontSize: '1rem' }} />,
          href: 'mailto:info@chaudharymobile.com'
        },
      ]
    }
  ];

  const services = [
    { icon: <LocalShipping />, text: 'Free Shipping Above ₹1999' },
    { icon: <WorkspacePremium />, text: '1 Year Warranty' },
    { icon: <Build />, text: 'Expert Repair Services' },
    { icon: <CreditCard />, text: 'Easy EMI Options' },
    { icon: <SupportAgent />, text: '24/7 Support' },
    { icon: <Security />, text: 'Genuine Products' },
  ];

  const trustBadges = [
    'Secure Payment', 
    'Genuine Products', 
    'Authorized Dealer', 
    'Verified Seller'
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'transparent',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        borderTop: '1px solid',
        borderColor: '#333',
        py: 6,
        mt: 'auto',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(33, 150, 243, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(76, 175, 80, 0.05) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Services Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Paper
            elevation={3}
            sx={{
              mb: 6,
              p: 3,
              background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(33, 150, 243, 0.1) 100%)',
              border: '1px solid rgba(255, 107, 53, 0.2)',
              borderRadius: 3,
              backdropFilter: 'blur(10px)',
            }}
          >
            <Grid container spacing={2} alignItems="center" justifyContent="center">
              {services.map((service, index) => (
                <Grid item xs={6} sm={4} md={2} key={index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        p: 1,
                      }}
                    >
                      <IconButton
                        sx={{
                          color: '#ff6b35',
                          bgcolor: 'rgba(255, 107, 53, 0.1)',
                          mb: 1,
                          '&:hover': {
                            bgcolor: 'rgba(255, 107, 53, 0.2)',
                          },
                        }}
                      >
                        {service.icon}
                      </IconButton>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'grey.300',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          lineHeight: 1.2,
                        }}
                      >
                        {service.text}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </motion.div>

        {/* Main Footer Content */}
        <Grid container spacing={4}>
          {footerSections.map((section, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    fontWeight: 'bold',
                    background: section.social 
                      ? 'linear-gradient(45deg, #ff6b35, #f7931e)'
                      : 'linear-gradient(45deg, #2196f3, #21CBF3)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    fontSize: '1.1rem',
                  }}
                >
                  {section.title}
                </Typography>

                {section.description && (
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'grey.400',
                      mb: 2,
                      lineHeight: 1.6,
                    }}
                  >
                    {section.description}
                  </Typography>
                )}

                {section.social && (
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <IconButton
                      sx={{
                        color: 'grey.400',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        '&:hover': {
                          color: '#1877f2',
                          bgcolor: 'rgba(24, 119, 242, 0.1)',
                        },
                      }}
                    >
                      <Facebook />
                    </IconButton>
                    <IconButton
                      sx={{
                        color: 'grey.400',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        '&:hover': {
                          color: '#1da1f2',
                          bgcolor: 'rgba(29, 161, 242, 0.1)',
                        },
                      }}
                    >
                      <Twitter />
                    </IconButton>
                    <IconButton
                      sx={{
                        color: 'grey.400',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        '&:hover': {
                          color: '#e4405f',
                          bgcolor: 'rgba(228, 64, 95, 0.1)',
                        },
                      }}
                    >
                      <Instagram />
                    </IconButton>
                    <IconButton
                      sx={{
                        color: 'grey.400',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        '&:hover': {
                          color: '#0a66c2',
                          bgcolor: 'rgba(10, 102, 194, 0.1)',
                        },
                      }}
                    >
                      <LinkedIn />
                    </IconButton>
                  </Box>
                )}

                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                  }}
                >
                  {section.links.map((link, linkIndex) => (
                    <motion.div
                      key={linkIndex}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <Link
                        href={link.href}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          color: 'grey.400',
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            color: '#ff6b35',
                          },
                        }}
                      >
                        {link.icon}
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </Box>

                {section.social && (
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      mt: 2,
                      borderColor: '#ff6b35',
                      color: '#ff6b35',
                      '&:hover': {
                        borderColor: '#e55a2b',
                        bgcolor: 'rgba(255, 107, 53, 0.1)',
                      },
                    }}
                  >
                    Book Repair Service
                  </Button>
                )}
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Divider */}
        <Divider
          sx={{
            my: 4,
            bgcolor: '#333',
          }}
        />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'grey.500',
            }}
          >
            © {new Date().getFullYear()} Chaudhary Mobile Centre. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Link
              href="/privacy"
              sx={{
                color: 'grey.500',
                textDecoration: 'none',
                fontSize: '0.8rem',
                '&:hover': {
                  color: '#ff6b35',
                },
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              sx={{
                color: 'grey.500',
                textDecoration: 'none',
                fontSize: '0.8rem',
                '&:hover': {
                  color: '#ff6b35',
                },
              }}
            >
              Terms of Service
            </Link>
            <Link
              href="/return"
              sx={{
                color: 'grey.500',
                textDecoration: 'none',
                fontSize: '0.8rem',
                '&:hover': {
                  color: '#ff6b35',
                },
              }}
            >
              Return Policy
            </Link>
          </Box>
        </Box>

        {/* Trust Badges */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 2,
            mt: 3,
            flexWrap: 'wrap',
          }}
        >
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <MuiChip
                label={badge}
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  color: 'grey.400',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  fontSize: '0.7rem',
                  height: '24px',
                  '& .MuiChip-label': {
                    px: 1,
                    py: 0.5,
                  },
                }}
              />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;