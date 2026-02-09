import React, { useRef, useEffect, useState } from 'react';
import {
  Box, Container, Grid, Typography, Paper, Stack, Avatar,
  LinearProgress, Card, CardContent, Divider
} from '@mui/material';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import EngineeringIcon from '@mui/icons-material/Engineering';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupIcon from '@mui/icons-material/Group';
import BusinessIcon from '@mui/icons-material/Business';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import VerifiedIcon from '@mui/icons-material/Verified';
import img1 from "../assets/images/beach.jpeg";
import img2 from "../assets/images/cartoon-image-food-stand-with-red-white.jpg";
import img3 from "../assets/images/food-kiosk-wheeled-stand-cartoon-local-market-383425334.webp";
import img4 from "../assets/images/360_F_108337602_DCQzu5eZ4wk906p1AlyOFrZhDww4yFs1.jpg";
import img5 from "../assets/images/truck.jpg";

// Brand colors — NO ORANGE anywhere
const YELLOW = '#FFD400';
const BLACK = '#000000';
const WHITE = '#FFFFFF';
const NEUTRAL_LIGHT = '#f8f9fa';
const GREY_BORDER = 'rgba(0,0,0,0.08)';

const InteractiveCarousel = ({ images, height = 400 }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const rafRef = useRef(null);
  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const velocityRef = useRef(0); // px per ms
  const BASE_SPEED = 0.06; // px per ms (auto scroll speed when idle)

  itemRefs.current = [];

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const setInitial = () => {
      const half = Math.floor(track.scrollWidth / 2);
      container.scrollLeft = half / 2;
    };
    requestAnimationFrame(setInitial);

    let last = performance.now();
    const loop = (t) => {
      const dt = t - last;
      last = t;

      if (!isDraggingRef.current && !isHoveringRef.current) {
        const move = BASE_SPEED * dt + velocityRef.current * dt;
        container.scrollLeft += move;
        velocityRef.current *= 0.95;
        if (Math.abs(velocityRef.current) < 0.0005) velocityRef.current = 0;

        const halfWidth = track.scrollWidth / 2;
        if (container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += halfWidth;
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [images]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.style.touchAction = 'pan-y';
    container.style.cursor = 'grab';

    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let lastTime = 0;

    const onPointerDown = (e) => {
      isDraggingRef.current = true;
      try { container.setPointerCapture(e.pointerId); } catch (err) {}
      container.style.cursor = 'grabbing';
      startX = e.clientX;
      startScroll = container.scrollLeft;
      lastX = startX;
      lastTime = performance.now();
      velocityRef.current = 0;
      e.preventDefault();
    };

    const onPointerMove = (e) => {
      const x = e.clientX;
      if (isDraggingRef.current) {
        const dx = x - startX;
        container.scrollLeft = startScroll - dx;
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocityRef.current = (lastX - x) / dt;
        lastX = x;
        lastTime = now;
      }
      applyAttraction(x);
    };

    const onPointerUp = (e) => {
      isDraggingRef.current = false;
      try { container.releasePointerCapture(e.pointerId); } catch (err) {}
      container.style.cursor = 'grab';
      velocityRef.current *= 18;
    };

    const onEnter = () => { isHoveringRef.current = true; };
    const onLeave = () => { isHoveringRef.current = false; resetAttraction(); };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);

    return () => {
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const applyAttraction = (clientX) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const maxDist = rect.width * 0.6;

    itemRefs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const itemCenter = (r.left + r.right) / 2 - rect.left;
      const dist = Math.abs(itemCenter - x);
      const t = Math.max(0, 1 - dist / maxDist);
      const scale = 1 + 0.18 * t;
      const lift = -12 * t;
      const rotate = (itemCenter - x) / rect.width * 6 * t;
      el.style.transform = `translateY(${lift}px) scale(${scale}) rotate(${rotate}deg)`;
      el.style.transition = 'transform 0.18s cubic-bezier(.2,.8,.2,1)';
      el.style.zIndex = Math.floor(100 * t);
    });
  };

  const resetAttraction = () => {
    itemRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.transition = 'transform 0.4s cubic-bezier(.2,.8,.2,1)';
      el.style.zIndex = '';
    });
  };

  const containerStyles = {
    position: 'relative',
    height: { xs: '280px', md: `${height}px` },
    overflow: 'hidden',
    borderRadius: 4,
    border: '1px solid',
    borderColor: GREY_BORDER,
    background: `linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 100%)`,
    p: 2,
  };

  const trackStyles = {
    display: 'flex',
    gap: 2,
    alignItems: 'center',
    height: '100%',
  };

  const itemStyles = {
    flex: '0 0 auto',
    width: { xs: 220, md: 300 },
    height: '100%',
    borderRadius: 3,
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
    transition: 'box-shadow 0.3s, transform 0.3s',
    cursor: 'pointer',
    '&:hover': { boxShadow: '0 14px 44px rgba(0,0,0,0.10)' },
  };

  return (
    <Box ref={containerRef} sx={containerStyles}>
      <Box ref={trackRef} sx={trackStyles}>
        {[...images, ...images].map((image, index) => (
          <Box
            key={`${image.id}-${index}`}
            ref={(el) => (itemRefs.current[index] = el)}
            sx={itemStyles}
          >
            <img
              src={image.image}
              alt={image.alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </Box>
        ))}
      </Box>

      {/* soft fade overlays */}
      <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, pointerEvents: 'none', background: 'linear-gradient(to right, rgba(255,255,255,0.9), transparent)' }} />
      <Box sx={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, pointerEvents: 'none', background: 'linear-gradient(to left, rgba(255,255,255,0.9), transparent)' }} />
    </Box>
  );
};

