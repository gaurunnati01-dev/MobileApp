import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Slider,
  Card,
  CardContent,
  Chip,
  Button,
  Divider,
  CircularProgress,
  Pagination,
  Checkbox,
  FormControlLabel,
  Drawer,
  IconButton,
  Paper,
  TextField,
  Alert,
} from '@mui/material';
import {
  FilterList,
  Clear,
  Close,
  Star,
} from '@mui/icons-material';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchCatalogProducts, STORE_CATEGORIES } from '../services/catalogApi';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [source, setSource] = useState('loading');
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchText, setSearchText] = useState(initialSearch);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [assuredOnly, setAssuredOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const productsPerPage = 12;

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchText(searchParams.get('search') || '');
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchCatalogProducts().then(({ products: list, source: src }) => {
      if (!active) return;
      setProducts(list);
      setSource(src);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const availableBrands = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      const b = p.brand || 'U-GAUR Assured';
      counts[b] = (counts[b] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name]) => name);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const res = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (p.rating < minRating) return false;
      if (p.discountPercentage < minDiscount) return false;
      if (assuredOnly && !p.assured) return false;
      if (q) {
        const matches =
          p.name.toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...res].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...res].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...res].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'discount') return [...res].sort((a, b) => b.discountPercentage - a.discountPercentage);
    return res;
  }, [products, selectedCategory, searchText, selectedBrands, priceRange, minRating, minDiscount, assuredOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
  const paginatedProducts = filteredProducts.slice((page - 1) * productsPerPage, page * productsPerPage);

  const toggleBrand = (brand) => {
    setPage(1);
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSearchText('');
    setSelectedBrands([]);
    setPriceRange([0, 200000]);
    setMinRating(0);
    setMinDiscount(0);
    setAssuredOnly(false);
    setSearchParams({});
    setPage(1);
  };

  const FilterPanel = (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Filters</Typography>
        <Button size="small" startIcon={<Clear fontSize="small" />} onClick={resetAllFilters} sx={{ textTransform: 'none', color: '#C85A17', fontWeight: 700 }}>
          Clear All
        </Button>
      </Box>
      <Divider sx={{ mb: 2 }} />

      {/* Category Facet */}
      <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#57534E' }}>
        Department
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1, mb: 2 }}>
        {STORE_CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            size="small"
            onClick={() => {
              setSelectedCategory(cat.id);
              setPage(1);
            }}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontWeight: selectedCategory === cat.id ? 800 : 500,
              color: selectedCategory === cat.id ? '#C85A17' : '#1B1917',
              bgcolor: selectedCategory === cat.id ? '#FFF4ED' : 'transparent',
              py: 0.5,
            }}
          >
            {cat.label}
          </Button>
        ))}
      </Box>
      <Divider sx={{ mb: 2 }} />

      {/* Price Range */}
      <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#57534E' }}>
        Price Range (₹{priceRange[0].toLocaleString('en-IN')} – ₹{priceRange[1].toLocaleString('en-IN')})
      </Typography>
      <Slider
        value={priceRange}
        onChange={(_, val) => {
          setPriceRange(val);
          setPage(1);
        }}
        valueLabelDisplay="auto"
        min={0}
        max={200000}
        step={500}
        sx={{ color: '#C85A17', mt: 1, mb: 2 }}
      />
      <Divider sx={{ mb: 2 }} />

      {/* Customer Rating */}
      <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#57534E', display: 'block', mb: 1 }}>
        Customer Ratings
      </Typography>
      {[4.5, 4.0, 3.5].map((r) => (
        <Box key={r}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={minRating === r}
                onChange={() => {
                  setMinRating(minRating === r ? 0 : r);
                  setPage(1);
                }}
              />
            }
            label={
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4, fontSize: '0.85rem' }}>
                {r} <Star sx={{ fontSize: 14, color: '#1B5E3A' }} /> &amp; above
              </Box>
            }
          />
        </Box>
      ))}
      <Divider sx={{ my: 2 }} />

      {/* U-GAUR Assured & Discount */}
      <FormControlLabel
        control={
          <Checkbox
            size="small"
            checked={assuredOnly}
            onChange={(e) => {
              setAssuredOnly(e.target.checked);
              setPage(1);
            }}
          />
        }
        label={<Typography variant="body2" sx={{ fontWeight: 700, color: '#C85A17' }}>U-GAUR Assured</Typography>}
      />
      <FormControlLabel
        control={
          <Checkbox
            size="small"
            checked={minDiscount >= 15}
            onChange={(e) => {
              setMinDiscount(e.target.checked ? 15 : 0);
              setPage(1);
            }}
          />
        }
        label={<Typography variant="body2">15% Off or More</Typography>}
      />
      <Divider sx={{ my: 2 }} />

      {/* Brands */}
      <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#57534E', display: 'block', mb: 1 }}>
        Brands
      </Typography>
      <Box sx={{ maxHeight: 220, overflowY: 'auto' }}>
        {availableBrands.map((brand) => (
          <Box key={brand}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
              }
              label={<Typography variant="body2">{brand}</Typography>}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ bgcolor: '#FAF7F2', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="xl">
        <Grid container spacing={2.5}>
          {/* Desktop Left Faceted Rail */}
          <Grid item md={3} lg={2.7} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Card elevation={0} sx={{ border: '1px solid #E6DFD3', borderRadius: 2.5, position: 'sticky', top: 112 }}>
              <CardContent sx={{ p: 0 }}>{FilterPanel}</CardContent>
            </Card>
          </Grid>

          {/* Main Catalog Column */}
          <Grid item xs={12} md={9} lg={9.3}>
            {/* Flipkart-Style Top Sort & Count Bar */}
            <Paper
              elevation={0}
              sx={{
                p: 2,
                mb: 2.5,
                bgcolor: '#FFFFFF',
                border: '1px solid #E6DFD3',
                borderRadius: 2.5,
              }}
            >
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#1B1917' }}>
                    {selectedCategory === 'All' ? 'All Storefront Products' : selectedCategory}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#57534E' }}>
                    Showing {paginatedProducts.length} of {filteredProducts.length} results ({source === 'live-api' ? 'DummyJSON Live API' : 'Offline Fallback'})
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <TextField
                    size="small"
                    placeholder="Refine search..."
                    value={searchText}
                    onChange={(e) => {
                      setSearchText(e.target.value);
                      setPage(1);
                    }}
                    sx={{ width: { xs: 160, sm: 220 } }}
                  />
                  <Button
                    variant="outlined"
                    startIcon={<FilterList />}
                    onClick={() => setMobileFilterOpen(true)}
                    sx={{ display: { md: 'none' }, textTransform: 'none', fontWeight: 700 }}
                  >
                    Filters
                  </Button>
                </Box>
              </Box>

              {/* Flipkart Horizontal Sort Tabs */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', borderTop: '1px solid #F0EAE0', pt: 1.25 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#57534E', mr: 0.5 }}>
                  Sort By:
                </Typography>
                {[
                  { id: 'popularity', label: 'Relevance' },
                  { id: 'rating', label: 'Customer Rating' },
                  { id: 'price-asc', label: 'Price -- Low to High' },
                  { id: 'price-desc', label: 'Price -- High to Low' },
                  { id: 'discount', label: 'Biggest Discount' },
                ].map((tab) => (
                  <Chip
                    key={tab.id}
                    label={tab.label}
                    size="small"
                    onClick={() => setSortBy(tab.id)}
                    sx={{
                      bgcolor: sortBy === tab.id ? '#FFF4ED' : 'transparent',
                      color: sortBy === tab.id ? '#C85A17' : '#57534E',
                      fontWeight: sortBy === tab.id ? 800 : 600,
                      border: '1px solid',
                      borderColor: sortBy === tab.id ? '#C85A17' : 'transparent',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Box>
            </Paper>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress sx={{ color: '#C85A17' }} />
              </Box>
            ) : paginatedProducts.length === 0 ? (
              <Alert
                severity="info"
                action={<Button size="small" onClick={resetAllFilters}>Reset Filters</Button>}
              >
                No products matched your current filter combination.
              </Alert>
            ) : (
              <>
                <Grid container spacing={2.25}>
                  {paginatedProducts.map((product) => (
                    <Grid item xs={12} sm={6} lg={4} key={product._id}>
                      <ProductCard product={product} />
                    </Grid>
                  ))}
                </Grid>

                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(_, val) => {
                        setPage(val);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      color="primary"
                    />
                  </Box>
                )}
              </>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer anchor="left" open={mobileFilterOpen} onClose={() => setMobileFilterOpen(false)}>
        <Box sx={{ width: 290 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 2, pt: 1.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Refine Results</Typography>
            <IconButton onClick={() => setMobileFilterOpen(false)}><Close /></IconButton>
          </Box>
          {FilterPanel}
        </Box>
      </Drawer>
    </Box>
  );
}
