import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Button, IconButton, Drawer,
  List, ListItemButton, Divider, Chip, useScrollTrigger, Slide
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../../assets/images/logo.png"

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Contact', path: '/contact' },
];

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const yellow = '#FFD400';
  const black = '#000000';

  const NavButton = ({ item, mobile = false }) => {
    const isActive = location.pathname === item.path;
  
    return (
      <Button
        component={RouterLink}
        to={item.path}
        onClick={() => mobile && setDrawerOpen(false)}
        variant="text"
        sx={{
          color: mobile
            ? black
            : (isActive ? yellow : (scrolled ? black : 'white')),
          fontWeight: 700,
          fontSize: mobile ? '1.1rem' : '1rem',
          padding: mobile ? '12px 20px' : '8px 16px',
          borderRadius: 2,
          transition: 'all 0.25s ease',
  
          /* REMOVE ALL TRANSPARENT COLORS THAT CREATE ORANGE EFFECT */
          backgroundColor: isActive
            ? black  // active button is solid black
            : 'transparent',
  
          '&:hover': {
            /* PURE BLACK ONLY — NO MORE ORANGE MIX */
            backgroundColor: '#000000',
            color: yellow,
            transform: 'translateY(-2px)',
          },
        }}
      >
        {item.label}
      </Button>
    );
  };
  

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          sx={{
            background: scrolled
              ? '#ffffff' // after scroll
              : 'linear-gradient(135deg, #000000 0%, #FFD400 100%)', // removed orange completely
            backdropFilter: 'blur(12px)',
            boxShadow: scrolled ? 3 : 0,
            transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <Toolbar sx={{ py: 1 }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12 }}
            >
              {/* Logo */}
              <RouterLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                <Box
                  component="img"
                  src={logo}
                  alt="Logo"
                  sx={{
                    height: 40,
                    width: 'auto',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </RouterLink>

              <Box>
                <Typography
                  component={RouterLink}
                  to="/"
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: scrolled ? black : 'white',
                    transition: 'color 0.25s ease',
                    textDecoration: 'none',
                    '&:hover': { color: yellow },
                  }}
                >
                  Krishna Engineering
                </Typography>

                <Chip
                  label="Premium Kiosks"
                  size="small"
                  sx={{
                    fontSize: '0.7rem',
                    height: 22,
                    mt: 0.5,
                    backgroundColor: scrolled ? black : 'rgba(0,0,0,0.35)',
                    color: yellow,
                    borderRadius: 1,
                    '& .MuiChip-label': { px: 1 },
                  }}
                />
              </Box>
            </motion.div>

            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop Menu */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              {navLinks.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <NavButton item={item} />
                </motion.div>
              ))}
            </Box>

            {/* Mobile Menu Button */}
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: scrolled ? black : 'white',
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 320, background: '#ffffff' }
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box component="img" src="/logo.png" alt="Logo" sx={{ height: 32 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: black }}>
                Krishna Engineering
              </Typography>
            </Box>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <List>
            <AnimatePresence>
              {navLinks.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.06 }}
                >
                  <ListItemButton sx={{ borderRadius: 2, mb: 1 }}>
                    <NavButton item={item} mobile />
                  </ListItemButton>
                </motion.div>
              ))}
            </AnimatePresence>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;