// ------------------- About Component (updated colors) -------------------
const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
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

  // features & colors updated to brand-safe values
  const features = [
    {
      icon: <EngineeringIcon />,
      title: 'Expert Engineering',
      description: 'Cutting-edge design with precision engineering and advanced manufacturing techniques for food carts, kiosks, and food trucks.',
      color: BLACK,
    },
    {
      icon: <SecurityIcon />,
      title: 'Quality Assurance',
      description: 'ISO 9001:2015 certified processes ensuring the highest standards of quality and reliability across all our products.',
      color: YELLOW,
    },
    {
      icon: <SpeedIcon />,
      title: 'Rapid Deployment',
      description: 'Streamlined processes for faster project completion without compromising on excellence in food carts and kiosks.',
      color: BLACK,
    },
  ];

  const skills = [
    { name: 'Custom Design & Engineering', level: 95 },
    { name: 'Manufacturing Excellence', level: 98 },
    { name: 'Project Management', level: 92 },
    { name: 'Quality Control', level: 99 },
    { name: 'Customer Satisfaction', level: 96 },
    { name: 'Innovation & R&D', level: 94 },
  ];

  const teamStats = [
    { icon: <GroupIcon />, number: '10+', label: 'Expert Engineers', color: YELLOW },
    { icon: <BusinessIcon />, number: '15+', label: 'Years Combined Experience', color: BLACK },
    { icon: <TrendingUpIcon />, number: '99%', label: 'Project Success Rate', color: YELLOW },
    { icon: <VerifiedIcon />, number: '200+', label: 'Satisfied Clients', color: BLACK },
  ];

  const milestones = [
    {
      year: '2020',
      event: 'Krishna Engineering Founded',
      description: 'Started with a vision to revolutionize food kiosk, food cart, and food truck manufacturing with innovative designs and premium quality.',
    },
    {
      year: '2021',
      event: '50+ Food Cart Projects Completed',
      description: 'Successfully completed over 50 premium food cart projects across various locations, establishing our reputation for excellence.',
    },
    {
      year: '2022',
      event: '10+ Premium Kiosks Delivered',
      description: 'Successfully completed and delivered more than 10 high-quality premium kiosks with cutting-edge design and functionality.',
    },
    {
      year: '2023',
      event: '10+ Premium Food Trucks Completed',
      description: 'Successfully built and delivered over 10 premium food trucks tailored to client needs with advanced mobile kitchen solutions.',
    },
    {
      year: '2024',
      event: 'Industry Leadership & Production Expansion',
      description: 'Achieved industry leadership through smart kiosk innovations, advanced food cart designs, and scaled-up production capabilities.',
    },
  ];

  const companyImages = [
    { id: 1, alt: 'Beach food stand', image: img1 },
    { id: 2, alt: 'Food stand cartoon', image: img2 },
    { id: 3, alt: 'Food kiosk cartoon', image: img3 },
    { id: 4, alt: 'Food truck', image: img4 },
    { id: 5, alt: 'Food truck side view', image: img5 },
  ];

  return (
    <Box>
      <PageHeader
        title="About Krishna Engineering"
        subtitle="Pioneering excellence in food kiosk, food cart, and food truck manufacturing with innovation, quality, and unmatched expertise since 2020."
      />

      {/* COMPANY STORY */}
      <Box sx={{ py: { xs: 8, md: 15 } }}>
        <Container maxWidth="lg">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <Grid container spacing={6} alignItems="center">
              {/* Left: Story */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Typography variant="overline" sx={{ color: YELLOW, fontWeight: 800, letterSpacing: 2, fontSize: '0.9rem' }}>
                    Our Story
                  </Typography>

                  <Typography variant="h3" sx={{
                    mt: 1,
                    mb: 3,
                    fontWeight: 800,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    Crafting Dreams into Reality
                  </Typography>

                  <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8, fontSize: '1.1rem' }}>
                    Founded in 2020 with a revolutionary vision, Krishna Engineering emerged from a simple belief:
                    every food entrepreneur deserves a food cart, kiosk, or food truck that's not just functional, but extraordinary.
                    What started as a small workshop has now become India's premier food kiosk, food cart, and food truck manufacturing powerhouse.
                  </Typography>

                  <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8, fontSize: '1.1rem' }}>
                    Our journey began when our founders, experienced engineers with a passion for innovation,
                    recognized the gap between ordinary mobile food solutions and the premium quality that
                    modern food businesses truly needed. Today, we're proud to be the trusted partner
                    of over 500 successful food entrepreneurs across India.
                  </Typography>

                  <Typography variant="body1" sx={{ lineHeight: 1.8, fontSize: '1.1rem', fontWeight: 500 }}>
                    Every food cart, kiosk, and food truck we create tells a story of dreams realized, businesses transformed,
                    and communities served. This is more than manufacturing – this is craftsmanship with purpose.
                  </Typography>
                </motion.div>
              </Grid>

              {/* Right: Carousel + Mission/Vision */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <InteractiveCarousel images={companyImages} height={380} />

                  <Paper elevation={0} sx={{
                    mt: 4,
                    p: 4,
                    background: `linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 100%)`,
                    border: '1px solid',
                    borderColor: GREY_BORDER,
                    borderRadius: 5,
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    <Box sx={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      background: `radial-gradient(circle, ${YELLOW}22 0%, transparent 70%)`,
                      filter: 'blur(22px)',
                    }} />

                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, position: 'relative', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                      Our Mission
                    </Typography>
                    <Typography sx={{ mb: 4, lineHeight: 1.8, fontSize: '1.1rem', position: 'relative' }}>
                      To revolutionize the mobile food industry by delivering innovative, sustainable,
                      and premium-quality food carts, kiosks, and food trucks that empower entrepreneurs and elevate customer experiences.
                    </Typography>

                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, position: 'relative', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                      Our Vision
                    </Typography>
                    <Typography sx={{ lineHeight: 1.8, fontSize: '1.1rem', position: 'relative' }}>
                      To become the global leader in food cart, kiosk, and food truck manufacturing through continuous innovation,
                      exceptional craftsmanship, and unwavering commitment to customer success.
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* FEATURES */}
      <Box sx={{ py: { xs: 8, md: 15 }, background: `linear-gradient(180deg, ${NEUTRAL_LIGHT} 0%, ${WHITE} 50%, ${NEUTRAL_LIGHT} 100%)` }}>
        <Container maxWidth="lg">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography variant="overline" sx={{ color: YELLOW, fontWeight: 800, letterSpacing: 2, fontSize: '0.9rem' }}>
                What Sets Us Apart
              </Typography>
              <Typography variant="h3" sx={{
                mt: 1,
                mb: 3,
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Excellence in Every Aspect
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.7, fontSize: { xs: '1rem', sm: '1.25rem' }, px: { xs: 2, sm: 0 } }}>
                Our commitment to perfection is reflected in every process, from initial design concepts to final installation and beyond.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <motion.div variants={itemVariants}>
                    <Card elevation={0} sx={{
                      height: '100%',
                      textAlign: 'center',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                      border: '1px solid',
                      borderColor: GREY_BORDER,
                      borderRadius: 4,
                      transition: 'all 0.35s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-10px) scale(1.02)',
                        boxShadow: `0 18px 40px ${feature.color}15`,
                        borderColor: feature.color,
                        '& .feature-avatar': {
                          background: `linear-gradient(135deg, ${feature.color}, ${feature.color}CC)`,
                          color: WHITE,
                          transform: 'scale(1.15) rotate(8deg)',
                        },
                      },
                    }}>
                      <CardContent sx={{ p: 4 }}>
                        <Avatar className="feature-avatar" sx={{
                          width: 80, height: 80, mx: 'auto', mb: 3,
                          background: 'linear-gradient(135deg, #f0f0f0, #e8e8e8)',
                          color: feature.color, fontSize: '2.5rem',
                          transition: 'all 0.35s ease'
                        }}>
                          {feature.icon}
                        </Avatar>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>{feature.title}</Typography>
                        <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>{feature.description}</Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* SKILLS & TEAM STATS */}
      <Box sx={{ py: { xs: 8, md: 15 } }}>
        <Container maxWidth="lg">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Typography variant="h3" sx={{
                    mb: 3,
                    fontWeight: 800,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    Our Expertise & Capabilities
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, fontSize: '1.1rem' }}>
                    Our team combines decades of experience with cutting-edge technology to deliver exceptional results in food cart, kiosk, and food truck manufacturing. Here's how we excel in every aspect:
                  </Typography>

                  <Stack spacing={3}>
                    {skills.map((skill, index) => (
                      <motion.div key={index} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                        <Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{skill.name}</Typography>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: YELLOW }}>{skill.level}%</Typography>
                          </Box>
                          <LinearProgress variant="determinate" value={skill.level} sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: 'rgba(0,0,0,0.06)',
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 4,
                              background: index % 2 ? `linear-gradient(90deg, ${BLACK}, ${YELLOW})` : `linear-gradient(90deg, ${YELLOW}, ${BLACK})`
                            }
                          }} />
                        </Box>
                      </motion.div>
                    ))}
                  </Stack>
                </motion.div>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 2, sm: 3 } }}>
                  {teamStats.map((stat, index) => (
                    <Box key={index} sx={{ width: { xs: 'calc(50% - 8px)', sm: 'calc(50% - 12px)' }, minWidth: { xs: '140px', sm: '160px' } }}>
                      <motion.div variants={itemVariants} whileHover={{ scale: 1.05, rotate: 2, transition: { duration: 0.3 } }} style={{ height: '100%' }}>
                        <Paper elevation={0} sx={{
                          p: { xs: 2.5, sm: 3 },
                          textAlign: 'center',
                          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                          border: '1px solid',
                          borderColor: GREY_BORDER,
                          borderRadius: 4,
                          transition: 'all 0.3s ease',
                          cursor: 'pointer',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          '&:hover': {
                            borderColor: stat.color,
                            boxShadow: `0 12px 32px ${stat.color}20`
                          }
                        }}>
                          <Avatar sx={{ width: { xs: 50, sm: 60 }, height: { xs: 50, sm: 60 }, mx: 'auto', mb: 2, backgroundColor: stat.color, fontSize: { xs: '1.5rem', sm: '1.8rem' } }}>
                            {stat.icon}
                          </Avatar>
                          <Typography variant="h4" sx={{ fontWeight: 900, color: stat.color, mb: 1, fontSize: { xs: '1.8rem', sm: '2.125rem' } }}>
                            {stat.number}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.875rem' }, textAlign: 'center', lineHeight: 1.2 }}>
                            {stat.label}
                          </Typography>
                        </Paper>
                      </motion.div>
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* TIMELINE */}
      <Box sx={{ py: { xs: 8, md: 15 }, background: `linear-gradient(180deg, ${NEUTRAL_LIGHT} 0%, ${WHITE} 50%, ${NEUTRAL_LIGHT} 100%)` }}>
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography variant="h3" sx={{ mb: 3, fontWeight: 800, fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }, background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Our Journey of Excellence
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.7, fontSize: { xs: '1rem', sm: '1.25rem' }, px: { xs: 2, sm: 0 } }}>
                From humble beginnings to industry leadership - the milestones that define our growth story.
              </Typography>
            </Box>

            <Box sx={{ position: 'relative' }}>
              {/* Timeline line (black -> yellow) */}
              <Box sx={{
                position: 'absolute',
                left: { xs: 20, md: '50%' },
                top: 0,
                bottom: 0,
                width: 4,
                background: `linear-gradient(180deg, ${BLACK}, ${YELLOW})`,
                borderRadius: 2,
                transform: { md: 'translateX(-50%)' },
              }} />

              {milestones.map((milestone, index) => (
                <Box key={index} sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mb: 6,
                  flexDirection: { xs: 'row', md: index % 2 === 0 ? 'row-reverse' : 'row' },
                  position: 'relative'
                }}>
                  <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} style={{
                    flex: 1,
                    marginLeft: window.innerWidth < 960 ? 48 : (index % 2 === 1 ? 32 : 0),
                    marginRight: window.innerWidth < 960 ? 0 : (index % 2 === 0 ? 32 : 0),
                    maxWidth: window.innerWidth < 960 ? 'none' : '45%'
                  }}>
                    <Paper elevation={0} sx={{
                      p: { xs: 3, sm: 4 },
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                      border: '1px solid',
                      borderColor: GREY_BORDER,
                      borderRadius: 4,
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
                        borderColor: YELLOW,
                      },
                    }}>
                      <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: YELLOW, fontSize: { xs: '1.8rem', sm: '2.125rem' } }}>
                        {milestone.year}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                        {milestone.event}
                      </Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {milestone.description}
                      </Typography>
                    </Paper>
                  </motion.div>

                  {/* timeline dot */}
                  <Box sx={{
                    position: 'absolute',
                    left: { xs: 12, md: '50%' },
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: index % 2 === 0 ? YELLOW : BLACK,
                    transform: { md: 'translateX(-50%)' },
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    border: '4px solid white',
                    zIndex: 2,
                  }} />
                </Box>
              ))}
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
