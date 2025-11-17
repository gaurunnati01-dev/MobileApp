import React, { useState, useCallback } from 'react';
import { Box, Typography, Button, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const ImageSlider = ({ offers, darkMode }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % offers.length);
  }, [offers.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + offers.length) % offers.length);
  }, [offers.length]);

  // Auto slide
  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <Box 
      sx={{ 
        position: 'relative', 
        height: { xs: '350px', md: '450px' }, 
        mb: 4, 
        overflow: 'hidden', 
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        border: '1px solid #333'
      }}
    >
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -300 }}
          transition={{ duration: 0.8 }}
          style={{ height: '100%' }}
        >
          <Box
            sx={{
              background: offers[currentSlide].bgColor,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: { xs: 3, md: 6 },
              color: 'white',
              position: 'relative',
              overflow: 'hidden'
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
                  radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                  radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)
                `,
                pointerEvents: 'none',
              }}
            />

            {/* Content */}
            <Box sx={{ 
              textAlign: 'center', 
              zIndex: 2, 
              maxWidth: '800px',
              position: 'relative'
            }}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontWeight: 'bold', 
                    mb: 2,
                    textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                    fontSize: { xs: '1.8rem', md: '3rem' },
                    background: 'linear-gradient(45deg, #fff, #e0e0e0)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    lineHeight: 1.2
                  }}
                >
                  {offers[currentSlide].title}
                </Typography>
                
                <Typography 
                  variant="h4" 
                  sx={{ 
                    mb: 2, 
                    opacity: 0.9, 
                    fontWeight: 600,
                    fontSize: { xs: '1.3rem', md: '2rem' },
                    textShadow: '1px 1px 4px rgba(0,0,0,0.5)'
                  }}
                >
                  {offers[currentSlide].subtitle}
                </Typography>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    mb: 3, 
                    opacity: 0.8,
                    fontSize: { xs: '1rem', md: '1.3rem' },
                    fontWeight: 400,
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                    maxWidth: '600px',
                    mx: 'auto'
                  }}
                >
                  {offers[currentSlide].description}
                </Typography>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="contained" 
                    size="large"
                    sx={{ 
                      bgcolor: '#ff6b35',
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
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
              </motion.div>
            </Box>

            {/* Floating Elements */}
            <Box
              sx={{
                position: 'absolute',
                right: { xs: -50, md: 50 },
                bottom: -50,
                opacity: 0.7,
                display: { xs: 'none', lg: 'block' }
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 0.7, scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <Box
                  sx={{
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                    filter: 'blur(10px)'
                  }}
                />
              </motion.div>
            </Box>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <IconButton
        onClick={prevSlide}
        sx={{
          position: 'absolute',
          left: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          '&:hover': { 
            bgcolor: 'rgba(255,255,255,0.3)',
            transform: 'translateY(-50%) scale(1.1)'
          },
          transition: 'all 0.3s ease',
          zIndex: 3
        }}
      >
        <ChevronLeft />
      </IconButton>
      
      <IconButton
        onClick={nextSlide}
        sx={{
          position: 'absolute',
          right: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          '&:hover': { 
            bgcolor: 'rgba(255,255,255,0.3)',
            transform: 'translateY(-50%) scale(1.1)'
          },
          transition: 'all 0.3s ease',
          zIndex: 3
        }}
      >
        <ChevronRight />
      </IconButton>

      {/* Dots Indicator */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: 20, 
        left: '50%', 
        transform: 'translateX(-50%)', 
        display: 'flex', 
        gap: 1,
        zIndex: 3
      }}>
        {offers.map((_, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <Box
              onClick={() => setCurrentSlide(index)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: currentSlide === index ? '#ff6b35' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  bgcolor: currentSlide === index ? '#ff6b35' : 'rgba(255,255,255,0.8)',
                  transform: 'scale(1.2)',
                },
                boxShadow: currentSlide === index ? '0 0 10px rgba(255,107,53,0.5)' : 'none'
              }}
            />
          </motion.div>
        ))}
      </Box>

      {/* Progress Bar */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        height: 3,
        bgcolor: 'rgba(255,255,255,0.2)',
        zIndex: 3
      }}>
        <motion.div
          key={currentSlide}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 5, ease: 'linear' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #ff6b35, #f7931e)',
            borderRadius: '2px'
          }}
        />
      </Box>
    </Box>
  );
};

export default ImageSlider;