import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

import Hero from './components/Hero';
import Distance from './components/Distance';
import Timeline from './components/Timeline';
import ThingsILove from './components/ThingsILove';
import AdventureMap from './components/AdventureMap';
import DeepQuestions from './components/DeepQuestions';
import MemoryWall from './components/MemoryWall';
import Reasons from './components/Reasons';
import Playlist from './components/Playlist';
import IfICould from './components/IfICould';
import Proposal from './components/Proposal';
import EasterEggs from './components/EasterEggs';

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollToNext = () => {
    // Basic scroll down viewport height
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="app-container overflow-hidden" ref={containerRef}>
      <div className="bg-aurora"></div>
      <EasterEggs />
      
      <Hero onBegin={scrollToNext} />
      <Distance />
      <Timeline />
      <ThingsILove />
      <AdventureMap />
      <DeepQuestions />
      <MemoryWall />
      <Reasons />
      <Playlist />
      <IfICould />
      <Proposal />
      
    </div>
  );
}

export default App;
