
import React, { memo } from 'react';
import { Typography, Grid, Card, CardContent, Chip } from '@mui/material';
import {Web, Handyman, FormatShapesSharp } from '@mui/icons-material';
// Brand logos from react-icons (Simple Icons)
import { SiReact, SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiAdobeillustrator, SiGit, SiGithub } from 'react-icons/si';
import { VscVscode } from "react-icons/vsc";
const Skills = memo(() => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Web sx={{ fontSize: 40, color: '#1d6d5b' }} />,
      skills: [
        { name: 'React.js', icon: <SiReact size={20} color="#61DAFB" /> },
        { name: 'JavaScript', icon: <SiJavascript size={20} color="#F0DB4F" /> },
        { name: 'HTML5', icon: <SiHtml5 size={20} color="#E34C26" /> },
        { name: 'CSS3', icon: <SiCss3 size={20} color="#264de4" /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss size={20} color="#38B2AC" /> },
      ]
    },
    {
      title: 'Graphic Design',
      icon: <FormatShapesSharp sx={{ fontSize: 40, color: '#E1D5B6' }} />,
      skills: [
        { name: 'Adobe Illustrator', icon: <SiAdobeillustrator size={20} color="#FF9900" /> },
      ]
    },
    {
      title: 'Tools & Others',
      icon: <Handyman sx={{ fontSize: 40, color: '#f6ad55' }} />,
      skills: [
        { name: 'VS Code', icon: <VscVscode size={20} color="#007ACC" /> },
        { name: 'Git', icon: <SiGit size={20} color="#F05032" /> },
        { name: 'GitHub', icon: <SiGithub size={20} color="#181717" /> },
      ]
    }
  ];
  const additionalSkills = [
    'Responsive Design', 'Front-end Development',
    'Code Review',
    'Problem Solving', 'Continuous Learning',
    'Time Management'
  ];
  return (
    <section id="skills" className="section min-h-screen py-16 md:py-20 px-3 sm:px-4" role="main" aria-label="Skills section">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <Typography
            variant="h2"
            className="font-heading font-bold text-3xl md:text-5xl mb-4 md:mb-6 text-white"
          >
            Skills & Technologies
          </Typography>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          <Typography
            variant="body1"
            className="font-body text-base md:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto leading-relaxed"
          >
            Here are the technologies and tools I work with to bring ideas to life.
          </Typography>
        </div>

        {/* Skills Grid */}
        <Grid container spacing={{ xs: 3, sm: 4, md: 6 }}>
          {skillCategories.map((category, categoryIndex) => (
            <Grid item xs={12} md={6} key={categoryIndex}>
              <Card
                className="h-full bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 card-center-mobile"
                sx={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #1d6d5b',
                  borderRadius: { xs: '12px', md: '16px' },
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 20px 40px rgba(29, 109, 91, 0.2)',
                  },
                }}
              >
                <CardContent className="p-6 sm:p-8 card-center-mobile" style={{alignItems:'center',display:'flex',flexDirection:'column'}}>
                  {/* Category Header */}
                  <div className="flex items-center mb-4 md:mb-6">
                    <div className="mr-4">
                      {category.icon}
                    </div>
                    <Typography
                      variant="h4"
                      className="font-heading font-semibold text-lg md:text-xl text-white"
                    >
                      {category.title}
                    </Typography>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <Chip
                        key={skillIndex}
                        icon={skill.icon}
                        label={skill.name}
                        variant="outlined"
                        sx={{
                          color: '#e6f6f0',
                          borderColor: 'rgba(255,255,255,0.06)',
                          backgroundColor: 'rgba(255,255,255,0.02)',
                        }}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Additional Skills */}
        <div className="mt-16">
          <Typography
            variant="h3"
            className="font-heading font-semibold text-xl md:text-2xl text-center text-white"
          >
            Additional Skills
          </Typography>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6">
            {additionalSkills.map((skill, index) => (
              <Card
                key={index}
                className="bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 card-center-mobile"
                sx={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #1d6d5b',
                  borderRadius: '20px',
                  '&:hover': {
                    transform: { md: 'scale(1.05)' },
                    boxShadow: '0 10px 20px rgba(29, 109, 91, 0.2)',
                  },
                }}
                style={{alignItems:'center',display:'flex',flexDirection:'column'}}
              >
                <CardContent className="px-3 py-2 md:px-4 card-center-mobile" style={{alignItems:'center',display:'flex',flexDirection:'column'}}>
                  <Typography
                    variant="body2"
                    className="font-body text-gray-200 font-medium"
                  >
                    {skill}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

Skills.displayName = 'Skills';

export default Skills;
