import React from 'react';
import { 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions, 
  Button,
} from '@mui/material';
import { 
  Instagram, 
  LinkedIn, 
  Facebook, 
  Email,
} from '@mui/icons-material';

const Contact = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: <Instagram sx={{ fontSize: 40 }} />,
      url: 'https://instagram.com/hicham.issoual',
      color: '#E4405F',
      description: 'Follow me for behind-the-scenes content and daily updates'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedIn sx={{ fontSize: 40 }} />,
      url: 'https://linkedin.com/in/hicham-issoual',
      color: '#0077B5',
      description: 'Connect with me professionally and view my work'
    },
    {
      name: 'Facebook',
      icon: <Facebook sx={{ fontSize: 40 }} />,
      url: 'https://www.facebook.com/profile.php?id=61582087007321',
      color: '#1877F2',
      description: 'Stay updated with my latest projects and announcements'
    },
    {
      name: 'Email',
      icon: <Email sx={{ fontSize: 40 }} />,
      url: 'mailto:hichamissoual.one@gmail.com',
      color: '#1d6d5b',
      description: 'Get in touch for collaborations and project inquiries'
    }
  ];

  
  const handleSocialClick = (url) => {
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error opening social link:', error);
    }
  };

  return (
    <section id="contact" className="section min-h-screen py-16 md:py-20 px-3 sm:px-4" role="main" aria-label="Contact section">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center justify-center mb-8 md:mb-10">
          <Typography 
            variant="h2" 
            className="font-heading font-bold text-3xl md:text-5xl mb-4 md:mb-6 text-white"
          >
            Get In Touch
          </Typography>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          <Typography 
            variant="body1" 
            className="font-body text-center text-base md:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto leading-relaxed"
          >
            I'm always interested in new opportunities and exciting projects. 
            Let's connect and create something amazing together!
          </Typography>
        </div>

        {/* Social Media Cards */}
        <div className="mb-8 md:mb-10">
          <Typography 
            variant="h3" 
            className="font-heading font-semibold text-xl md:text-2xl text-center text-white"
          >
            Connect With Me
          </Typography>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          <Grid container spacing={{ xs: 3, sm: 4, md: 6 }} justifyContent="center" alignItems="center">
            {socialLinks.map((social, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card 
                  className="contact-card h-full bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer card-center-mobile"
                  onClick={() => handleSocialClick(social.url)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSocialClick(social.url);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Visit ${social.name} profile`}
                  sx={{
                    backgroundColor: '#2a2a2a',
                    border: '1px solid #1d6d5b',
                    borderRadius: '16px',
                    '&:hover': {
                      transform: 'translateY(-10px) scale(1.02)',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                      borderColor: social.color,
                    },
                    '&:focus': {
                      outline: '2px solid #1d6d5b',
                      outlineOffset: '2px',
                    },
                  }}
                >
                  <CardContent className="p-6 sm:p-8 card-center-mobile" style={{alignItems:'center',display:'flex',flexDirection:'column',marginLeft:'auto',marginRight:'auto'}}>
                    <div 
                      className="flex justify-center mb-4"
                      style={{ color: social.color }}
                    >
                      <span className="block sm:hidden" style={{ lineHeight: 0 }}>
                        {React.cloneElement(social.icon, { sx: { fontSize: 32 } })}
                      </span>
                      <span className="hidden sm:block" style={{ lineHeight: 0 }}>
                        {social.icon}
                      </span>
                    </div>
                    
                    <Typography 
                      variant="h5" 
                      className="font-heading font-semibold text-lg md:text-xl mb-2 md:mb-3 text-white"
                    >
                      {social.name}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      className="font-body text-gray-300 leading-relaxed"
                    >
                      {social.description}
                    </Typography>
                  </CardContent>
                  
                  <CardActions className="justify-center pb-4 sm:pb-6 card-center-mobile" style={{marginLeft:'auto',marginRight:'auto'}}>
                    <Button
                      variant="contained"
                      className="text-white font-medium"
                      sx={{
                        backgroundColor: social.color,
                        '&:hover': {
                          backgroundColor: social.color,
                          filter: 'brightness(0.9)',
                        },
                      }}
                    >
                      Visit Profile
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </div>

        {/* Call to Action */}
        <div className="text-center mx-auto" style={{maxWidth:'510px',marginLeft:'auto',marginRight:'auto'}}>
          <Card 
            className="bg-gradient-to-r from-primary to-secondary border-0 card-center-mobile"
            sx={{
              background: 'linear-gradient(135deg, #1d6d5b, #E1D5B6)',
              borderRadius: '20px',
            }}
          >
            <CardContent className="p-8 md:p-12 card-center-mobile" style={{alignItems:'center',display:'flex',flexDirection:'column',marginLeft:'auto',marginRight:'auto'}}>
              <Typography 
                variant="h3" 
                className="font-heading font-bold text-2xl md:text-3xl mb-3 md:mb-4 text-white"
              >
                Ready to Start Your Project?
              </Typography>
              
              <Typography 
                variant="body1" 
                className="font-body text-base md:text-lg mb-6 md:mb-8 text-white opacity-90"
              >
                Let's discuss your ideas and bring them to life with modern web technologies.
              </Typography>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center card-center-mobile" style={{justifyContent:'center',alignItems:'center',marginLeft:'auto',marginRight:'auto'}}>
                <Button
                  variant="contained"
                  size="medium"
                  startIcon={<Email />}
                  onClick={() => {
                    try {
                      window.open(socialLinks[3].url, '_blank');
                    } catch (error) {
                      console.error('Error opening email:', error);
                    }
                  }}
                  className="bg-white text-primary hover:bg-gray-100 font-medium"
                  sx={{
                    backgroundColor: '#ffffff',
                    color: '#1d6d5b',
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                    },
                  }}
                >
                  Send Email
                </Button>
                
                <Button
                  variant="outlined"
                  size="medium"
                  startIcon={<LinkedIn />}
                  onClick={() => {
                    try {
                      window.open(socialLinks[1].url, '_blank');
                    } catch (error) {
                      console.error('Error opening LinkedIn:', error);
                    }
                  }}
                  className="border-white text-white hover:bg-white hover:text-primary font-medium"
                  sx={{
                    borderColor: '#ffffff',
                    color: '#ffffff',
                    '&:hover': {
                      backgroundColor: '#ffffff',
                      color: '#1d6d5b',
                    },
                  }}
                >
                  LinkedIn
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
