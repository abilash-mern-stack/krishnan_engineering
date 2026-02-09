// server.js - Fixed Complete Express.js Backend with MySQL Integration
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs').promises;
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 1500;
//xyuv vphi rtcj xarm

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use TLS
  auth: {
    user: 'krishnaengineering641004@gmail.com',
    pass: 'xyuv vphi rtcj xarm',
  },
});

// verify transporter once at startup (optional but useful)
transporter.verify().then(() => {
  console.log('Nodemailer transporter ready (Gmail)');
}).catch(err => {
  console.error('Error verifying transporter:', err);
});


// Improved helper functions for safe JSON operations
const safeJsonParse = (jsonData, defaultValue = []) => {
  // Handle null, undefined, or empty values
  if (!jsonData || jsonData === 'null' || jsonData === '') {
    return defaultValue;
  }
  
  // If it's already an object/array, return it directly
  if (typeof jsonData === 'object' && jsonData !== null) {
    return jsonData;
  }
  
  // If it's a string, try to parse it
  if (typeof jsonData === 'string') {
    const trimmed = jsonData.trim();
    if (trimmed === '' || trimmed === 'null') {
      return defaultValue;
    }
    
    try {
      return JSON.parse(trimmed);
    } catch (error) {
      console.warn('JSON Parse Error:', error.message, 'Input:', jsonData);
      return defaultValue;
    }
  }
  
  // For any other data type, return default
  return defaultValue;
};

const safeJsonStringify = (data) => {
  try {
    // Handle null/undefined
    if (data === null || data === undefined) {
      return JSON.stringify([]);
    }
    
    // If it's already a string, try to parse first then stringify to ensure valid JSON
    if (typeof data === 'string') {
      try {
        const parsed = JSON.parse(data);
        return JSON.stringify(parsed);
      } catch (error) {
        // If parsing fails, treat as a single string value
        return JSON.stringify([data]);
      }
    }
    
    // If it's an array or object, stringify directly
    if (typeof data === 'object') {
      return JSON.stringify(data);
    }
    
    // For other types, wrap in array
    return JSON.stringify([data]);
  } catch (error) {
    console.warn('JSON Stringify Error:', error.message, 'Input:', data);
    return JSON.stringify([]);
  }
};

// Middleware
app.use(cors({
  origin: true, // Allow all origins
  credentials: true // Enable credentials (cookies, HTTP authentication, etc.)
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || '193.203.184.167',
  user: process.env.DB_USER || 'u938272467_krishnakiosks', 
  password: process.env.DB_PASSWORD || 'ASGlobal@12345',
  database: process.env.DB_NAME || 'u938272467_krishnakiosks',
  port: process.env.DB_PORT || 3306, 
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000
});


// Test database connection with better error handling
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    
    // Test if tables exist
    const [tables] = await connection.execute(`
      SELECT TABLE_NAME FROM information_schema.tables 
      WHERE table_schema = ? AND table_name IN ('products', 'categories', 'admin_users', 'product_images')
    `, [process.env.DB_NAME || 'krishna_engineering']);
    
    console.log('📊 Found tables:', tables.map(t => t.TABLE_NAME));
    
    if (tables.length < 4) {
      console.warn('⚠️  Some tables are missing. Please run the database schema creation script.');
    }
    
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
};

