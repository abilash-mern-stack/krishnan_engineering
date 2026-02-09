import React, { useState, useEffect } from 'react';
import {
  Box, Container, Paper, Typography, Button, Grid, Card, CardContent, CardMedia,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Select, MenuItem,
  FormControl, InputLabel, Chip, Stack, IconButton, Alert, CircularProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Switch, FormControlLabel, Fab, AppBar, Toolbar, Tabs, Tab
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  PhotoCamera, Close as CloseIcon, Save as SaveIcon,
  Logout as LogoutIcon, Dashboard as DashboardIcon,
  Category as CategoryIcon, Inventory as ProductIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import config from "../config"

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Product states
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productFormData, setProductFormData] = useState({
    title: '',
    category_id: '',
    description: '',
    long_description: '',
    features: [],
    specifications: [],
    price: '',
    original_price: '',
    rating: 0,
    reviews: 0,
    trending: false,
    popular: false,
    gradient: '',
    icon_name: 'Fastfood'
  });
  
  // Category states
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    display_name: '',
    description: ''
  });
  
  const [featureInput, setFeatureInput] = useState('');
  const [specInput, setSpecInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);


  const API_BASE_URL = config.API_BASE_URL;

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/login');
      return;
    }

    // Verify token
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [productsRes, categoriesRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/products`),
        axios.get(`${API_BASE_URL}/api/categories`)
      ]);

      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
      setError('');
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data');

      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    delete axios.defaults.headers.common['Authorization'];
    navigate('/login');
  };

  // ========== CATEGORY FUNCTIONS ==========

  const openAddCategoryDialog = () => {
    setEditingCategory(null);
    setCategoryFormData({
      name: '',
      display_name: '',
      description: ''
    });
    setCategoryDialogOpen(true);
  };

  const openEditCategoryDialog = (category) => {
    setEditingCategory(category);
    setCategoryFormData({
      name: category.name,
      display_name: category.display_name,
      description: category.description || ''
    });
    setCategoryDialogOpen(true);
  };

  const handleCategorySubmit = async () => {
    try {
      setSubmitting(true);

      if (!categoryFormData.name || !categoryFormData.display_name) {
        setError('Category name and display name are required');
        return;
      }

      // Convert display name to URL-friendly name if name is empty
      if (!categoryFormData.name.trim()) {
        setCategoryFormData({
          ...categoryFormData,
          name: categoryFormData.display_name.toLowerCase().replace(/\s+/g, '-')
        });
      }

      const url = editingCategory 
        ? `${API_BASE_URL}/api/categories/${editingCategory.id}`
        : `${API_BASE_URL}/api/categories`;

      const method = editingCategory ? 'put' : 'post';

      await axios[method](url, categoryFormData);

      setCategoryDialogOpen(false);
      fetchData();
      setError('');
    } catch (error) {
      console.error('Error saving category:', error);
      setError(error.response?.data?.error || 'Failed to save category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category? All products in this category will need to be reassigned.')) {
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/api/categories/${categoryId}`);
      fetchData();
      setError('');
    } catch (error) {
      console.error('Error deleting category:', error);
      setError(error.response?.data?.error || 'Failed to delete category');
    }
  };

  // ========== PRODUCT FUNCTIONS (existing) ==========

  const openAddProductDialog = () => {
    setEditingProduct(null);
    setProductFormData({
      title: '',
      category_id: '',
      description: '',
      long_description: '',
      features: [],
      specifications: [],
      price: '',
      original_price: '',
      rating: 0,
      reviews: 0,
      trending: false,
      popular: false,
      gradient: '',
      icon_name: 'Fastfood'
    });
    setFeatureInput('');
    setSpecInput('');
    setSelectedFiles([]);
    setProductDialogOpen(true);
  };

  const openEditProductDialog = (product) => {
    setEditingProduct(product);
    setProductFormData({
      title: product.title,
      category_id: product.category_id,
      description: product.description,
      long_description: product.long_description || '',
      features: product.features || [],
      specifications: product.specifications || [],
      price: product.price || '',
      original_price: product.original_price || '',
      rating: product.rating || 0,
      reviews: product.reviews || 0,
      trending: product.trending || false,
      popular: product.popular || false,
      gradient: product.gradient || '',
      icon_name: product.icon_name || 'Fastfood'
    });
    setFeatureInput('');
    setSpecInput('');
    setSelectedFiles([]);
    setProductDialogOpen(true);
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setProductFormData({
        ...productFormData,
        features: [...productFormData.features, featureInput.trim()]
      });
      setFeatureInput('');
    }
  };

  const removeFeature = (index) => {
    const newFeatures = [...productFormData.features];
    newFeatures.splice(index, 1);
    setProductFormData({ ...productFormData, features: newFeatures });
  };

  const addSpecification = () => {
    if (specInput.trim()) {
      setProductFormData({
        ...productFormData,
        specifications: [...productFormData.specifications, specInput.trim()]
      });
      setSpecInput('');
    }
  };

  const removeSpecification = (index) => {
    const newSpecs = [...productFormData.specifications];
    newSpecs.splice(index, 1);
    setProductFormData({ ...productFormData, specifications: newSpecs });
  };

  const handleProductSubmit = async () => {
    try {
      setSubmitting(true);

      const formDataObj = new FormData();

      // Add form fields
      Object.keys(productFormData).forEach(key => {
        if (key === 'features' || key === 'specifications') {
          formDataObj.append(key, JSON.stringify(productFormData[key]));
        } else {
          formDataObj.append(key, productFormData[key]);
        }
      });

      // Add images
      selectedFiles.forEach(file => {
        formDataObj.append('images', file);
      });

      const url = editingProduct 
        ? `${API_BASE_URL}/api/products/${editingProduct.id}`
        : `${API_BASE_URL}/api/products`;

      const method = editingProduct ? 'put' : 'post';

      await axios[method](url, formDataObj, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setProductDialogOpen(false);
      fetchData();
      setError('');
    } catch (error) {
      console.error('Error saving product:', error);
      setError(error.response?.data?.error || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/api/products/${productId}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting product:', error);
      setError('Failed to delete product');
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Admin Header */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)' }}>
        <Toolbar>
          <DashboardIcon sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Krishna Engineering - Admin Panel
          </Typography>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{ fontWeight: 600 }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Navigation Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                minHeight: 64
              }
            }}
          >
            <Tab 
              icon={<ProductIcon />} 
              label="Products Management" 
              iconPosition="start"
            />
            <Tab 
              icon={<CategoryIcon />} 
              label="Categories Management" 
              iconPosition="start"
            />
          </Tabs>
        </Paper>

        {/* Products Management Tab */}
        {activeTab === 0 && (
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" fontWeight={700}>
                Products Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={openAddProductDialog}
                sx={{
                  background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)',
                  fontWeight: 600
                }}
              >
                Add Product
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Image</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        {product.images && product.images.length > 0 ? (
                          <Box
                            component="img"
                            src={`${API_BASE_URL}${product.images[0].url}`}
                            alt={product.title}
                            sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 2 }}
                          />
                        ) : (
                          <Box sx={{ width: 60, height: 60, bgcolor: 'grey.200', borderRadius: 2 }} />
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography fontWeight={600}>{product.title}</Typography>
                      </TableCell>
                      <TableCell>{product.category_display_name}</TableCell>
                      <TableCell>{product.price}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          {product.trending && <Chip label="Trending" size="small" color="warning" />}
                          {product.popular && <Chip label="Popular" size="small" color="success" />}
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <IconButton
                          color="primary"
                          onClick={() => openEditProductDialog(product)}
                          size="small"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteProduct(product.id)}
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* Categories Management Tab */}
        {activeTab === 1 && (
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" fontWeight={700}>
                Categories Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={openAddCategoryDialog}
                sx={{
                  background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)',
                  fontWeight: 600
                }}
              >
                Add Category
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Display Name</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Products Count</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categories.map((category) => {
                    const productCount = products.filter(p => p.category_id === category.id).length;
                    return (
                      <TableRow key={category.id}>
                        <TableCell>
                          <Typography fontWeight={600}>{category.name}</Typography>
                        </TableCell>
                        <TableCell>{category.display_name}</TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {category.description || 'No description'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${productCount} products`} 
                            size="small" 
                            color={productCount > 0 ? 'primary' : 'default'}
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton
                            color="primary"
                            onClick={() => openEditCategoryDialog(category)}
                            size="small"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => handleDeleteCategory(category.id)}
                            size="small"
                            disabled={productCount > 0}
                            title={productCount > 0 ? 'Cannot delete category with products' : 'Delete category'}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* Category Dialog */}
        <Dialog
          open={categoryDialogOpen}
          onClose={() => setCategoryDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            {editingCategory ? 'Edit Category' : 'Add New Category'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Display Name"
                  value={categoryFormData.display_name}
                  onChange={(e) => {
                    const displayName = e.target.value;
                    setCategoryFormData({ 
                      ...categoryFormData, 
                      display_name: displayName,
                      name: displayName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                    });
                  }}
                  required
                  placeholder="e.g., Coffee Kiosks"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="URL Name"
                  value={categoryFormData.name}
                  onChange={(e) => setCategoryFormData({ 
                    ...categoryFormData, 
                    name: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                  })}
                  required
                  placeholder="e.g., coffee-kiosks"
                  helperText="This will be used in URLs. Auto-generated from display name."
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Description"
                  value={categoryFormData.description}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                  placeholder="Brief description of this category..."
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCategoryDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleCategorySubmit}
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={20} /> : <SaveIcon />}
            >
              {submitting ? 'Saving...' : 'Save'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Product Dialog (existing) */}
        <Dialog
          open={productDialogOpen}
          onClose={() => setProductDialogOpen(false)}
          maxWidth="md"
          fullWidth
          sx={{ '& .MuiDialog-paper': { overflowY: 'visible' } }}
        >
          <DialogTitle>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Product Title"
                  value={productFormData.title}
                  onChange={(e) => setProductFormData({ ...productFormData, title: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={productFormData.category_id}
                    onChange={(e) => setProductFormData({ ...productFormData, category_id: e.target.value })}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category.id} value={category.id}>
                        {category.display_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Description"
                  value={productFormData.description}
                  onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Long Description"
                  value={productFormData.long_description}
                  onChange={(e) => setProductFormData({ ...productFormData, long_description: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Price"
                  value={productFormData.price}
                  onChange={(e) => setProductFormData({ ...productFormData, price: e.target.value })}
                  placeholder="From ₹3,50,000"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Original Price"
                  value={productFormData.original_price}
                  onChange={(e) => setProductFormData({ ...productFormData, original_price: e.target.value })}
                  placeholder="₹4,00,000"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Rating"
                  value={productFormData.rating}
                  onChange={(e) => setProductFormData({ ...productFormData, rating: parseFloat(e.target.value) || 0 })}
                  inputProps={{ min: 0, max: 5, step: 0.1 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Reviews Count"
                  value={productFormData.reviews}
                  onChange={(e) => setProductFormData({ ...productFormData, reviews: parseInt(e.target.value) || 0 })}
                />
              </Grid>
              
              {/* Features Input */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                  Features
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    placeholder="Add a feature"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                  />
                  <Button variant="contained" onClick={addFeature}>
                    Add
                  </Button>
                </Box>
                <Stack direction="column" spacing={1}>
                  {productFormData.features.map((feature, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={feature}
                        onDelete={() => removeFeature(index)}
                        sx={{ flexGrow: 1, justifyContent: 'space-between' }}
                      />
                    </Box>
                  ))}
                </Stack>
              </Grid>

              {/* Specifications Input */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                  Specifications
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={specInput}
                    onChange={(e) => setSpecInput(e.target.value)}
                    placeholder="Add a specification"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSpecification();
                      }
                    }}
                  />
                  <Button variant="contained" onClick={addSpecification}>
                    Add
                  </Button>
                </Box>
                <Stack direction="column" spacing={1}>
                  {productFormData.specifications.map((spec, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={spec}
                        onDelete={() => removeSpecification(index)}
                        sx={{ flexGrow: 1, justifyContent: 'space-between' }}
                      />
                    </Box>
                  ))}
                </Stack>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={productFormData.trending}
                      onChange={(e) => setProductFormData({ ...productFormData, trending: e.target.checked })}
                    />
                  }
                  label="Trending"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={productFormData.popular}
                      onChange={(e) => setProductFormData({ ...productFormData, popular: e.target.checked })}
                    />
                  }
                  label="Popular"
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCamera />}
                  fullWidth
                >
                  Upload Images (Max 10 images)
                  <input
                    type="file"
                    hidden
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Button>
                {selectedFiles.length > 0 && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {selectedFiles.length} file(s) selected
                  </Typography>
                )}
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setProductDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleProductSubmit}
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={20} /> : <SaveIcon />}
            >
              {submitting ? 'Saving...' : 'Save'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Admin;