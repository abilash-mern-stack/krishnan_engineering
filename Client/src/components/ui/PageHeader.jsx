import React from 'react';
import { Box, Container, Typography, Breadcrumbs, Link } from '@mui/material';
import { motion } from 'framer-motion';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// Brand colors — no orange anywhere
const YELLOW = '#FFD400';
const BLACK = '#000000';
const NEUTRAL_BG = 'linear-gradient(135deg, rgba(255,212,0,0.04) 0%, rgba(0,0,0,0.02) 100%)';

const PageHeader = ({
  title,
  subtitle,
  // default uses a very subtle yellow tint (won't produce orange)
  background = NEUTRAL_BG,
  showBreadcrumbs = true
}) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const getBreadcrumbName = (path) => {
    const names = {
      about: 'About Us',
      products: 'Our Products',
      portfolio: 'Portfolio',
      contact: 'Contact Us',
    };
    return names[path] || path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <Box
      sx={{
        pt: { xs: 12, md: 15 },
        pb: { xs: 6, md: 8 },
        background,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* decorative soft yellow glow (very subtle, not orange) */}
      <Box
        sx={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(255,212,0,0.06) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {showBreadcrumbs && (
            <Breadcrumbs
              aria-label="breadcrumb"
              separator={<NavigateNextIcon fontSize="small" />}
              sx={{ mb: 2 }}
            >
              <Link
                component={RouterLink}
                to="/"
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  '&:hover': { color: YELLOW },
                }}
              >
                Home
              </Link>

              {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                return last ? (
                  <Typography key={to} sx={{ fontWeight: 600, color: BLACK }}>
                    {getBreadcrumbName(value)}
                  </Typography>
                ) : (
                  <Link
                    component={RouterLink}
                    to={to}
                    key={to}
                    sx={{
                      color: 'text.secondary',
                      textDecoration: 'none',
                      '&:hover': { color: YELLOW },
                    }}
                  >
                    {getBreadcrumbName(value)}
                  </Link>
                );
              })}
            </Breadcrumbs>
          )}

          {/* Title uses a black -> yellow gradient (brand-safe) */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 900,
              mb: 2,
              background: `linear-gradient(90deg, ${BLACK}, ${YELLOW})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {title}
          </Typography>

          {subtitle && (
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, lineHeight: 1.7 }}>
              {subtitle}
            </Typography>
          )}
        </motion.div>
      </Container>
    </Box>
  );
};

export default PageHeader;
