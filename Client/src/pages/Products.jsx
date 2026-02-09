import React, { useState, useEffect } from 'react';
import {
  Box, Container, Grid, Card, CardMedia, CardContent, Typography, Chip,
  Stack, Button, Dialog, DialogContent, AppBar, Toolbar, IconButton,
  Tabs, Tab, Rating, Alert, CircularProgress, useTheme,
  useMediaQuery, Breadcrumbs, Link, Slide
} from '@mui/material';
import PageHeader from '../components/ui/PageHeader';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import IcecreamIcon from '@mui/icons-material/Icecream';
import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import config from "../config"

const YELLOW = '#FFD400';
const BLACK = '#000000';

const Products = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const iconMapping = {
    'LocalCafe': LocalCafeIcon,
    'Restaurant': RestaurantIcon,
    'Icecream': IcecreamIcon,
    'BakeryDining': BakeryDiningIcon,
    'Fastfood': FastfoodIcon,
    'LocalBar': LocalBarIcon
  };

  const API_BASE_URL = config.API_BASE_URL;

  useEffect(() => {
    fetchCategoriesAndProducts();
  }, []);

  const fetchCategoriesAndProducts = async () => {
    try {
      setLoading(true);
      const categoriesResponse = await axios.get(`${API_BASE_URL}/api/categories`);
      const fetchedCategories = [
        { id: 0, name: 'all', display_name: 'All Products' },
        ...categoriesResponse.data
      ];
      setCategories(fetchedCategories);
      const productsResponse = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(productsResponse.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 0
    ? products
    : products.filter(product => product.category_id === selectedCategory);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    setDialogOpen(true);
  };

  const getProductIcon = (iconName) => {
    const IconComponent = iconMapping[iconName] || FastfoodIcon;
    return <IconComponent sx={{ fontSize: '3rem', color: 'white' }} />;
  };

  const handleNextImage = () => {
    if (selectedProduct && selectedProduct.images) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === selectedProduct.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const handlePrevImage = () => {
    if (selectedProduct && selectedProduct.images) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? selectedProduct.images.length - 1 : prevIndex - 1
      );
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress size={60} thickness={4} sx={{ color: YELLOW }} />
        <Typography variant="h6" sx={{ mt: 3, color: 'text.secondary', fontWeight: 500 }}>
          Loading Our Premium Collection...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Alert severity="error" sx={{ mb: 3, width: '100%', maxWidth: 500, borderRadius: 2, boxShadow: 1 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={fetchCategoriesAndProducts} sx={{ mt: 2, borderRadius: 2, px: 4, py: 1.5, fontWeight: 700, backgroundColor: BLACK, color: YELLOW, '&:hover': { backgroundColor: YELLOW, color: BLACK } }}>
          Try Again
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <PageHeader title="Premium Food Solutions" subtitle="Custom Kiosks, Carts & Food Trucks for Culinary Excellence" />

      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 4 }}>
          <Link color="inherit" href="/" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Home</Link>
          <Typography color="text.primary" fontWeight={600}>Products</Typography>
        </Breadcrumbs>

        <Box sx={{ mb: 5, display: 'flex', justifyContent: 'center' }}>
          <Tabs value={selectedCategory} onChange={(e, newValue) => setSelectedCategory(newValue)} variant="scrollable" scrollButtons="auto"
            sx={{
              backgroundColor: 'white', borderRadius: 2, px: 1, py: 0.5, boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              '& .MuiTab-root': { fontWeight: 600, fontSize: '0.9rem', textTransform: 'none', minWidth: 100, px: 3, py: 1.5, borderRadius: 1.5, mx: 0.5, color: '#666', transition: 'all 0.3s', '&:hover': { backgroundColor: '#f5f5f5', color: BLACK } },
              '& .Mui-selected': { backgroundColor: BLACK, color: `${YELLOW} !important` },
              '& .MuiTabs-indicator': { display: 'none' },
            }}
          >
            {categories.map((category) => <Tab key={category.id} label={category.display_name} value={category.id} />)}
          </Tabs>
        </Box>

        {filteredProducts.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 600, mb: 2 }}>No products found in this category.</Typography>
            <Typography variant="body1" color="text.secondary">Try selecting a different category or check back later.</Typography>
          </Box>
        ) : (
          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',           // Mobile: 1 column
              sm: 'repeat(2, 1fr)', // Tablet: 2 columns
              md: 'repeat(3, 1fr)', // Laptop: 3 columns
              lg: 'repeat(4, 1fr)'  // Desktop: 4 columns
            },
            gap: 3,
          }}>
            {filteredProducts.map((product, index) => (
              <Card
                key={product.id}
                onClick={() => handleProductClick(product)}
                sx={{
                  cursor: 'pointer',
                  borderRadius: 2,
                  overflow: 'hidden',
                  backgroundColor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.12)', transform: 'translateY(-4px)', '& .product-image': { transform: 'scale(1.05)' } },
                }}
              >
                <Box sx={{ position: 'relative', width: '100%', paddingTop: '75%', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
                  {product.images && product.images.length > 0 ? (
                    <CardMedia
                      component="img"
                      image={`${API_BASE_URL}${product.images.find(img => img.is_primary)?.url || product.images[0].url}`}
                      alt={product.title}
                      className="product-image"
                      sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                    />
                  ) : (
                    <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: product.gradient || `linear-gradient(135deg, ${BLACK}, ${YELLOW})` }}>
                      {getProductIcon(product.icon_name)}
                    </Box>
                  )}

                  <Box sx={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {product.trending && <Chip icon={<TrendingUpIcon sx={{ fontSize: 14 }} />} label="Trending" size="small" sx={{ backgroundColor: YELLOW, color: BLACK, fontWeight: 700, fontSize: '0.7rem', height: 24, '& .MuiChip-icon': { color: BLACK } }} />}
                    {product.popular && <Chip icon={<StarIcon sx={{ fontSize: 14 }} />} label="Popular" size="small" sx={{ backgroundColor: BLACK, color: YELLOW, fontWeight: 700, fontSize: '0.7rem', height: 24, '& .MuiChip-icon': { color: YELLOW } }} />}
                  </Box>
                </Box>

                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3, mb: 1, height: 42, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', color: '#1a1a1a' }}>
                    {product.title}
                  </Typography>

                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 1.5 }}>
                    <Rating value={product.rating} readOnly precision={0.1} size="small" sx={{ fontSize: '1rem' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>({product.reviews})</Typography>
                  </Stack>

                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5, mb: 2, height: 42, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontSize: '0.875rem' }}>
                    {product.description}
                  </Typography>

                  <Box sx={{ mb: 2, minHeight: 28 }}>
                    <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                      {product.features?.slice(0, 2).map((feature, idx) => <Chip key={idx} label={feature} size="small" sx={{ backgroundColor: '#f0f0f0', fontSize: '0.7rem', height: 24, fontWeight: 500 }} />)}
                      {product.features?.length > 2 && <Chip label={`+${product.features.length - 2}`} size="small" sx={{ backgroundColor: BLACK, color: YELLOW, fontSize: '0.7rem', height: 24, fontWeight: 600 }} />}
                    </Stack>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h5" fontWeight={800} color={BLACK} sx={{ lineHeight: 1 }}>{product.price}</Typography>
                    {product.original_price && <Typography variant="caption" sx={{ textDecoration: 'line-through', color: '#999', fontWeight: 500 }}>{product.original_price}</Typography>}
                  </Box>

                  <Button fullWidth variant="contained" startIcon={<ShoppingCartOutlinedIcon />} onClick={(e) => { e.stopPropagation(); handleProductClick(product); }}
                    sx={{ py: 1.2, fontWeight: 700, fontSize: '0.875rem', borderRadius: 1.5, textTransform: 'none', backgroundColor: BLACK, color: YELLOW, '&:hover': { backgroundColor: YELLOW, color: BLACK } }}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="lg" fullWidth fullScreen={isMobile} TransitionComponent={Slide} TransitionProps={{ direction: 'up' }}>
          {selectedProduct && (
            <>
              <AppBar position="static" elevation={0} sx={{ backgroundColor: 'white', borderBottom: '1px solid #eee' }}>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight={700} color="text.primary">Product Details</Typography>
                  <IconButton onClick={() => setDialogOpen(false)} sx={{ color: '#666' }}><CloseIcon /></IconButton>
                </Toolbar>
              </AppBar>

              <DialogContent sx={{ p: 0 }}>
                <Grid container>
                  <Grid item xs={12} md={6} sx={{ backgroundColor: '#fafafa', p: 4 }}>
                    <Box sx={{ position: 'relative', mb: 3 }}>
                      <Box component="img" src={`${API_BASE_URL}${selectedProduct.images[currentImageIndex]?.url}`} alt={selectedProduct.title}
                        sx={{ width: '100%', height: 'auto', maxHeight: 450, objectFit: 'contain', borderRadius: 2 }} />

                      {selectedProduct.images.length > 1 && (
                        <>
                          <IconButton onClick={handlePrevImage} sx={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', backgroundColor: 'white', boxShadow: 2, '&:hover': { backgroundColor: YELLOW, color: BLACK } }}>
                            <ArrowBackIcon />
                          </IconButton>
                          <IconButton onClick={handleNextImage} sx={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', backgroundColor: 'white', boxShadow: 2, '&:hover': { backgroundColor: YELLOW, color: BLACK } }}>
                            <ArrowForwardIcon />
                          </IconButton>
                        </>
                      )}
                    </Box>

                    {selectedProduct.images.length > 1 && (
                      <Box sx={{ display: 'flex', gap: 1.5, overflowX: 'auto' }}>
                        {selectedProduct.images.map((image, idx) => (
                          <Box key={image.id} component="img" src={`${API_BASE_URL}${image.url}`} alt={`${selectedProduct.title} - ${idx + 1}`} onClick={() => setCurrentImageIndex(idx)}
                            sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, cursor: 'pointer', border: 2, borderColor: currentImageIndex === idx ? BLACK : 'transparent', opacity: currentImageIndex === idx ? 1 : 0.5, transition: 'all 0.3s', '&:hover': { opacity: 1, borderColor: BLACK } }} />
                        ))}
                      </Box>
                    )}
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Box sx={{ p: 4, overflowY: 'auto', maxHeight: { md: 600 } }}>
                      <Typography variant="h3" fontWeight={800} sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.5rem' } }}>{selectedProduct.title}</Typography>

                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                        <Rating value={selectedProduct.rating} readOnly precision={0.1} />
                        <Typography variant="body1" color="text.secondary" fontWeight={500}>{selectedProduct.rating} ({selectedProduct.reviews} reviews)</Typography>
                      </Stack>

                      <Typography variant="h3" fontWeight={800} sx={{ mb: 4, color: BLACK, fontSize: '2.5rem' }}>
                        {selectedProduct.price}
                        {selectedProduct.original_price && <Typography variant="h5" component="span" sx={{ textDecoration: 'line-through', color: '#999', ml: 2 }}>{selectedProduct.original_price}</Typography>}
                      </Typography>

                      <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: '#555' }}>{selectedProduct.long_description || selectedProduct.description}</Typography>

                      {selectedProduct.features && selectedProduct.features.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Key Features</Typography>
                          <Stack spacing={1.5}>
                            {selectedProduct.features.map((feature, idx) => (
                              <Stack key={idx} direction="row" spacing={1.5}>
                                <CheckCircleIcon sx={{ color: YELLOW, fontSize: 20, mt: 0.25 }} />
                                <Typography variant="body2" sx={{ color: '#555' }}>{feature}</Typography>
                              </Stack>
                            ))}
                          </Stack>
                        </Box>
                      )}

                      {selectedProduct.specifications && selectedProduct.specifications.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Specifications</Typography>
                          {selectedProduct.specifications.map((spec, idx) => <Typography key={idx} variant="body2" sx={{ color: '#555', mb: 1, pl: 2 }}>• {spec}</Typography>)}
                        </Box>
                      )}

                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, pt: 4, borderTop: '1px solid #eee' }}>
                        <Button variant="contained" fullWidth onClick={() => { setDialogOpen(false); navigate('/contact'); }}
                          sx={{ py: 2, fontWeight: 700, borderRadius: 2, textTransform: 'none', backgroundColor: BLACK, color: YELLOW, '&:hover': { backgroundColor: YELLOW, color: BLACK } }}>
                          Request Quote
                        </Button>
                        <Button variant="outlined" fullWidth onClick={() => { setDialogOpen(false); navigate('/contact'); }}
                          sx={{ py: 2, fontWeight: 700, borderRadius: 2, textTransform: 'none', borderWidth: 2, borderColor: BLACK, color: BLACK, '&:hover': { borderWidth: 2, backgroundColor: '#f5f5f5' } }}>
                          Schedule Demo
                        </Button>
                      </Stack>
                    </Box>
                  </Grid>
                </Grid>
              </DialogContent>
            </>
          )}
        </Dialog>

        <Box sx={{ mt: 10, p: { xs: 4, md: 6 }, background: 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)', borderRadius: 3, textAlign: 'center', color: 'white' }}>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.5rem' } }}>Need a Custom Solution?</Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>Every business is unique. Let our experts design a custom cart, kiosk, or food truck tailored specifically to your requirements.</Typography>
          <Button variant="contained" size="large" onClick={() => navigate('/contact')}
            sx={{ py: 2.5, px: 6, fontSize: '1.1rem', fontWeight: 800, borderRadius: 2, textTransform: 'none', backgroundColor: YELLOW, color: BLACK, '&:hover': { backgroundColor: 'white', transform: 'translateY(-4px)' } }}>
            Request Custom Design
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Products;