import React, { useState, useMemo, useCallback, Suspense } from 'react';
import {
	Typography,
	Grid,
	Card,
	CardContent,
	CardMedia,
	CardActions,
	Button,
	Chip,
	Box,
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions
} from '@mui/material';
import {
	GitHub,
	Launch,
	Close,
	Code,
	DesignServices,
	PhoneIphone
} from '@mui/icons-material';
import cartApp from "../assets/projects/cartApp.png";
import brainwave from "../assets/projects/brainwave.png";
import dashboard from "../assets/projects/dashboard.png";
import weatherApp from "../assets/projects/weatherApp.png";
import tasky from "../assets/projects/tasky.png";

const ProjectModal = React.lazy(() => import('./ProjectModal'));

const Projects = () => {
	const [selectedProject, setSelectedProject] = useState(null);
	const [open, setOpen] = useState(false);

	const projects = useMemo(() => [
		{
			id: 1,
			title: 'Cart App',
			description: 'A very simple front-end shopping cart that uses a fake API for product data and demonstrates add/remove/quantity features.',
			longDescription: 'This lightweight Cart App is a frontend-only project that fetches products from a fake API (e.g. Fake Store API) and implements core cart functionality: add to cart, update quantities, remove items, State is kept simple It is meant to be minimal and easy to extend.',
			image: cartApp,
			technologies: ['React', 'Fake Store API', 'redux toolkit', 'Bootstrap', 'Css', 'Vite'],
			category: 'Frontend',
			github: 'https://github.com/HichamIssoual/cartApp-with-React.git',
			live: 'https://issoual-cart-app.surge.sh',
			features: [
				'Fetch products from a fake API',
				'Add & remove items to cart',
				'Adjust item quantities',
				'Cart total and item counts',
			]
		},
		{
			id: 2,
			title: 'Brainwave - landing page',
			description: 'A modern website developed using React.js and Tailwind CSS that exemplifies the principles of contemporary UI and UX design.',
			longDescription: 'The Brainwave project is a prime example of applying modern design principles in UI and UX. It features a sleek design, smooth animations, and a refined user experience that sets a high standard for quality—serving as both a reference and inspiration for future modern web applications and websites.',
			image: brainwave,
			technologies: ['React.js', 'Tailwind CSS', 'Vite'],
			category: 'Frontend',
			github: 'https://github.com/HichamIssoual/Brainwave.git',
			live: 'https://brainwave-issoual.surge.sh/',
			features: [
				'Sleek and modern UI design',
				'Smooth animations and refined UX',
				'Practical application of modern design principles',
				'A reference and inspiration for future web projects',
			]
		},
		{
			id: 3,
			title: 'Dashboard UI',
			description: 'A static dashboard interface built entirely with HTML and CSS, focused on layout, structure, and clean visual hierarchy.',
			longDescription: 'The Dashboard UI project showcases a responsive and organized admin dashboard built using only HTML and CSS. It highlights front-end layout skills such as grid systems, and visual consistency. This project focuses purely on design and front-end presentation, without any JavaScript functionality, serving as a foundation for future dynamic dashboards.',
			image: dashboard,
			technologies: ['HTML', 'CSS'],
			category: 'Frontend',
			github: 'https://github.com/HichamIssoual/Template-Six.git',
			live: 'https://hichamissoual.github.io/Template-Six/',
			features: [
				'Built entirely with HTML and CSS',
				'Responsive and clean layout design',
				'Organized sections for analytics and user data',
				'Focus on grid systems',
			]
		},
		{
			id: 4,
			title: 'Weather App',
			description: 'A simple and responsive weather application that displays real-time weather information for any city using a public Weather API.',
			longDescription: 'The Weather App allows users to search for any city and instantly view up-to-date weather details such as temperature, humidity, and wind speed. Built with HTML, CSS, and JavaScript, this project demonstrates API integration, responsive design, and interactive UI elements. It focuses on delivering accurate weather data through a clean and user-friendly interface.',
			image: weatherApp,
			technologies: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
			category: 'Frontend',
			github: 'https://github.com/HichamIssoual/Weather-App',
			live: 'https://hichamissoual.github.io/Weather-App/',
			features: [
				'Search for weather by city name',
				'Real-time weather data updates',
				'Displays temperature, humidity, and wind speed',
				'Built with HTML, CSS, and JavaScript',
				'Clean and responsive user interface',
			]
		},
		{
			id: 5,
			title: 'Tasky - Task Management with Kanban View',
			description: 'A modern task management web app featuring a Kanban-style board for organizing tasks by status, built with React and Redux Toolkit.',
			longDescription: 'Tasky is a responsive and interactive task management application that allows to create, update, and organize their tasks visually using a Kanban board layout and list view layout. Built with React, Tailwind CSS, Redux Toolkit, and JSON Server, and react-beatiful-dnd, it demonstrates state management, component reusability, The app provides an intuitive interface to enhance productivity and workflow organization.',
			image: tasky,
			technologies: ['React', 'Tailwind CSS', 'Redux Toolkit', 'JSON Server'],
			category: 'Frontend',
			github: 'https://github.com/HichamIssoual/Tasky.git',
			live: '',
			features: [
				'Kanban-style task board for visual management',
				'Add, edit, and delete tasks dynamically',
				'Add, and delete Columns dynamically of Kanban board',
				'State management with Redux Toolkit',
				'Backend simulation using JSON Serve only GRUDS',
			]
		}
	], []);

	const handleProjectClick = useCallback((project) => {
		setSelectedProject(project);
		setOpen(true);
	}, []);

	const handleClose = useCallback(() => {
		setOpen(false);
		setSelectedProject(null);
	}, []);

	const getCategoryIcon = (category) => {
		switch (category) {
			case 'Full Stack':
				return <Code sx={{ fontSize: 20, color: '#1d6d5b' }} />;
			case 'Frontend':
				return <DesignServices sx={{ fontSize: 20, color: '#E1D5B6' }} />;
			case 'Mobile':
				return <PhoneIphone sx={{ fontSize: 20, color: '#4fd1c7' }} />;
			default:
				return <Code sx={{ fontSize: 20, color: '#1d6d5b' }} />;
		}
	};

	return (
    <section id="projects" className="section min-h-screen py-16 md:py-20 px-3 sm:px-4" role="main" aria-label="Projects section">
			<div className="max-w-7xl mx-auto">
				{/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <Typography variant="h2" className="font-heading font-bold text-3xl md:text-5xl mb-4 md:mb-6 text-white">Featured Projects</Typography>
					<div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          <Typography variant="body1" className="font-body text-base md:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto leading-relaxed">Here are some of my recent projects that showcase my skills and experience.</Typography>
				</div>

				{/* Projects Grid */}
        <Grid container spacing={{ xs: 3, sm: 4, md: 6 }} justifyContent="center" alignItems="center">
					{projects.map((project) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={project.id}>
              <Card className="project-card h-full bg-dark-card border border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer card-center-mobile" onClick={() => handleProjectClick(project)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleProjectClick(project); } }} tabIndex={0} role="button" aria-label={`View details for ${project.title} project`} sx={{ backgroundColor: '#2a2a2a', border: '1px solid #1d6d5b', borderRadius: { xs: '12px', md: '16px' }, '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 25px 50px rgba(29, 109, 91, 0.3)' }, '&:focus': { outline: '2px solid #1d6d5b', outlineOffset: '2px' } }}>
                <CardMedia component="div" className="h-40 sm:h-48 overflow-hidden relative" style={{marginLeft:'auto',marginRight:'auto'}}>
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
									<Box className="text-center text-white bg-primary/80 backdrop:blur-md rounded-md absolute inset-0 flex flex-col items-center justify-center">
										{getCategoryIcon(project.category)}
										<Typography variant="h6" className="font-heading font-semibold mt-2">{project.title}</Typography>
									</Box>
								</CardMedia>

                <CardContent className="p-4 sm:p-6 text-center">
									<div className="flex items-center mb-3">{getCategoryIcon(project.category)}<Typography variant="h5" className="font-body text-secondary font-medium pl-2">{project.category}</Typography></div>
                  <Typography variant="body2" className="font-body text-gray-300 pb-3 md:pb-4 leading-relaxed line-clamp-3">{project.description}</Typography>
                  <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">{project.technologies.slice(0, 3).map((tech, index) => (<Chip key={index} label={tech} size="small" className="bg-primary bg-opacity-20 text-primary border border-primary" sx={{ backgroundColor: 'rgba(29, 109, 91, 0.2)', color: '#1d6d5b', border: '1px solid #1d6d5b', fontSize: '0.7rem' }} />))}{project.technologies.length > 3 && (<Chip label={`+${project.technologies.length - 3}`} size="small" className="bg-secondary bg-opacity-20 text-secondary border border-secondary" sx={{ backgroundColor: 'rgba(225, 213, 182, 0.2)', color: '#E1D5B6', border: '1px solid #E1D5B6', fontSize: '0.7rem' }} />)}</div>
								</CardContent>

                <CardActions className="p-4 sm:p-6 pt-0">{project.github != '' && <Button size="small" startIcon={<GitHub />} className="text-primary hover:bg-primary hover:text-white" sx={{ color: '#1d6d5b', '&:hover': { backgroundColor: '#1d6d5b', color: '#ffffff' } }}><a href={project.github} target="_blank" rel="noopener noreferrer">Code</a></Button>} {project.live != '' && <Button size="small" startIcon={<Launch />} className="text-secondary hover:bg-secondary hover:text-black" sx={{ color: '#E1D5B6', '&:hover': { backgroundColor: '#E1D5B6', color: '#000000' } }}><a href={project.live} target="_blank" rel="noopener noreferrer">Live Demo</a></Button>}</CardActions>
							</Card>
						</Grid>
					))}
				</Grid>

				{/* Project Modal: lazy-loaded to reduce initial bundle */}
				<Suspense fallback={null}>
					<ProjectModal open={open} project={selectedProject} onClose={handleClose} />
				</Suspense>
			</div>
		</section>
	);
};

export default React.memo(Projects);
