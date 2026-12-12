import React from 'react';
import { Box, Container, Typography, Grid, Link as MuiLink } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#17191C',
        color: '#D6D3D1',
        borderTop: '1px solid #2A2D32',
        py: 5,
        mt: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ color: '#FFFFFF', fontWeight: 800, mb: 1 }}>
              U-GAUR Commerce
            </Typography>
            <Typography variant="body2" sx={{ color: '#A8A29E', lineHeight: 1.6 }}>
              Curated everyday retail across electronics, fashion, accessories, and home essentials with verified GST invoices and nationwide doorstep repair care.
            </Typography>
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Shop
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, fontSize: '0.85rem' }}>
              {['Smartphones & Tech', 'Fashion & Apparel', 'Home & Living', 'Accessories'].map((c) => (
                <MuiLink
                  key={c}
                  component="button"
                  onClick={() => navigate(`/products?category=${encodeURIComponent(c)}`)}
                  sx={{ color: '#A8A29E', textAlign: 'left', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
                >
                  {c}
                </MuiLink>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} sm={4} md={3}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Customer Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, fontSize: '0.85rem' }}>
              <MuiLink component="button" onClick={() => navigate('/offers')} sx={{ color: '#A8A29E', textAlign: 'left', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}>
                Festive Offers &amp; Bank EMI
              </MuiLink>
              <MuiLink component="button" onClick={() => navigate('/repair')} sx={{ color: '#A8A29E', textAlign: 'left', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}>
                Verified Device Care &amp; Repair
              </MuiLink>
              <MuiLink component="button" onClick={() => navigate('/cart')} sx={{ color: '#A8A29E', textAlign: 'left', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}>
                View Cart &amp; Checkout
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Support
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, fontSize: '0.85rem', color: '#A8A29E' }}>
              <Typography variant="body2" sx={{ color: '#FFFFFF', fontWeight: 600 }}>
                24×7 Customer Support
              </Typography>
              <MuiLink
                href="mailto:gaurunnati01@gmail.com"
                sx={{ color: '#A8A29E', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
              >
                gaurunnati01@gmail.com
              </MuiLink>
              <MuiLink
                component="button"
                onClick={() => navigate('/repair')}
                sx={{ color: '#A8A29E', textAlign: 'left', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
              >
                Returns, Refunds &amp; 7-Day Replacement
              </MuiLink>
              <Typography variant="caption" sx={{ color: '#78716C', mt: 0.25 }}>
                UPI · Cards · No-Cost EMI · COD
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: 4,
            pt: 3,
            borderTop: '1px solid #2A2D32',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#78716C' }}>
            © 2026 U-GAUR Commerce · Built by Unnati Gaur
          </Typography>
          <Typography variant="caption" sx={{ color: '#78716C' }}>
            Live Catalog powered by DummyJSON API + Offline Fallback
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
