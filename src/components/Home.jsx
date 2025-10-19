import React from 'react';
import { Typography, Button, Box } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';

const Home = () => {
  const scrollToAbout = () => {
    try {
      const element = document.getElementById('about');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error scrolling to about section:', error);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-3" role="banner" aria-label="Home section">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

      {/* Animated Background Circles */}
      <div className="hidden sm:block absolute top-20 left-10 w-24 h-24 md:w-32 md:h-32 bg-primary bg-opacity-10 rounded-full animate-pulse"></div>
      <div className="hidden sm:block absolute bottom-20 right-10 w-36 h-36 md:w-48 md:h-48 bg-secondary bg-opacity-10 rounded-full animate-pulse delay-1000"></div>
      <div className="hidden sm:block absolute top-1/2 left-1/4 w-16 h-16 md:w-24 md:h-24 bg-accent-teal bg-opacity-10 rounded-full animate-pulse delay-500"></div>

      {/* Main Content */}
      <div className="text-center z-10 px-3 sm:px-4 max-w-3xl md:max-w-4xl mx-auto" style={{marginLeft:'auto',marginRight:'auto'}}>
        <Typography
          variant="h1"
          className="hero-name font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-4 md:mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
        >
          Hi, I'm Hicham
        </Typography>

        <Typography
          variant="h2"
          className="hero-tagline font-heading font-semibold text-xl md:text-3xl lg:text-4xl mb-6 md:mb-8 text-secondary"
        >
          Design & Code Enthusiast
        </Typography>

        <Typography
          variant="body1"
          className="hero-description font-body text-base md:text-xl mb-8 md:mb-12 text-gray-300 max-w-xl md:max-w-2xl mx-auto leading-relaxed"
        >
          CMC Infographie Prepresse Student And Building Visual Ideas and Digital Solutions
        </Typography>

        <div className="flex flex-col mt-8 md:mt-10 sm:flex-row gap-3 sm:gap-4 justify-center items-center mx-auto" style={{justifyContent:'center',alignItems:'center',marginLeft:'auto',marginRight:'auto'}}>
          <Button
            variant="contained"
            size="medium"
            onClick={scrollToAbout}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            sx={{
              backgroundColor: '#1d6d5b',
              '&:hover': {
                backgroundColor: '#0f4a3a',
                transform: 'scale(1.05)',
              },
            }}
          >
            Learn More
          </Button>

          <Button
            variant="outlined"
            size="medium"
            onClick={() => {
              try {
                const element = document.getElementById('projects');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              } catch (error) {
                console.error('Error scrolling to projects section:', error);
              }
            }}
            className="border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            sx={{
              borderColor: '#1d6d5b',
              color: '#1d6d5b',
              '&:hover': {
                backgroundColor: '#1d6d5b',
                color: '#ffffff',
                transform: 'scale(1.05)',
              },
            }}
          >
            View Projects
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Box
        className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={scrollToAbout}
      >
        <KeyboardArrowDown
          sx={{
            fontSize: 32,
            color: '#1d6d5b',
            transition: 'all 0.3s ease',
            '&:hover': {
              color: '#E1D5B6',
              transform: 'scale(1.2)',
            }
          }}
        />
      </Box>
    </section>
  );
};

export default Home;
