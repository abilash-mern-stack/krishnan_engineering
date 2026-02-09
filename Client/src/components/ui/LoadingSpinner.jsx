import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

// Brand-safe colors
const YELLOW = '#FFD400';
const BLACK = '#000000';

const LoadingSpinner = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: BLACK, // solid black background for high contrast
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        zIndex: 9999,
      }}
    >
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{
          duration: 1.2,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'loop',
        }}
        style={{
          width: 80,
          height: 80,
          border: `4px solid rgba(255,255,255,0.12)`,
          borderTop: `4px solid ${YELLOW}`, // brand yellow accent
          borderRadius: '50%',
          marginBottom: 20,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, textAlign: 'center', mb: 1 }}>
          Krishna Engineering
        </Typography>
        <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.85)', textAlign: 'center' }}>
          Food Business Kiosk Manufacturing
        </Typography>
      </motion.div>

      <Box sx={{ mt: 3, height: 8, width: 220, borderRadius: 2, overflow: 'hidden', background: 'rgba(255,255,255,0.06)', mt: 4 }}>
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
          style={{
            width: '50%',
            height: '100%',
            background: YELLOW,
          }}
        />
      </Box>
    </Box>
  );
};

export default LoadingSpinner;
