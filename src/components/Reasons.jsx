import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Reasons = () => {
  const [count, setCount] = useState(1);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.5 });

  useEffect(() => {
    let interval;
    if (isInView) {
      interval = setInterval(() => {
        setCount(prev => prev + Math.floor(Math.random() * 5) + 1);
      }, 80); // Fast counting
    }
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={containerRef} className="section-container" style={{ minHeight: '80vh' }}>
      <div className="max-w-4xl w-full text-center">
        <h2 className="text-4xl mb-8">Reasons I adore you</h2>
        
        <div className="text-8xl text-pink font-serif mb-8 tabular-nums">
          {count.toLocaleString()}
        </div>
        
        <div className="flex items-center justify-center gap-3 text-muted">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-5 h-5 border-2 border-pink border-t-transparent rounded-full"
          />
          <span>Forever loading...</span>
        </div>
      </div>
    </section>
  );
};

export default Reasons;
