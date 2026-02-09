import React, { useEffect, useState } from 'react';
import {
  Box, Container, Typography, Button, Stack, Grid, Card, Avatar, Chip, IconButton
} from '@mui/material';
import { motion, useAnimation, useScroll, useTransform } from 'framer-motion';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import StarIcon from '@mui/icons-material/Star';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
import config from "../config";

const Home = () => {
  const navigate = useNavigate();
  const controls = useAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [products, setProducts] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const { scrollY } = useScroll();

  // BRAND COLORS — no orange anywhere
  const YELLOW = '#FFD400';
  const BLACK = '#000000';
  const WHITE = '#FFFFFF';

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -50]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 360]);

  // FETCH PRODUCTS AND IMAGES FROM BACKEND
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/api/products`);
        const data = await response.json();

        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);

          const allImages = [];
          data.forEach(product => {
            if (product.images && Array.isArray(product.images) && product.images.length > 0) {
              product.images.forEach(image => {
                const imageUrl = `${config.API_BASE_URL}${image.url}`;
                allImages.push({
                  url: imageUrl,
                  alt: image.alt_text || product.title,
                  productName: product.title
                });
              });
            }
          });

          setProductImages(allImages);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    setMousePosition({ x, y });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const stats = [
    { icon: PeopleIcon, number: '200+', label: 'Happy Clients', color: BLACK },
    { icon: StarIcon, number: '4.95', label: 'Customer Rating', color: YELLOW },
    { icon: TrendingUpIcon, number: '5+', label: 'Years Experience', color: BLACK },
  ];

  // WhatsApp function (kept green)
  const handleWhatsAppClick = () => {
    const phoneNumber = "919600351903"; // change if needed
    const message = "Hi! I'm interested in your premium food kiosk manufacturing services. Please provide me with more details and a quote.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <Box onMouseMove={handleMouseMove} sx={{ background: WHITE }}>
      {/* HERO SECTION */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #ffffff 0%, #f7f7f7 100%)',
        }}
      >
        {/* MOVING IMAGES BACKGROUND (if any) */}
        {productImages.length > 0 && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 1,
              overflow: 'hidden',
            }}
          >
            <motion.div
              animate={{ x: ['0%', `-${100 / 2}%`] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '200%',
                display: 'flex',
                position: 'absolute',
                height: '100%',
                left: 0,
                top: 0,
              }}
            >
              {[...productImages, ...productImages].map((image, i) => (
                <Box key={i} sx={{ flex: `1 0 auto`, height: '100%' }}>
                  <img
                    src={image.url}
                    alt={image.alt}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'none',
                    }}
                  />
                </Box>
              ))}
            </motion.div>

            {/* subtle neutral overlay for readability — neutral dark (no orange) */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.10) 50%, rgba(0,0,0,0.06) 100%)',
                zIndex: 2,
              }}
            />
          </Box>
        )}

        {/* TEXT CONTENT */}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
          <motion.div variants={containerVariants} initial="hidden" animate={controls}>
            <Stack spacing={5} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <motion.div variants={itemVariants}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  sx={{ justifyContent: { xs: 'center', md: 'flex-start' }, mb: 2 }}
                >
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Chip
                      icon={<AutoAwesomeIcon sx={{ color: BLACK }} />}
                      label="Premium Manufacturing Since 2020"
                      sx={{
                        background: YELLOW,
                        color: BLACK,
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        py: 1.25,
                        px: 1,
                        height: 'auto',
                        boxShadow: `0 8px 24px rgba(0,0,0,0.08)`,
                        borderRadius: 2,
                      }}
                    />
                  </motion.div>
                </Stack>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="h1"
                  sx={{
                    color: WHITE,
                    maxWidth: { xs: '100%', md: '1000px' },
                    lineHeight: { xs: 1.2, md: 1.1 },
                    fontWeight: 900,
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    textShadow: `0 6px 18px rgba(0,0,0,0.08)`,
                  }}
                >
                  India's Leading Premium Food Kiosk Manufacturer
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
              <Typography
  variant="h5"
  sx={{
    color: WHITE,
    maxWidth: { xs: '100%', md: '700px' },
    lineHeight: 1.8,
    fontWeight: 600,
    fontSize: { xs: '1.1rem', md: '1.35rem' },
    backgroundColor: 'transparent',  // Set background to transparent
    padding: '18px 22px',
    borderRadius: '14px',
    backdropFilter: 'blur(6px)',  // Keep blur effect
    border: `1px solid ${YELLOW}33`, // Subtle yellow border with alpha
  }}
>
  Transforming food businesses with cutting-edge engineering, premium materials, and innovative designs. From concept to deployment - we make your vision reality.
</Typography>

              </motion.div>

              <motion.div variants={itemVariants}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { xs: 'stretch', sm: 'center' } }}>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<RocketLaunchIcon />}
                      onClick={() => navigate('/contact')}
                      sx={{
                        py: { xs: 2.2, md: 3 },
                        px: { xs: 4, md: 5 },
                        fontSize: { xs: '1.05rem', md: '1.15rem' },
                        fontWeight: 800,
                        minWidth: { xs: '100%', sm: 250 },
                        background: BLACK,
                        color: YELLOW,
                        boxShadow: `0 12px 32px rgba(0,0,0,0.10)`,
                        '&:hover': {
                          background: '#111',
                          transform: 'translateY(-4px)',
                          boxShadow: `0 16px 40px rgba(0,0,0,0.12)`,
                        },
                      }}
                    >
                      Get Premium Quote
                    </Button>
                  </motion.div>
                </Stack>
              </motion.div>
            </Stack>
          </motion.div>
        </Container>

        {/* FLOATING DECORATIVE ELEMENTS (YELLOW/BLACK only - no orange) */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -20 - i * 6, 0], rotate: [0, 180, 360], scale: [1, 1.12, 1] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: `${18 + i * 18}%`,
              right: `${8 + i * 12}%`,
              width: 28 + i * 14,
              height: 28 + i * 14,
              background: `linear-gradient(135deg, ${YELLOW} 0%, ${BLACK} 100%)`,
              borderRadius: i % 2 ? '50%' : '20%',
              pointerEvents: 'none',
              zIndex: 4,
              boxShadow: `0 10px 30px rgba(0,0,0,0.12)`,
            }}
          />
        ))}
      </Box>

      {/* STATS SECTION */}
      <Box sx={{ py: { xs: 8, md: 12 }, position: 'relative', overflow: 'hidden' }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Typography
              variant="h3"
              align="center"
              sx={{
                mb: 6,
                fontWeight: 800,
                background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Trusted by Industry Leaders
            </Typography>

            <Grid container spacing={4} justifyContent="center">
              {stats.map((stat, index) => (
                <Grid item xs={6} md={4} key={index}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.04, y: -8, transition: { duration: 0.28 } }}
                  >
                    <Card
                      elevation={0}
                      sx={{
                        textAlign: 'center',
                        p: { xs: 2, md: 4 },
                        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                        border: '2px solid',
                        borderColor: 'grey.100',
                        borderRadius: 4,
                        transition: 'all 0.35s ease',
                        cursor: 'pointer',
                        '&:hover': {
                          borderColor: stat.color === YELLOW ? YELLOW : BLACK,
                          boxShadow: `0 20px 40px ${stat.color === YELLOW ? `${YELLOW}20` : `rgba(0,0,0,0.12)`}`,
                          '& .stat-avatar': {
                            background: `linear-gradient(135deg, ${stat.color}, ${stat.color}CC)`,
                            transform: 'scale(1.06) rotate(3deg)',
                          },
                        },
                      }}
                    >
                      <Avatar
                        className="stat-avatar"
                        sx={{
                          width: { xs: 60, md: 80 },
                          height: { xs: 60, md: 80 },
                          mx: 'auto',
                          mb: 2,
                          background: 'linear-gradient(135deg, #f0f0f0, #e8e8e8)',
                          color: stat.color,
                          fontSize: { xs: '2rem', md: '2.5rem' },
                          transition: 'all 0.35s ease',
                        }}
                      >
                        <stat.icon />
                      </Avatar>

                      <Typography variant="h3" sx={{ fontWeight: 900, color: stat.color, mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
                        {stat.number}
                      </Typography>

                      <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600, fontSize: { xs: '1rem', md: '1.25rem' } }}>
                        {stat.label}
                      </Typography>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* WHY CHOOSE US */}
      <Box sx={{ py: { xs: 10, md: 15 }, position: 'relative', overflow: 'hidden' }}>
        <Box sx={{
          position: 'absolute',
          top: '20%',
          right: '-8%',
          width: { xs: 260, md: 520 },
          height: { xs: 260, md: 520 },
          background: `radial-gradient(circle, ${YELLOW}22 0%, transparent 70%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />

        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Typography
              variant="h2"
              align="center"
              sx={{
                mb: 2,
                fontWeight: 900,
                background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Why Krishna Engineering
            </Typography>

            <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: 600, mx: 'auto', fontWeight: 400 }}>
              Excellence in Every Detail
            </Typography>

            <Grid container spacing={4}>
              {[
                { title: '🏆 Premium Quality Materials', desc: 'Only the finest grades of steel, aluminum, and composite materials for maximum durability and aesthetic appeal.' },
                { title: '⚡ Lightning-Fast Deployment', desc: 'Streamlined manufacturing process ensures your kiosk is ready in record time without compromising quality.' },
                { title: '🎨 Custom Design Excellence', desc: 'Every kiosk is tailored to your brand identity with unlimited customization options and premium finishes.' },
                { title: '🛡️ Comprehensive Support', desc: 'Dedicated customer service and maintenance assistance for your complete peace of mind.' },
              ].map((item, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.15 }}>
                    <Card elevation={0} sx={{
                      p: { xs: 3, md: 4 },
                      height: '100%',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                      border: '2px solid',
                      borderColor: 'grey.100',
                      borderRadius: 3,
                      transition: 'all 0.35s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        borderColor: BLACK,
                        transform: 'translateY(-8px)',
                        boxShadow: `0 20px 40px ${YELLOW}18`,
                      },
                    }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.25rem', md: '1.45rem' } }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: '1.05rem' }}>
                        {item.desc}
                      </Typography>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* CTA SECTION */}
      <Box sx={{ py: { xs: 10, md: 15 }, position: 'relative', background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)', overflow: 'hidden' }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Stack spacing={6} alignItems="center" textAlign="center">
              <Typography variant="h2" sx={{ fontWeight: 900, maxWidth: 800, background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2 }}>
                Ready to Start Your Success Story?
              </Typography>

              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, lineHeight: 1.8, fontWeight: 400 }}>
                Join 200+ successful businesses who trusted Krishna Engineering to transform their vision into reality. Your premium kiosk awaits - let's build excellence together.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: 'center' }}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<WhatsAppIcon />}
                    onClick={handleWhatsAppClick}
                    sx={{
                      py: 2.4,
                      px: 5,
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      minWidth: { xs: '100%', sm: 250 },
                      background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                      boxShadow: '0 16px 40px rgba(37,211,102,0.22)',
                      color: WHITE,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #128C7E 0%, #075E54 100%)',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 20px 50px rgba(37,211,102,0.28)',
                      },
                    }}
                  >
                    Start Your Project Today
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/products')}
                    sx={{
                      py: 2.4,
                      px: 5,
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      minWidth: { xs: '100%', sm: 250 },
                      borderWidth: 3,
                      color: YELLOW,
                      borderColor: YELLOW,
                      '&:hover': {
                        backgroundColor: YELLOW,
                        color: BLACK,
                        transform: 'translateY(-3px)',
                        boxShadow: `0 16px 40px ${YELLOW}22`,
                      },
                    }}
                  >
                    Explore Our Products
                  </Button>
                </motion.div>
              </Stack>

              <Stack spacing={3} alignItems="center" sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ letterSpacing: 1, fontWeight: 700, color: BLACK, textTransform: 'uppercase' }}>
                  Get in connect with our
                </Typography>

                <Stack direction="row" spacing={3} justifyContent="center">
                  <IconButton
                    aria-label="YouTube"
                    component="a"
                    href="https://www.youtube.com/@Krishna_Carts"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      bgcolor: "#ff0000",
                      color: "#fff",
                      '&:hover': { bgcolor: "#d32f2f" },
                      borderRadius: 2,
                      width: 64,
                      height: 64,
                    }}
                  >
                    <YouTubeIcon sx={{ fontSize: 34 }} />
                  </IconButton>

                  <IconButton
                    aria-label="Facebook"
                    component="a"
                    href="https://www.facebook.com/share/17VFfSYP6C/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      bgcolor: "#1877f3",
                      color: "#fff",
                      '&:hover': { bgcolor: "#155db8" },
                      borderRadius: 2,
                      width: 64,
                      height: 64,
                    }}
                  >
                    <FacebookIcon sx={{ fontSize: 34 }} />
                  </IconButton>

                  <IconButton
                    aria-label="Instagram"
                    component="a"
                    href="https://www.instagram.com/krishna_engineering._/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      bgcolor: "#E1306C",
                      color: "#fff",
                      '&:hover': { bgcolor: "#c81b5a" },
                      borderRadius: 2,
                      width: 64,
                      height: 64,
                    }}
                  >
                    <InstagramIcon sx={{ fontSize: 34 }} />
                  </IconButton>
                </Stack>
              </Stack>

            </Stack>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