testConnection();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'KrishnaEngineeringRogsantosh';

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads', 'products');
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      cb(null, uploadDir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
    files: 10 // Maximum 10 files
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ========== AUTH ROUTES ==========

// Admin Registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        error: 'Username, email, and password are required'
      });
    }

    // Check password strength
    if (password.length < 6) {
      return res.status(400).json({
        error: 'Password must be at least 6 characters long'
      });
    }

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM admin_users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        error: 'Username or email already exists'
      });
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Insert new admin user
    const [result] = await pool.execute(`
      INSERT INTO admin_users (username, email, password_hash, is_active, created_at)
      VALUES (?, ?, ?, TRUE, NOW())
    `, [username, email, passwordHash]);

    // Generate JWT token
    const token = jwt.sign(
      { userId: result.insertId, username: username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      message: 'Admin user registered successfully',
      token,
      user: {
        id: result.insertId,
        username: username,
        email: email
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const [rows] = await pool.execute(
      'SELECT id, username, email, password_hash FROM admin_users WHERE username = ? AND is_active = TRUE',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    await pool.execute(
      'UPDATE admin_users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify Token
app.get('/api/auth/verify', verifyToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// ========== CATEGORIES ROUTES ==========

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    console.log('Fetching categories...');
    const [rows] = await pool.execute(
      'SELECT id, name, display_name FROM categories WHERE is_active = TRUE ORDER BY display_name'
    );
    console.log('Categories fetched:', rows.length);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Create category (Admin only)
app.post('/api/categories', verifyToken, async (req, res) => {
  try {
    const { name, display_name, description } = req.body;

    if (!name || !display_name) {
      return res.status(400).json({ error: 'Name and display name are required' });
    }

    const [result] = await pool.execute(`
      INSERT INTO categories (name, display_name, description, is_active, created_at)
      VALUES (?, ?, ?, TRUE, NOW())
    `, [name, display_name, description || null]);

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      categoryId: result.insertId
    });

  } catch (error) {
    console.error('Error creating category:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'Category name already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create category' });
    }
  }
});

// ========== PRODUCTS ROUTES ==========

// Get all products with images - FIXED VERSION
app.get('/api/products', async (req, res) => {
  try {
    console.log('Fetching products...');
    const { category } = req.query;

    let query = `
      SELECT
        p.*,
        c.name as category_name,
        c.display_name as category_display_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = TRUE
    `;

    const params = [];

    if (category && category !== 'all') {
      query += ' AND c.name = ?';
      params.push(category);
    }

    query += ' ORDER BY p.created_at DESC';

    const [productRows] = await pool.execute(query, params);
    console.log(`Found ${productRows.length} products`);

    // Fetch images separately for better control
    const productIds = productRows.map(p => p.id);
    let images = [];
    
    if (productIds.length > 0) {
      const placeholders = productIds.map(() => '?').join(',');
      const [imageRows] = await pool.execute(`
        SELECT 
          product_id,
          id,
          image_url as url,
          alt_text,
          is_primary,
          display_order
        FROM product_images 
        WHERE product_id IN (${placeholders})
        ORDER BY product_id, display_order, id
      `, productIds);
      
      images = imageRows;
      console.log(`Found ${images.length} images`);
    }

    // Process products with safe JSON parsing
    const products = productRows.map(product => {
      try {
        // Get images for this product
        const productImages = images.filter(img => img.product_id === product.id);
        
        return {
          ...product,
          features: safeJsonParse(product.features, []),
          specifications: safeJsonParse(product.specifications, []),
          images: productImages
        };
      } catch (error) {
        console.error(`Error processing product ${product.id}:`, error);
        return {
          ...product,
          features: [],
          specifications: [],
          images: []
        };
      }
    });

    res.json(products);

  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products', details: error.message });
  }
});

// Get single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [productRows] = await pool.execute(`
      SELECT
        p.*,
        c.name as category_name,
        c.display_name as category_display_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ? AND p.is_active = TRUE
    `, [id]);

    if (productRows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const [imageRows] = await pool.execute(`
      SELECT id, image_url as url, alt_text, is_primary, display_order
      FROM product_images
      WHERE product_id = ?
      ORDER BY display_order, id
    `, [id]);

    const product = {
      ...productRows[0],
      features: safeJsonParse(productRows[0].features, []),
      specifications: safeJsonParse(productRows[0].specifications, []),
      images: imageRows
    };

    res.json(product);

  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Add new product (Admin only)
app.post('/api/products', verifyToken, upload.array('images', 10), async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    const {
      title,
      category_id,
      description,
      long_description,
      features,
      specifications,
      price,
      original_price,
      rating,
      reviews,
      trending,
      popular,
      gradient,
      icon_name
    } = req.body;

    // Validation - only title, category_id, and description are required
    if (!title || !category_id || !description) {
      await connection.rollback();
      return res.status(400).json({ 
        error: 'Title, category, and description are required' 
      });
    }

    // Process features and specifications
    let processedFeatures = [];
    let processedSpecs = [];

    if (features) {
      try {
        processedFeatures = typeof features === 'string' ? JSON.parse(features) : features;
        if (!Array.isArray(processedFeatures)) processedFeatures = [];
      } catch (e) {
        processedFeatures = [];
      }
    }

    if (specifications) {
      try {
        processedSpecs = typeof specifications === 'string' ? JSON.parse(specifications) : specifications;
        if (!Array.isArray(processedSpecs)) processedSpecs = [];
      } catch (e) {
        processedSpecs = [];
      }
    }

    // Insert product
    const [productResult] = await connection.execute(`
      INSERT INTO products (
        title, category_id, description, long_description,
        features, specifications, price, original_price,
        rating, reviews, trending, popular, gradient, icon_name,
        is_active, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, NOW())
    `, [
      title,
      parseInt(category_id),
      description,
      long_description || null,
      JSON.stringify(processedFeatures),
      JSON.stringify(processedSpecs),
      price || null,
      original_price || null,
      parseFloat(rating) || 0,
      parseInt(reviews) || 0,
      trending === 'true' || trending === true,
      popular === 'true' || popular === true,
      gradient || null,
      icon_name || 'Fastfood'
    ]);

    const productId = productResult.insertId;

    // Insert images
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const imageUrl = `/uploads/products/${file.filename}`;

        await connection.execute(`
          INSERT INTO product_images (product_id, image_url, alt_text, is_primary, display_order, created_at)
          VALUES (?, ?, ?, ?, ?, NOW())
        `, [
          productId,
          imageUrl,
          `${title} - Image ${i + 1}`,
          i === 0, // First image is primary
          i
        ]);
      }
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Product created successfully',
      productId
    });

  } catch (error) {
    await connection.rollback();
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  } finally {
    connection.release();
  }
});

// Update product (Admin only)
app.put('/api/products/:id', verifyToken, upload.array('images', 10), async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const {
      title,
      category_id,
      description,
      long_description,
      features,
      specifications,
      price,
      original_price,
      rating,
      reviews,
      trending,
      popular,
      gradient,
      icon_name,
      remove_images
    } = req.body;

    // Process features and specifications
    let processedFeatures = [];
    let processedSpecs = [];

    if (features) {
      try {
        processedFeatures = typeof features === 'string' ? JSON.parse(features) : features;
        if (!Array.isArray(processedFeatures)) processedFeatures = [];
      } catch (e) {
        processedFeatures = [];
      }
    }

    if (specifications) {
      try {
        processedSpecs = typeof specifications === 'string' ? JSON.parse(specifications) : specifications;
        if (!Array.isArray(processedSpecs)) processedSpecs = [];
      } catch (e) {
        processedSpecs = [];
      }
    }

    // Update product
    await connection.execute(`
      UPDATE products SET
        title = ?, category_id = ?, description = ?, long_description = ?,
        features = ?, specifications = ?, price = ?, original_price = ?,
        rating = ?, reviews = ?, trending = ?, popular = ?, gradient = ?, icon_name = ?,
        updated_at = NOW()
      WHERE id = ?
    `, [
      title,
      parseInt(category_id),
      description,
      long_description || null,
      JSON.stringify(processedFeatures),
      JSON.stringify(processedSpecs),
      price || null,
      original_price || null,
      parseFloat(rating) || 0,
      parseInt(reviews) || 0,
      trending === 'true' || trending === true,
      popular === 'true' || popular === true,
      gradient || null,
      icon_name || 'Fastfood',
      id
    ]);

    // Remove specified images
    if (remove_images) {
      try {
        const imagesToRemove = JSON.parse(remove_images);
        if (imagesToRemove.length > 0) {
          // Get image paths before deletion
          const [imageRows] = await connection.execute(`
            SELECT image_url FROM product_images WHERE id IN (${imagesToRemove.map(() => '?').join(',')})
          `, imagesToRemove);

          // Delete from database
          await connection.execute(`
            DELETE FROM product_images WHERE id IN (${imagesToRemove.map(() => '?').join(',')})
          `, imagesToRemove);

          // Delete files from filesystem (optional, could be done asynchronously)
          for (const image of imageRows) {
            try {
              const filePath = path.join(__dirname, 'uploads', image.image_url.replace('/uploads/', ''));
              await fs.unlink(filePath);
            } catch (error) {
              console.error('Error deleting image file:', error);
            }
          }
        }
      } catch (error) {
        console.error('Error parsing remove_images:', error);
      }
    }

    // Add new images
    if (req.files && req.files.length > 0) {
      // Get current max display_order
      const [maxOrderResult] = await connection.execute(`
        SELECT COALESCE(MAX(display_order), -1) as max_order FROM product_images WHERE product_id = ?
      `, [id]);

      let displayOrder = maxOrderResult[0].max_order + 1;

      for (const file of req.files) {
        const imageUrl = `/uploads/products/${file.filename}`;

        await connection.execute(`
          INSERT INTO product_images (product_id, image_url, alt_text, display_order, created_at)
          VALUES (?, ?, ?, ?, NOW())
        `, [
          id,
          imageUrl,
          `${title} - Image ${displayOrder + 1}`,
          displayOrder
        ]);

        displayOrder++;
      }
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Product updated successfully'
    });

  } catch (error) {
    await connection.rollback();
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  } finally {
    connection.release();
  }
});

// Delete product (Admin only) - Working version with correct column names
// Delete product (Admin only) - Working version with correct column names
app.delete('/api/products/:id', verifyToken, async (req, res) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    
    const { id } = req.params;
    
    // Check if product exists
    const [existingProduct] = await connection.execute(`
      SELECT id FROM products WHERE id = ?
    `, [id]);
    
    if (existingProduct.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Get all image URLs for this product before deleting
    // FIXED: Changed 'productid' to 'product_id' to match your table structure
    const [imageRows] = await connection.execute(`
      SELECT image_url FROM product_images WHERE product_id = ?
    `, [id]);
    
    console.log(`Found ${imageRows.length} images to delete for product ${id}`);
    
    // Delete images from filesystem
    let deletedFiles = 0;
    for (const image of imageRows) {
      try {
        const filePath = path.join(__dirname, image.image_url);
        await fs.unlink(filePath);
        console.log(`Deleted image file: ${filePath}`);
        deletedFiles++;
      } catch (error) {
        console.error(`Error deleting image file ${image.image_url}:`, error.message);
        // Continue with other deletions even if one fails
      }
    }
    
    // Delete image records from database
    // FIXED: Changed 'productid' to 'product_id'
    await connection.execute(`
      DELETE FROM product_images WHERE product_id = ?
    `, [id]);
    
    // Hard delete product
    await connection.execute(`
      DELETE FROM products WHERE id = ?
    `, [id]);
    
    await connection.commit();
    
    res.json({ 
      success: true, 
      message: 'Product and associated images deleted successfully',
      productId: id,
      totalImages: imageRows.length,
      deletedFiles: deletedFiles
    });
    
  } catch (error) {
    await connection.rollback();
    console.error('Error deleting product:', error);
    res.status(500).json({ 
      error: 'Failed to delete product',
      details: error.message 
    });
  } finally {
    connection.release();
  }
});

// ========== ERROR HANDLING ==========

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ error: 'Too many files. Maximum is 10 files.' });
    }
  }
  
  res.status(500).json({ error: 'Internal server error', details: error.message });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}`);
});
//category

// Add these routes to your server.js file after the existing category routes

// Update existing category (Admin only)
app.put('/api/categories/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, display_name, description } = req.body;

    if (!name || !display_name) {
      return res.status(400).json({ error: 'Name and display name are required' });
    }

    // Check if category exists
    const [existingCategory] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND is_active = TRUE',
      [id]
    );

    if (existingCategory.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Check if name already exists for other categories
    const [duplicateCheck] = await pool.execute(
      'SELECT id FROM categories WHERE name = ? AND id != ? AND is_active = TRUE',
      [name, id]
    );

    if (duplicateCheck.length > 0) {
      return res.status(409).json({ error: 'Category name already exists' });
    }

    // Update category
    await pool.execute(`
      UPDATE categories 
      SET name = ?, display_name = ?, description = ?, updated_at = NOW()
      WHERE id = ?
    `, [name, display_name, description || null, id]);

    res.json({
      success: true,
      message: 'Category updated successfully'
    });

  } catch (error) {
    console.error('Error updating category:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'Category name already exists' });
    } else {
      res.status(500).json({ error: 'Failed to update category' });
    }
  }
});

