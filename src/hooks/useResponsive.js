import { useState, useEffect } from 'react';

const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: 1200,
    height: 800,
  });

  const [breakpoint, setBreakpoint] = useState('lg');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setScreenSize({ width, height });

      if (width < 640) {
        setBreakpoint('sm');
      } else if (width < 768) {
        setBreakpoint('md');
      } else if (width < 1024) {
        setBreakpoint('lg');
      } else if (width < 1280) {
        setBreakpoint('xl');
      } else if (width < 1536) {
        setBreakpoint('2xl');
      } else {
        setBreakpoint('3xl');
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = breakpoint === 'sm';
  const isTablet = breakpoint === 'md' || breakpoint === 'lg';
  const isDesktop = breakpoint === 'xl' || breakpoint === '2xl';
  const isLargeScreen = breakpoint === '3xl';

  const getItemsPerPage = () => {
    switch (breakpoint) {
      case 'sm':
        return 8;
      case 'md':
        return 12;
      case 'lg':
        return 12;
      case 'xl':
        return 15;
      case '2xl':
        return 16;
      case '3xl':
        return 20;
      default:
        return 12;
    }
  };

  const getGridCols = () => {
    switch (breakpoint) {
      case 'sm':
        return 1;
      case 'md':
        return 2;
      case 'lg':
        return 2;
      case 'xl':
        return 3;
      case '2xl':
        return 4;
      case '3xl':
        return 5;
      default:
        return 3;
    }
  };

  const getGap = () => {
    switch (breakpoint) {
      case 'sm':
        return 'gap-4';
      case 'md':
        return 'gap-6';
      case 'lg':
        return 'gap-6';
      case 'xl':
        return 'gap-8';
      case '2xl':
        return 'gap-8';
      case '3xl':
        return 'gap-8';
      default:
        return 'gap-6';
    }
  };

  return {
    screenSize,
    breakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isLargeScreen,
    getItemsPerPage,
    getGridCols,
    getGap,
  };
};

export default useResponsive;
