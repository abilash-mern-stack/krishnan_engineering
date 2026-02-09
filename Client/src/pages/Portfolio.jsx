import React, { useState } from 'react';
import { 
  Box, Container, Typography, Card, Grid, Chip, Stack, 
  Dialog, DialogContent, IconButton, Button, Divider
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BusinessIcon from '@mui/icons-material/Business';
import CloseIcon from '@mui/icons-material/Close';
import LaunchIcon from '@mui/icons-material/Launch';
import { useNavigate } from 'react-router-dom';

const Portfolio = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const categories = ['All', 'Coffee', 'Street Food', 'Juice Bar', 'Ice Cream', 'QSR', 'Bakery'];

  const portfolioItems = [
    {
      id: 1,
      title: 'Urban Coffee Paradise',
      client: 'Brew & Bean Co.',
      location: 'Mumbai Central Station',
      year: '2024',
      category: 'Coffee',
      value: '₹4,50,000',
      duration: '45 days',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800',
      images: [
        'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800',
        'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
      ],
      description: 'Premium coffee kiosk with modern aesthetics and efficient workflow design for high-traffic railway station.',
      fullDescription: 'This flagship coffee kiosk was designed for Mumbai\'s busiest railway station, serving over 1000+ customers daily. The design incorporates premium stainless steel finishes, integrated POS system, and optimized workflow for rapid service. Features include temperature-controlled storage, professional espresso station, and custom LED branding.',
      features: ['High-traffic design', 'Premium materials', 'Integrated POS', 'Custom branding'],
      challenges: 'Space constraints in busy railway station required innovative vertical storage solutions.',
      solution: 'Designed a compact yet efficient layout with multi-level storage and quick-access ingredient systems.',
      results: '40% increase in daily sales and 95% customer satisfaction rating.',
      testimonial: 'Krishna Engineering transformed our vision into reality. The kiosk has exceeded all expectations!',
      clientName: 'Rajesh Kumar, Owner',
    },
    {
      id: 2,
      title: 'Beachside Taco Fiesta',
      client: 'Ocean Breeze Foods',
      location: 'Calangute Beach, Goa',
      year: '2024',
      category: 'Street Food',
      value: '₹3,20,000',
      duration: '35 days',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800',
      images: [
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800',
        'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800',
        'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800',
      ],
      description: 'Weather-resistant taco stand with vibrant design and mobile capabilities for beachside operations.',
      fullDescription: 'Located on one of Goa\'s most popular beaches, this taco stand needed to withstand coastal weather while maintaining vibrant appeal. The mobile design allows repositioning based on crowd patterns and weather conditions.',
      features: ['Weather resistant', 'Mobile design', 'Vibrant aesthetics', 'Easy maintenance'],
      challenges: 'Extreme coastal weather conditions and sand exposure required special materials and sealing.',
      solution: 'Used marine-grade aluminum and special weather sealing with drainage systems.',
      results: '60% revenue increase during peak season with zero weather-related downtime.',
      testimonial: 'Perfect for our beach location. Withstands everything nature throws at it!',
      clientName: 'Maria D\'Souza, Manager',
    },
    {
      id: 3,
      title: 'Metro Health Junction',
      client: 'Green Life Beverages',
      location: 'Connaught Place, Delhi',
      year: '2023',
      category: 'Juice Bar',
      value: '₹5,80,000',
      duration: '50 days',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800',
      images: [
        'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800',
        'https://images.unsplash.com/photo-1570197788417-0e82375b9371?w=800',
        'https://images.unsplash.com/photo-1600422436442-81c78499c750?w=800',
      ],
      description: 'Health-focused smoothie bar with refrigeration and bright, clean aesthetics for premium location.',
      fullDescription: 'Strategically positioned in Delhi\'s premier shopping district, this juice bar caters to health-conscious urbanites. Features advanced refrigeration systems, ingredient display areas, and premium lighting.',
      features: ['Advanced refrigeration', 'Premium location', 'Health-focused design', 'LED lighting'],
      challenges: 'Premium location demanded exceptional aesthetics while maintaining operational efficiency.',
      solution: 'Integrated luxury materials with functional design and energy-efficient systems.',
      results: 'Became the area\'s most popular juice destination with 300+ daily customers.',
      testimonial: 'The design perfectly captures our health-focused brand identity!',
      clientName: 'Dr. Priya Singh, Founder',
    },
    {
      id: 4,
      title: 'Mall Sweet Dreams',
      client: 'Frozen Delights Ltd.',
      location: 'Phoenix Mall, Chennai',
      year: '2023',
      category: 'Ice Cream',
      value: '₹6,50,000',
      duration: '60 days',
      image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=800',
      images: [
        'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=800',
        'https://images.unsplash.com/photo-1570197788417-0e82375b9371?w=800',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800',
      ],
      description: 'Temperature-controlled ice cream parlor with attractive display units for premium mall location.',
      fullDescription: 'This premium ice cream parlor in Chennai\'s largest mall required sophisticated temperature control and attractive product displays. Features 12-flavor capacity with individual temperature zones.',
      features: ['Temperature zones', 'Display freezers', 'Premium location', 'High capacity'],
      challenges: 'Maintaining optimal temperatures while creating attractive displays in a busy mall environment.',
      solution: 'Advanced cooling systems with energy-efficient design and attractive LED displays.',
      results: 'Highest-grossing ice cream outlet in the mall with exceptional product quality.',
      testimonial: 'Our ice cream has never looked or tasted better!',
      clientName: 'Suresh Raman, Regional Manager',
    },
    {
      id: 5,
      title: 'Campus Quick Bites',
      client: 'TechPark Foods',
      location: 'Electronic City, Bangalore',
      year: '2024',
      category: 'QSR',
      value: '₹8,20,000',
      duration: '70 days',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
      images: [
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
        'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800',
        'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800',
      ],
      description: 'All-in-one quick service restaurant pod with brand customization for tech campus.',
      fullDescription: 'Designed for Bangalore\'s largest tech campus, this QSR pod serves 500+ employees daily. Features complete kitchen integration, multiple payment options, and rapid service capabilities.',
      features: ['Complete kitchen', 'High throughput', 'Tech integration', 'Multiple payments'],
      challenges: 'Serving large volumes quickly while maintaining food quality and safety standards.',
      solution: 'Streamlined kitchen layout with automated systems and quality monitoring.',
      results: 'Reduced average service time by 60% while maintaining 4.8/5 quality rating.',
      testimonial: 'Perfectly engineered for our high-volume requirements!',
      clientName: 'Amit Sharma, Facility Manager',
    },
    {
      id: 6,
      title: 'Heritage Artisan Corner',
      client: 'Traditional Treats',
      location: 'Park Street, Kolkata',
      year: '2023',
      category: 'Bakery',
      value: '₹4,80,000',
      duration: '55 days',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
      images: [
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
        'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800',
      ],
      description: 'Traditional bakery counter with modern functionality and warm design for heritage location.',
      fullDescription: 'Located in Kolkata\'s cultural heart, this bakery combines traditional Bengali aesthetics with modern functionality. Features heated displays for fresh items and storage for ingredients.',
      features: ['Traditional aesthetics', 'Modern functionality', 'Heated displays', 'Heritage design'],
      challenges: 'Balancing modern efficiency with traditional cultural aesthetics in heritage location.',
      solution: 'Custom woodwork combined with modern equipment, respecting local architectural style.',
      results: 'Became a cultural landmark while increasing sales by 80%.',
      testimonial: 'Beautifully captures the essence of old Kolkata!',
      clientName: 'Biplab Chatterjee, Owner',
    },
  ];

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95,
      transition: { duration: 0.3 },
    },
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  return (
    <Box>
      <PageHeader
        title="Success Stories & Portfolio"
        subtitle="Explore our diverse portfolio of completed projects across India, showcasing innovation, quality, and customer satisfaction in every deployment."
      />

      {/* STATS SECTION */}
      <Box sx={{ py: 8, background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { number: '500+', label: 'Projects Completed', color: '#FF6F00' },
              { number: '200+', label: 'Happy Clients', color: '#5D4037' },
              { number: '15+', label: 'States Covered', color: '#FF6F00' },
              { number: '99%', label: 'Success Rate', color: '#5D4037' },
            ].map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography 
                      variant="h2" 
                      sx={{ 
                        fontWeight: 900, 
                        color: stat.color, 
                        mb: 1,
                        fontSize: { xs: '2.5rem', md: '3rem' }
                      }}
                    >
                      {stat.number}
                    </Typography>
                    <Typography 
                      variant="h6" 
                      color="text.secondary" 
                      sx={{ fontWeight: 600 }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CATEGORY FILTERS */}
      <Box sx={{ py: 6 }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography 
              variant="h4" 
              align="center" 
              sx={{ 
                mb: 4, 
                fontWeight: 800,
                background: 'linear-gradient(135deg, #5D4037 0%, #FF6F00 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Browse by Category
            </Typography>
            <Stack 
              direction="row" 
              spacing={2} 
              sx={{ 
                justifyContent: 'center', 
                flexWrap: 'wrap', 
                gap: 2, 
                mb: 6 
              }}
            >
              {categories.map((category) => (
                <motion.div
                  key={category}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Chip
                    label={category}
                    onClick={() => setActiveCategory(category)}
                    sx={{
                      px: 3,
                      py: 1.5,
                      fontWeight: 700,
                      fontSize: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backgroundColor: activeCategory === category ? 'primary.main' : 'grey.100',
                      color: activeCategory === category ? 'white' : 'text.primary',
                      '&:hover': {
                        backgroundColor: activeCategory === category ? 'primary.dark' : 'grey.200',
                        transform: 'translateY(-2px)',
                        boxShadow: activeCategory === category 
                          ? '0 8px 24px rgba(255,111,0,0.3)' 
                          : '0 4px 12px rgba(0,0,0,0.1)',
                      },
                    }}
                  />
                </motion.div>
              ))}
            </Stack>
          </motion.div>
        </Container>
      </Box>

      {/* PORTFOLIO GRID */}
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container maxWidth="lg">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={activeCategory}
          >
            <Grid container spacing={4}>
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <Grid item xs={12} md={6} lg={4} key={item.id}>
                    <motion.div
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card
                        onClick={() => handleProjectClick(item)}
                        sx={{
                          height: '100%',
                          cursor: 'pointer',
                          overflow: 'hidden',
                          borderRadius: 4,
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          border: '1px solid',
                          borderColor: 'grey.200',
                          '&:hover': {
                            boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                            borderColor: 'primary.main',
                            '& .project-image': {
                              transform: 'scale(1.1)',
                            },
                            '& .project-overlay': {
                              opacity: 1,
                            },
                          },
                        }}
                      >
                        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                          <Box
                            component="img"
                            src={item.image}
                            alt={item.title}
                            className="project-image"
                            sx={{
                              width: '100%',
                              height: 280,
                              objectFit: 'cover',
                              transition: 'transform 0.4s ease',
                            }}
                          />
                          
                          {/* Category badge */}
                          <Chip
                            label={item.category}
                            sx={{
                              position: 'absolute',
                              top: 16,
                              left: 16,
                              backgroundColor: 'primary.main',
                              color: 'white',
                              fontWeight: 600,
                              fontSize: '0.85rem',
                            }}
                          />

                          {/* Value badge */}
                          <Chip
                            label={item.value}
                            sx={{
                              position: 'absolute',
                              top: 16,
                              right: 16,
                              backgroundColor: 'rgba(255,255,255,0.9)',
                              color: 'primary.main',
                              fontWeight: 700,
                              fontSize: '0.85rem',
                            }}
                          />

                          {/* Overlay */}
                          <Box
                            className="project-overlay"
                            sx={{
                              position: 'absolute',
                              bottom: 0,
                              left: 0,
                              right: 0,
                              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                              color: 'white',
                              p: 3,
                              opacity: 0,
                              transition: 'opacity 0.3s ease',
                            }}
                          >
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                              {item.title}
                            </Typography>
                            <Stack direction="row" spacing={2} sx={{ mb: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LocationOnIcon sx={{ fontSize: '1rem' }} />
                                <Typography variant="body2">{item.location}</Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <CalendarTodayIcon sx={{ fontSize: '1rem' }} />
                                <Typography variant="body2">{item.year}</Typography>
                              </Box>
                            </Stack>
                          </Box>
                        </Box>

                        <Box sx={{ p: 3 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                            {item.title}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <BusinessIcon sx={{ color: 'primary.main', fontSize: '1.25rem' }} />
                            <Typography variant="body2" color="text.secondary">
                              {item.client}
                            </Typography>
                          </Box>

                          <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                            {item.description}
                          </Typography>

                          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                            {item.features.slice(0, 2).map((feature, idx) => (
                              <Chip
                                key={idx}
                                label={feature}
                                size="small"
                                sx={{
                                  backgroundColor: 'secondary.main',
                                  color: 'white',
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                }}
                              />
                            ))}
                            <Chip
                              label="View More"
                              size="small"
                              variant="outlined"
                              sx={{
                                borderColor: 'primary.main',
                                color: 'primary.main',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                            />
                          </Stack>
                        </Box>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </AnimatePresence>
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* PROJECT DETAIL DIALOG */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            maxHeight: '90vh',
          },
        }}
      >
        {selectedProject && (
          <DialogContent sx={{ p: 0 }}>
            {/* Hero Section */}
            <Box sx={{ position: 'relative' }}>
              <Box
                component="img"
                src={selectedProject.image}
                alt={selectedProject.title}
                sx={{ width: '100%', height: 300, objectFit: 'cover' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(45deg, rgba(0,0,0,0.6), rgba(0,0,0,0.3))',
                  display: 'flex',
                  alignItems: 'flex-end',
                  p: 4,
                }}
              >
                <Box>
                  <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, mb: 1 }}>
                    {selectedProject.title}
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    {selectedProject.client} • {selectedProject.location}
                  </Typography>
                </Box>
              </Box>
              <IconButton
                onClick={() => setDialogOpen(false)}
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  color: 'white',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Content */}
            <Box sx={{ p: 4 }}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    Project Overview
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                    {selectedProject.fullDescription}
                  </Typography>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Challenge & Solution
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    <strong>Challenge:</strong> {selectedProject.challenges}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    <strong>Solution:</strong> {selectedProject.solution}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    <strong>Results:</strong> {selectedProject.results}
                  </Typography>

                  <Box
                    sx={{
                      p: 3,
                      background: 'linear-gradient(145deg, #f8f9fa 0%, #e9ecef 100%)',
                      borderRadius: 3,
                      borderLeft: '4px solid',
                      borderColor: 'primary.main',
                    }}
                  >
                    <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 1 }}>
                      "{selectedProject.testimonial}"
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      - {selectedProject.clientName}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Box
                    sx={{
                      p: 3,
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                      borderRadius: 3,
                      border: '1px solid',
                      borderColor: 'grey.200',
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Project Details
                    </Typography>
                    
                    <Stack spacing={2} sx={{ mb: 3 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">Client</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>{selectedProject.client}</Typography>
                      </Box>
                      <Divider />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Location</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>{selectedProject.location}</Typography>
                      </Box>
                      <Divider />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Year</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>{selectedProject.year}</Typography>
                      </Box>
                      <Divider />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Project Value</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          {selectedProject.value}
                        </Typography>
                      </Box>
                      <Divider />
                      <Box>
                        <Typography variant="body2" color="text.secondary">Duration</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>{selectedProject.duration}</Typography>
                      </Box>
                    </Stack>

                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
                      Key Features
                    </Typography>
                    <Stack spacing={1} sx={{ mb: 3 }}>
                      {selectedProject.features.map((feature, idx) => (
                        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              backgroundColor: 'primary.main',
                            }}
                          />
                          <Typography variant="body2">{feature}</Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Stack spacing={2}>
                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<LaunchIcon />}
                        onClick={() => {
                          setDialogOpen(false);
                          navigate('/contact');
                        }}
                        sx={{
                          py: 1.5,
                          fontWeight: 700,
                          background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)',
                        }}
                      >
                        Start Similar Project
                      </Button>
                      <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => {
                          setDialogOpen(false);
                          navigate('/contact');
                        }}
                        sx={{
                          py: 1.5,
                          fontWeight: 700,
                          borderWidth: 2,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Get Consultation
                      </Button>
                    </Stack>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </DialogContent>
        )}
      </Dialog>

      {/* CTA SECTION */}
      <Box 
        sx={{ 
          py: { xs: 10, md: 15 },
          background: 'linear-gradient(135deg, rgba(255,111,0,0.08) 0%, rgba(93,64,55,0.08) 100%)',
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Typography 
              variant="h3" 
              sx={{ 
                mb: 3,
                fontWeight: 900,
                background: 'linear-gradient(135deg, #FF6F00 0%, #5D4037 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Ready to Join Our Success Stories?
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ mb: 4, lineHeight: 1.8 }}
            >
              Let's create the next amazing project together. Your success story starts with a single conversation.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/contact')}
              sx={{
                py: 2.5,
                px: 5,
                fontSize: '1.2rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #FF6F00 0%, #E65100 100%)',
                boxShadow: '0 12px 32px rgba(255,111,0,0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #E65100 0%, #BF360C 100%)',
                  transform: 'translateY(-4px)',
                  boxShadow: '0 16px 40px rgba(255,111,0,0.5)',
                },
              }}
            >
              Start Your Project Today
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Portfolio;
