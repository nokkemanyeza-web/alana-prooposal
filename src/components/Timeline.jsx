import React from 'react';
import { motion } from 'framer-motion';

const Timeline = () => {
  const events = [
    { title: "The day we met", text: "When my world changed without me even knowing." },
    { title: "The first conversation", text: "When hours felt like minutes." },
    { title: "The first laugh", text: "The sound I knew I'd want to hear forever." },
    { title: "The moment I realized", text: "That 8,317 miles couldn't stop this." },
  ];

  return (
    <section className="section-container" style={{ minHeight: '100vh' }}>
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl mb-12 text-center">The Timeline</h2>
        
        <div className="relative" style={{ paddingLeft: '2rem' }}>
          {/* Timeline Line */}
          <div className="absolute top-0 bottom-0 left-[2rem] w-[2px] bg-glass-border" style={{ marginLeft: '-1px', background: 'rgba(255,255,255,0.1)' }}></div>
          
          {events.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card mb-8 relative z-10"
              style={{ marginLeft: '2rem' }}
            >
              {/* Timeline Dot */}
              <div className="absolute top-[2rem] left-[-3rem] w-[16px] h-[16px] rounded-full bg-pink" style={{ boxShadow: '0 0 10px rgba(255,139,167,0.5)' }}></div>
              
              <h3 className="text-xl text-pink mb-2 font-serif">✨ {event.title}</h3>
              <p className="text-muted">{event.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
