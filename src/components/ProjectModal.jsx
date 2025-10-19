import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Chip } from '@mui/material';
import { Close, GitHub, Launch } from '@mui/icons-material';

const ProjectModal = ({ open, project, onClose }) => {
  if (!project) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={typeof window !== 'undefined' && window.innerWidth < 600}
      PaperProps={{
        sx: {
          backgroundColor: '#1d6d5b',
          border: '1px solid #1d6d5b',
          borderRadius: { xs: 0, sm: '16px' },
        },
      }}
      className='bg-primary/40 rounded-xl shadow-lg tracking-wide backdrop-blur-sm'
    >
      <DialogTitle className="flex justify-between items-center bg-primary/30 backdrop-blur-md rounded-t-2xl border-b border-secondary/40 px-6 py-4 shadow-md">
        <Typography variant="h4" className="font-heading font-bold text-secondary tracking-wide bg-primary px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
          {project.title}
        </Typography>

        <Button onClick={onClose} sx={{ color: '#E1D5B6' }}>
          <Close />
        </Button>
      </DialogTitle>

      <DialogContent className="bg-gradient-to-b from-[#fdfaf4] to-[#faf7f1] text-primary  p-4 sm:p-6 text-center" style={{marginLeft:'auto',marginRight:'auto'}}>
        <div className="mb-6" style={{marginLeft:'auto',marginRight:'auto',textAlign:'center'}}>
          <div className="flex flex-col items-center mb-4" style={{marginLeft:'auto',marginRight:'auto'}}>
            <Typography variant="h5" className="font-body text-primary font-medium ml-2">
              {project.category} Project
            </Typography>
          </div>

          <Typography variant="body1" className="font-body text-gray-700 leading-relaxed mb-6">
            {project.longDescription}
          </Typography>

          <Typography variant="h6" className="font-heading font-semibold text-lg mb-3 text-primary">
            Key Features:
          </Typography>
          <ul className="list-disc list-inside space-y-2 mb-4 sm:mb-6 text-center" style={{marginLeft:'auto',marginRight:'auto'}}>
            {project.features.map((feature, index) => (
              <li key={index} className="font-body text-gray-800">{feature}</li>
            ))}
          </ul>

          <Typography variant="h6" className="font-heading font-semibold text-lg mb-3 text-primary">
            Technologies Used:
          </Typography>
          <div className="flex flex-wrap gap-2 justify-center" style={{marginLeft:'auto',marginRight:'auto'}}>
            {project.technologies.map((tech, index) => (
              <Chip key={index} label={tech} className="bg-primary/10 text-primary border border-primary/40" sx={{ backgroundColor: 'rgba(29, 109, 91, 0.1)', color: '#1d6d5b', border: '1px solid rgba(29, 109, 91, 0.4)' }} />
            ))}
          </div>
        </div>
      </DialogContent>

      <DialogActions className="p-4 sm:p-6 backdrop-blur-sm rounded-b-2xl flex justify-end gap-3">
        <Button onClick={onClose} variant="outlined" sx={{ borderColor: '#A53C3C', color: '#A53C3C', '&:hover': { backgroundColor: '#A53C3C', color: '#ffffff' } }}>Close</Button>
        {project.github != '' &&
          <Button variant="contained" startIcon={<GitHub />} sx={{ backgroundColor: '#1d6d5b', '&:hover': { backgroundColor: '#0f4a3a' } }}>
            <a href={project.github} target="_blank" rel="noopener noreferrer">View Code</a>
          </Button>
        }
        {project.live != '' &&
          <Button variant="contained" startIcon={<Launch />} sx={{ backgroundColor: '#E1D5B6', '&:hover': { backgroundColor: '#D4C09F' } }}>
            <a href={project.live} target="_blank" rel="noopener noreferrer">Demo live</a>
          </Button>
        }
      </DialogActions>
    </Dialog>
  );
};

export default React.memo(ProjectModal);
