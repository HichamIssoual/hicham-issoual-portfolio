import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { theme } from './styles/theme';
import { initAnimations } from './animations/gsapAnimations';

// Components
import ErrorBoundary from './components/ErrorBoundary';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import MouseCursor from './components/MouseCursor';
import ScrollProgress from './components/ScrollProgress';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize animations after loading screen
    if (!isLoading) {
      try {
        initAnimations();
      } catch (error) {
        console.error('Error initializing animations:', error);
      }
    }
  }, [isLoading]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="App dark">
          <ScrollProgress />
          <MouseCursor />
          <Navbar />
          
          <main>
            <Home />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          
          <ScrollToTop />
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
