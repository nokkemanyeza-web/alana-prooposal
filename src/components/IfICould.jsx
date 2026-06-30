import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IfICould = () => {
  const promises = [
    "I'd bring you flowers.",
    "I'd take you to watch sunsets.",
    "I'd hug you.",
    "I'd remind you every day how amazing you are."
  ];

  return (
    <section className="section-container" style={{ minHeight: '150vh' }}>
      <div className="max-w-4xl w-full sticky top-[20vh]">
        <h2 className="text-4xl mb-16 text-center text-pink font-serif">If I could...</h2>
        
        <div className="flex flex-col items-center gap-12">
          {promises.map((promise, index) => {
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, margin: "-20%" }}
                transition={{ duration: 0.8 }}
                className="glass-card w-full text-center py-12 px-6"
                style={{ 
                  boxShadow: `0 10px 30px rgba(${index % 2 === 0 ? '255, 139, 167' : '139, 95, 191'}, 0.2)` 
                }}
              >
                <h3 className="text-3xl md:text-4xl text-text-main font-serif">{promise}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IfICould;
