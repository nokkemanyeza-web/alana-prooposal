import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FlipCard = ({ reason, delay }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="relative w-full h-[150px]"
      style={{ perspective: 1000 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="w-full h-full glass-card flex items-center justify-center cursor-pointer relative"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 15 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div 
          className="absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-300"
          style={{ opacity: isFlipped ? 0 : 1 }}
        >
          <div className="text-3xl">❤️</div>
        </div>
        
        <div 
          className="absolute inset-0 flex items-center justify-center p-4 text-center transition-opacity duration-300"
          style={{ opacity: isFlipped ? 1 : 0, transform: "rotateY(180deg)" }}
        >
          <p className="text-lg text-pink font-serif leading-relaxed">{reason}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ThingsILove = () => {
  const reasons = [
    "Your smile",
    "Your kindness",
    "The way you make me laugh",
    "The way you listen",
    "The way you make ordinary days feel exciting",
    "The way you make 8,317 miles feel smaller"
  ];

  return (
    <section className="section-container" style={{ minHeight: '100vh' }}>
      <div className="max-w-4xl w-full text-center">
        <h2 className="text-4xl mb-12">Things I Love About You</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <FlipCard key={index} reason={reason} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThingsILove;
