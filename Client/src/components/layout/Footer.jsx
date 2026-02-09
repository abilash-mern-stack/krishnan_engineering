import React from 'react';
import {
  Box, Container, Grid, Typography, IconButton, Stack,
  Divider, Link, Paper
} from '@mui/material';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';

const Footer = () => {
  const quickLinks = [
    { text: 'Home', path: '/' },
    { text: 'About Us', path: '/about' },
    { text: 'Products', path: '/products' },
    { text: 'Contact', path: '/contact' },
  ];

  const services = [
    'Custom Kiosk Design',
    'Manufacturing',
    'Installation',
    'Maintenance',
    'Consultation',
  ];

  const handleWhatsAppClick = () => {
    const phoneNumber = "919600351903";
    const message = "Hi! I'm interested in your premium food kiosk manufacturing services. Please provide me with more details and a quote.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  // Brand colors
  const YELLOW = '#FFD400';
  const BLACK = '#000000';
  const WHITE = '#FFFFFF';

  const socialButtons = [
    { icon: <FacebookIcon />, onClick: () => window.open('https://www.facebook.com/share/17VFfSYP6C/', '_blank'), label: 'Facebook' },
    { icon: <InstagramIcon />, onClick: () => window.open('https://www.instagram.com/krishna_engineering._/', '_blank'), label: 'Instagram' },
    { icon: <WhatsAppIcon />, onClick: handleWhatsAppClick, label: 'WhatsApp' },
  ];

  // Function to handle email click
  const handleEmailClick = () => {
    window.location.href = 'mailto:krishnaengineering641004@gmail.com';
  };

  return (
    <Box
      component="footer"
      sx={{
        // GRADIENT BACKGROUND EFFECT FROM NAVBAR
        background: 'linear-gradient(135deg, #000000 0%, #FFD400 100%)',
        position: 'relative',
        overflow: 'hidden',
        color: WHITE,
        pt: 10,
        pb: 6,
        mt: 'auto',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          // Subtle overlay to improve text readability on gradient
          background: 'rgba(0, 0, 0, 0.85)',
          zIndex: 0,
        }
      }}
    >
      {/* Gradient overlay elements for visual interest */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 212, 0, 0.15) 0%, rgba(255, 212, 0, 0) 70%)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -50,
          left: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 212, 0, 0.1) 0%, rgba(255, 212, 0, 0) 70%)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={5}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Box sx={{ mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <PrecisionManufacturingIcon sx={{ 
                    fontSize: '2.5rem', 
                    color: YELLOW,
                    filter: 'drop-shadow(0 0 8px rgba(255, 212, 0, 0.4))'
                  }} />
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 900, 
                      color: WHITE,
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}
                  >
                    Krishna Engineering
                  </Typography>
                </Stack>
                <Typography sx={{ 
                  lineHeight: 1.7, 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '1rem'
                }}>
                  Leading manufacturer of premium food kiosks, delivering excellence
                  through innovative design and superior craftsmanship since 2020.
                </Typography>
              </Box>

              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }} onClick={handleEmailClick}>
                  <EmailIcon sx={{ color: YELLOW }} />
                  <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    krishnaengineering641004@gmail.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon sx={{ color: YELLOW }} />
                  <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    +91 81226 95225
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                {socialButtons.map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <IconButton
                      onClick={social.onClick}
                      aria-label={social.label || `social-${index}`}
                      sx={{
                        color: YELLOW, 
                        bgcolor: 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 212, 0, 0.2)',
                        '&:hover': {
                          bgcolor: YELLOW,
                          color: BLACK,
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(255, 212, 0, 0.3)',
                        },
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Stack>

            </motion.div>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 800, 
                  mb: 3, 
                  color: YELLOW,
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              >
                Quick Links
              </Typography>
              <Stack spacing={1.5}>
                {quickLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      component={RouterLink}
                      to={link.path}
                      sx={{
                        color: 'rgba(255,255,255,0.85)',
                        textDecoration: 'none',
                        fontWeight: 500,
                        display: 'block',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          color: YELLOW,
                          textShadow: '0 0 8px rgba(255, 212, 0, 0.3)',
                        },
                      }}
                    >
                      {link.text}
                    </Link>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* Services */}
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 800, 
                  mb: 3, 
                  color: YELLOW,
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              >
                Our Services
              </Typography>
              <Stack spacing={1.5}>
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Typography
                      sx={{
                        color: 'rgba(255,255,255,0.85)',
                        fontWeight: 500,
                        transition: 'all 0.2s ease',
                        cursor: 'pointer',
                        '&:hover': { 
                          color: YELLOW,
                          textShadow: '0 0 8px rgba(255, 212, 0, 0.3)',
                        },
                      }}
                    >
                      {service}
                    </Typography>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 800, 
                  mb: 3, 
                  color: YELLOW,
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              >
                Stay Updated
              </Typography>
              <Typography sx={{ 
                mb: 3, 
                color: 'rgba(255,255,255,0.85)', 
                lineHeight: 1.6,
                fontWeight: 500 
              }}>
                Subscribe to our newsletter for the latest updates on products and innovations.
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 212, 0, 0.1)',
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'rgba(255, 212, 0, 0.3)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                  }
                }}
              >
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: YELLOW, 
                    fontWeight: 700,
                    textAlign: 'center'
                  }}
                >
                  Newsletter Subscription Coming Soon
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        <Divider sx={{ 
          my: 6, 
          borderColor: 'rgba(255, 212, 0, 0.2)',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: '25%',
            right: '25%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,212,0,0.5), transparent)',
          }
        }} />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 3,
              pt: 2,
            }}
          >
            <Typography sx={{ 
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 500 
            }}>
              © {new Date().getFullYear()} Krishna Engineering. All rights reserved.
            </Typography>
            <Stack direction="row" spacing={3}>
              {['Privacy Policy', 'Terms of Service'].map((item, index) => (
                <Link
                  key={index}
                  href={`/${item.toLowerCase().replace(/\s+/g, '')}`}
                  sx={{
                    color: 'rgba(255,255,255,0.85)',
                    textDecoration: 'none',
                    fontWeight: 500,
                    position: 'relative',
                    transition: 'all 0.2s ease',
                    '&:hover': { 
                      color: YELLOW,
                      '&::after': {
                        width: '100%',
                      }
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      width: 0,
                      height: '2px',
                      background: YELLOW,
                      transition: 'width 0.3s ease',
                    }
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>
        </motion.div>

        {/* Floating logo effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{
            position: 'absolute',
            bottom: 40,
            right: 40,
            fontSize: '8rem',
            color: YELLOW,
            fontWeight: 900,
            zIndex: 0,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          KE
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;