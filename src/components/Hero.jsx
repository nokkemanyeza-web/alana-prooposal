import { motion } from 'framer-motion';

const Hero = ({ onBegin }) => {
  return (
    <section className="section-container" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="stars-overlay"></div>
      <div className="max-w-5xl text-center" style={{ zIndex: 10 }}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="text-2xl text-pink mb-6 font-serif italic"
        >
          Hey Alana...
        </motion.h2>

        <motion.h1 
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
          className="text-7xl mb-12 font-serif leading-relaxed"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        >
          Before you scroll,<br/>
          I just want you to know...
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 3.5, ease: "easeOut" }}
          className="text-2xl text-muted mb-16 italic"
        >
          This isn't just a website.<br/>
          It's a little piece of my heart.
        </motion.p>

        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 5.5 }}
          onClick={onBegin}
          className="glass-button text-xl px-12 py-5"
        >
          Begin Our Journey <span style={{ transform: 'translateX(4px)' }}>→</span>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
