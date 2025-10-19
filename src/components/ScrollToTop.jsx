import React, { useState, useEffect } from 'react';
import { Fab, Tooltip } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    try {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } catch (error) {
      console.error('Error scrolling to top:', error);
    }
  };

  return (
    <>
      {isVisible && (
        <Tooltip title="Scroll to top" placement="left">
          <Fab
            className="scroll-to-top fixed bottom-8 right-8 z-50 bg-primary hover:bg-primary-dark text-white"
            onClick={scrollToTop}
            sx={{
              backgroundColor: '#1d6d5b',
              '&:hover': {
                backgroundColor: '#0f4a3a',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <KeyboardArrowUp />
          </Fab>
        </Tooltip>
      )}
    </>
  );
};

export default ScrollToTop;
