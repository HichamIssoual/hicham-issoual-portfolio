import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import './Navbar.css';
import profile from "../assets/profile.png";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    try {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error scrolling to section:', error);
    } finally {
      setMobileOpen(false);
    }
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar 
        position="fixed" 
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
        sx={{
          backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.95)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          boxShadow: isScrolled ? '0 2px 20px rgba(29, 109, 91, 0.1)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <Toolbar className="w-full flex justify-between items-center px-3 sm:px-4 py-2 min-h-[56px]" style={{width:'100%',justifyContent:'space-between',alignItems:'center'}}>
          <div className="flex items-center" style={{ gap: 12, flex: '0 1 auto' }}>
            {/* Logo image */}
            <IconButton
              onClick={() => scrollToSection('home')}
              sx={{ p: 0 }}
              aria-label="home">
              <img src={profile} alt="Logo" style={{ height: 34, width: 34, objectFit: 'cover', borderRadius: '100%' }} />
            </IconButton>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 lg:space-x-8" style={{flex: '1 1 auto', justifyContent: 'flex-end', marginLeft: 'auto'}}>
            {navItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-link ${activeSection === item.id ? 'nav-link-active' : ''}`}
                sx={{
                  color: activeSection === item.id ? '#1d6d5b' : '#ffffff',
                  fontWeight: activeSection === item.id ? 600 : 400,
                  textTransform: 'none',
                  fontSize: { xs: '0.95rem', lg: '1rem' },
                  '&:hover': {
                    color: '#1d6d5b',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                {item.name}
              </Button>
            ))}
          </div>
          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            aria-label="open navigation menu"
            aria-expanded={mobileOpen}
            edge="start"
            onClick={handleDrawerToggle}
            className="md:hidden" // ml-auto removed
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        aria-label="navigation menu"
        sx={{
          '& .MuiDrawer-paper': {
            backgroundColor: '#1a1a1a',
            borderLeft: '1px solid #1d6d5b',
            width: 250,
          },
        }}
      >
        <div className="flex justify-between items-center p-4">
          <Typography variant="h6" className="font-heading font-bold text-primary">
            Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle} sx={{ color: '#ffffff' }}>
            <CloseIcon />
          </IconButton>
        </div>
        
        <List>
          {navItems.map((item) => (
            <ListItem 
              key={item.id} 
              button 
              onClick={() => scrollToSection(item.id)}
              className={`${
                activeSection === item.id ? 'bg-primary bg-opacity-20' : ''
              }`}
            >
              <ListItemText 
                primary={item.name}
                sx={{
                  color: activeSection === item.id ? '#1d6d5b' : '#ffffff',
                  fontWeight: activeSection === item.id ? 600 : 400,
                }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
