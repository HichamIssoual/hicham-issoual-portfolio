import React, { useEffect, useState } from 'react';

const MouseCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .contact-card, .nav-link');
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    });

    document.addEventListener('mousemove', updateCursor);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      interactiveElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Don't render cursor on mobile devices
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null;
  }

  return (
    <div
      className={`cursor-glow ${isHovering ? 'cursor-hover' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        transform: isHovering ? 'scale(1.5)' : 'scale(1)',
        background: isHovering 
          ? 'radial-gradient(circle, rgba(29, 109, 91, 0.5) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(29, 109, 91, 0.3) 0%, transparent 70%)',
      }}
    />
  );
};

export default MouseCursor;