// Delete category (Admin only)
app.delete('/api/categories/:id', verifyToken, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    const { id } = req.params;

    // Check if category exists
    const [existingCategory] = await connection.execute(
      'SELECT id, name FROM categories WHERE id = ? AND is_active = TRUE',
      [id]
    );

    if (existingCategory.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'Category not found' });
    }

    // Check if category has products
    const [productsInCategory] = await connection.execute(
      'SELECT COUNT(*) as count FROM products WHERE category_id = ? AND is_active = TRUE',
      [id]
    );

    if (productsInCategory[0].count > 0) {
      await connection.rollback();
      return res.status(400).json({ 
        error: 'Cannot delete category with existing products. Please reassign or delete products first.' 
      });
    }

    // Soft delete category (set is_active = FALSE)
    await connection.execute(`
      UPDATE categories SET is_active = FALSE, updated_at = NOW() WHERE id = ?
    `, [id]);

    await connection.commit();

    res.json({
      success: true,
      message: 'Category deleted successfully'
    });

  } catch (error) {
    await connection.rollback();
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  } finally {
    connection.release();
  }
});

// Get category by ID (Optional - for future use)
app.get('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      'SELECT id, name, display_name, description FROM categories WHERE id = ? AND is_active = TRUE',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ error: 'Failed to fetch category' });
  }
});

