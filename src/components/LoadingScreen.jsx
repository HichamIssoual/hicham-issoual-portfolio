import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';

const LoadingScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete && typeof onComplete === 'function') {
        onComplete();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <Box
      className="loading-screen"
      sx={{
        bgcolor: '#000000',
        color: '#ffffff',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
      }}
    >
      <Box className="text-center mx-auto" style={{marginLeft:'auto',marginRight:'auto'}}>
        <div className="loading-logo mb-8 mx-auto" style={{marginLeft:'auto',marginRight:'auto'}}></div>
        <Typography 
          variant="h4" 
          className="font-heading font-bold text-primary mb-4"
          sx={{ color: '#1d6d5b' }}
        >
          Hicham Issoual
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ color: '#E1D5B6' }}
          className="font-body"
        >
          Loading Portfolio...
        </Typography>
      </Box>
    </Box>
  );
};

export default LoadingScreen;
