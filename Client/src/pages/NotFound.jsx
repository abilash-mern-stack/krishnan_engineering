import React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import BuildIcon from '@mui/icons-material/Build';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const NotFound = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: `
          radial-gradient(ellipse at 20% 80%, rgba(255,111,0,0.1) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(93,64,55,0.1) 0%, transparent 50%),
          linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)
        `,
      }}
    >
      {/* Floating Background Elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          variants={floatingVariants}
          animate="animate"
          style={{
            position: 'absolute',
            top: `${10 + i * 10}%`,
            left: `${5 + i * 12}%`,
            width: 20 + i * 5,
            height: 20 + i * 5,
            background: `linear-gradient(45deg, ${i % 2 ? '#FF6F0020' : '#5D403720'}, transparent)`,
            borderRadius: i % 2 ? '50%' : '20%',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}

      <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* 404 Number Animation */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '8rem', md: '12rem' },
                fontWeight: 900,
                background: 'linear-gradient(135deg, #FF6F00 0%, #5D4037 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 0.8,
                mb: 2,
                textShadow: '0 0 30px rgba(255,111,0,0.3)',
              }}
            >
              404
            </Typography>
          </motion.div>

          {/* Error Message */}
          <motion.div variants={itemVariants}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: 'text.primary',
                fontSize: { xs: '2rem', md: '3rem' }
              }}
            >
              Oops! Page Under Construction
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                mb: 5,
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.7,
                fontSize: { xs: '1.1rem', md: '1.3rem' }
              }}
            >
              It looks like our engineers are still crafting this page to perfection! 
              Just like our premium kiosks, we want every detail to be flawless.
            </Typography>
          </motion.div>

          {/* Animated Icon */}
          <motion.div
            variants={itemVariants}
            animate={{
              rotate: [0, 15, -15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <BuildIcon
              sx={{
                fontSize: { xs: '4rem', md: '6rem' },
                color: 'primary.main',
                mb: 4,
                filter: 'drop-shadow(0 4px 8px rgba(255,111,0,0.3))',
              }}
            />
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={3}
              sx={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<HomeIcon />}
                  onClick={() => navigate('/')}
                  sx={{
                    py: 2,
                    px: 4,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    minWidth: { xs: '100%', sm: 200 },
                    background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)',
                    boxShadow: '0 8px 24px rgba(255,111,0,0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #E65100 0%, #BF360C 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 32px rgba(255,111,0,0.5)',
                    },
                  }}
                >
                  Back to Home
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={() => navigate('/products')}
                  sx={{
                    py: 2,
                    px: 4,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    minWidth: { xs: '100%', sm: 200 },
                    borderWidth: 2,
                    color: 'secondary.main',
                    borderColor: 'secondary.main',
                    '&:hover': {
                      borderWidth: 2,
                      transform: 'translateY(-2px)',
                      backgroundColor: 'secondary.main',
                      color: 'white',
                      boxShadow: '0 8px 24px rgba(93,64,55,0.3)',
                    },
                  }}
                >
                  Explore Products
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="text"
                  size="large"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate(-1)}
                  sx={{
                    py: 2,
                    px: 4,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    minWidth: { xs: '100%', sm: 200 },
                    color: 'text.secondary',
                    '&:hover': {
                      backgroundColor: 'grey.100',
                      color: 'primary.main',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Go Back
                </Button>
              </motion.div>
            </Stack>
          </motion.div>

          {/* Fun Stats */}
          <motion.div
            variants={itemVariants}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <Box
              sx={{
                mt: 8,
                p: 4,
                borderRadius: 4,
                background: 'linear-gradient(145deg, rgba(255,255,255,0.7) 0%, rgba(248,249,250,0.7) 100%)',
                border: '1px solid',
                borderColor: 'grey.200',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                💡 Did you know?
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                While you're here, our team has probably completed another premium kiosk installation somewhere in India! 
                We've successfully delivered <strong>500+ projects</strong> across <strong>15+ states</strong>.
              </Typography>
            </Box>
          </motion.div>

          {/* Contact Prompt */}
          <motion.div variants={itemVariants}>
            <Box sx={{ mt: 6 }}>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Need immediate assistance? Our team is here to help!
              </Typography>
              <Button
                variant="text"
                onClick={() => navigate('/contact')}
                sx={{
                  color: 'primary.main',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: 'transparent',
                    transform: 'scale(1.05)',
                  },
                }}
              >
                Contact Us → 
              </Button>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default NotFound;