// Get products count by category (Optional - for analytics)
app.get('/api/categories/stats', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        c.id,
        c.name,
        c.display_name,
        COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.is_active = TRUE
      WHERE c.is_active = TRUE
      GROUP BY c.id, c.name, c.display_name
      ORDER BY c.display_name
    `);

    res.json(rows);
  } catch (error) {
    console.error('Error fetching category stats:', error);
    res.status(500).json({ error: 'Failed to fetch category statistics' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const {
      firstName, lastName, email, phone,
      company, projectType, budget, timeline, message
    } = req.body;

    // Basic server-side validation (mirror client-side)
    if (!firstName || !lastName || !email || !phone || !company || !projectType) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }

    // Build email content with attractive HTML styling
    const subject = `🎯 New Contact Request — ${company} (${firstName} ${lastName})`;
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Request</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
            padding: 20px;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .email-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            position: relative;
        }
        
        .email-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,0 L100,0 L100,100 Z" fill="rgba(255,255,255,0.1)"/></svg>');
            background-size: cover;
        }
        
        .email-header h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
            position: relative;
            z-index: 1;
        }
        
        .email-header .subtitle {
            font-size: 16px;
            opacity: 0.9;
            position: relative;
            z-index: 1;
        }
        
        .email-body {
            padding: 40px 30px;
        }
        
        .contact-card {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 25px;
            margin-bottom: 25px;
            border-left: 4px solid #667eea;
        }
        
        .field-group {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 15px;
        }
        
        .field {
            margin-bottom: 15px;
        }
        
        .field-label {
            font-weight: 600;
            color: #667eea;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
            display: block;
        }
        
        .field-value {
            font-size: 16px;
            color: #333;
            padding: 8px 0;
            border-bottom: 1px solid #e9ecef;
        }
        
        .message-section {
            background: #fff;
            border: 1px solid #e9ecef;
            border-radius: 8px;
            padding: 20px;
            margin-top: 20px;
        }
        
        .message-content {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 6px;
            font-style: italic;
            line-height: 1.8;
        }
        
        .footer {
            text-align: center;
            padding: 20px;
            background: #f8f9fa;
            color: #6c757d;
            font-size: 14px;
            border-top: 1px solid #e9ecef;
        }
        
        .highlight {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 700;
        }
        
        @media (max-width: 600px) {
            .field-group {
                grid-template-columns: 1fr;
            }
            
            .email-body {
                padding: 20px 15px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>🚀 New Contact Request</h1>
            <div class="subtitle">You've received a new inquiry from your website</div>
        </div>
        
        <div class="email-body">
            <div class="contact-card">
                <div class="field-group">
                    <div class="field">
                        <span class="field-label">Contact Person</span>
                        <div class="field-value">
                            <span class="highlight">${firstName} ${lastName}</span>
                        </div>
                    </div>
                    <div class="field">
                        <span class="field-label">Company</span>
                        <div class="field-value">${company}</div>
                    </div>
                </div>
                
                <div class="field-group">
                    <div class="field">
                        <span class="field-label">Email Address</span>
                        <div class="field-value">
                            <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
                        </div>
                    </div>
                    <div class="field">
                        <span class="field-label">Phone Number</span>
                        <div class="field-value">
                            <a href="tel:${phone}" style="color: #667eea; text-decoration: none;">${phone}</a>
                        </div>
                    </div>
                </div>
                
                <div class="field-group">
                    <div class="field">
                        <span class="field-label">Project Type</span>
                        <div class="field-value">${projectType}</div>
                    </div>
                    <div class="field">
                        <span class="field-label">Budget Range</span>
                        <div class="field-value">${budget || 'Not specified'}</div>
                    </div>
                </div>
                
                <div class="field">
                    <span class="field-label">Timeline</span>
                    <div class="field-value">${timeline || 'Not specified'}</div>
                </div>
            </div>
            
            ${message ? `
            <div class="message-section">
                <span class="field-label">Additional Message</span>
                <div class="message-content">${message.replace(/\n/g, '<br/>')}</div>
            </div>
            ` : ''}
        </div>
        
        <div class="footer">
            <p>📧 This email was generated from your website contact form</p>
            <p>⏰ Received at: ${new Date().toLocaleString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}</p>
        </div>
    </div>
</body>
</html>
    `;

    const mailOptions = {
      from: 'krishnaengineering641004@gmail.com',
      to: 'krishnaengineering641004@gmail.com',
      subject,
      html,
      replyTo: email,
    };

    const info = await transporter.sendMail(mailOptions);

    // Success response
    return res.json({
      success: true,
      message: 'Message sent successfully',
      infoId: info.messageId
    });
  } catch (err) {
    console.error('Error in /api/contact:', err);
    return res.status(500).json({ success: false, message: 'Failed to send message' });
  }
});

module.exports = app;