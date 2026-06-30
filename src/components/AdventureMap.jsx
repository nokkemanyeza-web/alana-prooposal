import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const AdventureMap = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });
  const controls = useAnimation();
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (isInView) {
      // Start the flight animation when in view
      controls.start({
        pathLength: 1,
        transition: { duration: 4, ease: "easeInOut" }
      }).then(() => {
        setShowText(true);
      });
    }
  }, [isInView, controls]);

  return (
    <section ref={containerRef} className="section-container" style={{ minHeight: '100vh' }}>
      <div className="max-w-4xl w-full text-center">
        <h2 className="text-4xl mb-12">Our Little Adventure</h2>
        
        <div className="relative w-full aspect-[2/1] glass-card overflow-hidden flex items-center justify-center">
          {/* Simple Vector Map Representation (dots/shapes for continents) */}
          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAwIDUwMCI+PHBhdGggZD0iTTUwMCwgMjUwIEwxMDAwLCAyNTAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgLz48L3N2Zz4=')]">
            {/* Placeholder for actual map image or complex SVG */}
            <div className="absolute left-[30%] top-[40%] w-[100px] h-[100px] rounded-full bg-glass-border blur-3xl"></div> {/* US Area */}
            <div className="absolute right-[35%] top-[55%] w-[80px] h-[80px] rounded-full bg-glass-border blur-3xl"></div> {/* Africa Area */}
          </div>

          <svg viewBox="0 0 1000 500" className="w-full h-full relative z-10" preserveAspectRatio="xMidYMid slice">
            {/* Path from Zimbabwe to US */}
            <motion.path
              d="M 600 300 Q 450 100 250 200"
              fill="transparent"
              stroke="var(--pink)"
              strokeWidth="4"
              strokeDasharray="10 10"
              initial={{ pathLength: 0 }}
              animate={controls}
            />
            
            {/* Zimbabwe Point */}
            <circle cx="600" cy="300" r="8" fill="var(--purple)" />
            <text x="615" y="305" fill="var(--text-main)" fontSize="20" className="font-sans">Zimbabwe</text>
            
            {/* US Point */}
            <circle cx="250" cy="200" r="8" fill="var(--purple)" />
            <text x="140" y="205" fill="var(--text-main)" fontSize="20" className="font-sans">United States</text>
            
            {/* Plane Icon (Following Path roughly by animating x/y directly or just static at end for now) */}
            <motion.text
              x="250"
              y="190"
              fontSize="30"
              initial={{ opacity: 0 }}
              animate={{ opacity: showText ? 1 : 0 }}
              transition={{ duration: 1 }}
            >
              ✈️
            </motion.text>
          </svg>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 20 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12"
        >
          <p className="text-2xl text-pink font-serif">One day...</p>
          <p className="text-xl text-muted mt-2">this won't just be an animation.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default AdventureMap;
