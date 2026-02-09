// ProtectedRoute.jsx
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { CircularProgress, Box } from '@mui/material';
import config from "../config"

const ProtectedRoute = ({ children }) => {
  const [isValidToken, setIsValidToken] = useState(null);
  const token = localStorage.getItem('adminToken');
  const API_BASE_URL = config.API_BASE_URL;


  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setIsValidToken(false);
        return;
      }

      try {
        // Set the authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Verify token with backend
        const response = await axios.get(`${API_BASE_URL}/api/auth/verify`);
        
        if (response.data.valid) {
          setIsValidToken(true);
        } else {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
          setIsValidToken(false);
        }
      } catch (error) {
        console.error('Token verification error:', error);
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        setIsValidToken(false);
      }
    };

    verifyToken();
  }, [token]);

  // Show loading while verifying token
  if (isValidToken === null) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  // Redirect to login if token is invalid
  if (!isValidToken) {
    return <Navigate to="/login" replace />;
  }

  // Render children if token is valid
  return children;
};

export default ProtectedRoute;