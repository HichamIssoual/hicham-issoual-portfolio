import React from 'react';
import { Typography, Box, Grid, Card, CardContent, Avatar } from '@mui/material';
import { Code, DesignServices, RocketLaunch, Lightbulb } from '@mui/icons-material';
import profile from '../assets/profile.png';

const About = () => {
  const aboutPoints = [
    {
      icon: <Code sx={{ fontSize: 40, color: '#1d6d5b' }} />,
      title: 'Front-End Development',
      description: 'A Front-End Developer builds the part of websites and apps that users see and interact with. They use HTML, CSS, and JavaScript to create engaging, responsive, and user-friendly interfaces, turning designs into functional web pages.'
    },
    {
      icon: <DesignServices sx={{ fontSize: 40, color: '#E1D5B6' }} />,
      title: 'Illustration Artist',
      description: 'An Illustration Artist creates visual art to bring ideas and stories to life. They use drawing and digital tools to make images for books, ads, websites, and more. Their work combines creativity and skill to communicate messages clearly and attractively.'
    },
    {
      icon: <Lightbulb sx={{ fontSize: 40, color: '#f6ad55' }} />,
      title: 'Problem Solving',
      description: 'Problem Solving is the ability to identify challenges, analyze situations, and find effective solutions. It involves creativity, critical thinking, and persistence to overcome obstacles and achieve goals efficiently.'
    }
  ];

  return (
    <section id="about" className="section min-h-screen py-16 md:py-20 px-3 sm:px-4" role="main" aria-label="About section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <Typography
            variant="h2"
            className="font-heading font-bold text-3xl md:text-5xl mb-4 md:mb-6 text-white"
          >
            About Me
          </Typography>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          <Typography
            variant="body1"
            className="font-body text-base md:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto leading-relaxed"
          >
            I'm a passionate developer with a love for creating digital experiences that make a difference.
          </Typography>
        </div>

        {/* Main Content */}
        <Grid container spacing={{ xs: 3, sm: 4, md: 6 }} className="mb-12 md:mb-16" justifyContent="center" alignItems="center">
          {/* Profile Image and Description */}
          <Grid item xs={12} md={6}>
            <Card
              className="h-full bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 card-center-mobile"
              sx={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #1d6d5b',
                borderRadius: '16px',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 20px 40px rgba(29, 109, 91, 0.2)',
                },
              }}
            >
              <CardContent className="p-6 sm:p-8 text-center">
                <Avatar
                  sx={{
                    width: { xs: 140, sm: 180, md: 200 },
                    height: { xs: 140, sm: 180, md: 200 },
                    mx: 'auto',
                    mb: 3,
                    bgcolor: '#1d6d5b',
                    fontSize: '4rem',
                    fontWeight: 'bold',
                  }}
                  src={profile}
                  alt="Hicham Issoual profile"
                  aria-label="Profile avatar"
                />

                <Typography
                  variant="h4"
                  className="font-heading font-semibold text-xl md:text-2xl mb-3 md:mb-4 text-white"
                >
                  Hicham Issoual
                </Typography>

                <Typography
                  variant="h6"
                  className="font-body text-base md:text-lg mb-4 md:mb-6 text-secondary"
                >
                  Design & Code Enthusiast
                </Typography>

                <Typography
                  variant="body1"
                  className="font-body text-gray-300 leading-relaxed mb-4 md:mb-6"
                >
                  I’m a Design & Code Enthusiast who loves turning ideas into digital experiences that are both beautiful and functional. My passion lies at the intersection of creativity and technology — where visual design meets clean, efficient code.
                </Typography>

                <Typography
                  variant="body1"
                  className="font-body text-gray-300 leading-relaxed"
                >
                  When I’m not designing or coding, you’ll probably find me sketching new ideas, experimenting with color palettes, or learning something new to sharpen my creative eye. I also enjoy exploring design trends and finding inspiration from art, nature, and everyday life.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Skills Overview */}
          <Grid item xs={12} md={6}>
            <Card
              className="h-full bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 card-center-mobile"
              sx={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #1d6d5b',
                borderRadius: '16px',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 20px 40px rgba(29, 109, 91, 0.2)',
                },
              }}
            >
              <CardContent className="p-6 sm:p-8">
                <Typography
                  variant="h4"
                  className="font-heading font-semibold text-xl md:text-2xl mb-4 md:mb-6 text-white"
                >
                  What I Do
                </Typography>

                <div className="space-y-5 md:space-y-6">
                  {aboutPoints.map((point, index) => (
                    <div key={index} className="flex items-start space-x-3 md:space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {point.icon}
                      </div>
                      <div>
                        <Typography
                          variant="h6"
                          className="font-heading font-semibold text-base md:text-lg mb-1 md:mb-2 text-white"
                        >
                          {point.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          className="font-body text-gray-300 leading-relaxed"
                        >
                          {point.description}
                        </Typography>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Stats Section */}
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} className="text-center" justifyContent="center" alignItems="center">
          <Grid item xs={6} md={3}>
            <Card
              className="bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 card-center-mobile"
              sx={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #1d6d5b',
                borderRadius: '12px',
                '&:hover': {
                  transform: 'translateY(-5px)',
                },
              }}
            >
              <CardContent className="p-4 md:p-6">
                <Typography
                  variant="h3"
                  className="font-heading font-bold text-2xl md:text-3xl text-primary mb-1 md:mb-2"
                >
                  16+
                </Typography>
                <Typography
                  variant="body2"
                  className="font-body text-gray-300"
                >
                  Projects Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} md={3}>
            <Card
              className="bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 card-center-mobile"
              sx={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #1d6d5b',
                borderRadius: '12px',
                '&:hover': {
                  transform: 'translateY(-5px)',
                },
              }}
            >
               <CardContent className="p-4 md:p-6">
                <Typography
                  variant="h3"
                  className="font-heading font-bold text-2xl md:text-3xl text-accent-teal mb-1 md:mb-2"
                >
                  6+
                </Typography>
                <Typography
                  variant="body2"
                  className="font-body text-gray-300"
                >
                  Technologies
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </section>
  );
};

export default About;
