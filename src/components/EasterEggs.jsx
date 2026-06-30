import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EasterEggs = () => {
  const [heartsRain, setHeartsRain] = useState(false);
  const [showGiantHeart, setShowGiantHeart] = useState(false);
  const [shootingStars, setShootingStars] = useState(false);
  const [secretMessage, setSecretMessage] = useState(false);

  useEffect(() => {
    let typedCode = '';
    
    const handleKeyDown = (e) => {
      // 'H' for hearts
      if (e.key.toLowerCase() === 'h') {
        setHeartsRain(true);
        setTimeout(() => setHeartsRain(false), 5000); // Stop after 5s
      }

      // Spacebar for shooting stars
      if (e.code === 'Space' && !shootingStars) {
        setShootingStars(true);
      }

      // Type 8317
      typedCode += e.key;
      if (typedCode.includes('8317')) {
        setShowGiantHeart(true);
        setTimeout(() => setShowGiantHeart(false), 4000);
        typedCode = '';
      }
      if (typedCode.length > 10) typedCode = typedCode.slice(-4);
    };

    const handleKeyUp = (e) => {
      if (e.code === 'Space') {
        setShootingStars(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [shootingStars]);

  return (
    <>
      {/* Tiny Paper Airplane (Secret Message) */}
      <div 
        className="fixed bottom-4 left-4 text-xs opacity-20 hover:opacity-100 cursor-pointer z-50 transition-opacity"
        onClick={() => setSecretMessage(true)}
      >
        ✈️
      </div>

      <AnimatePresence>
        {secretMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSecretMessage(false)}
          >
            <div className="glass-card max-w-md w-full text-center p-8 relative">
              <h3 className="text-2xl text-pink mb-4 font-serif">A Secret Message</h3>
              <p className="text-lg italic" style={{ fontFamily: "'Caveat', cursive" }}>
                "No matter how far apart we are, looking at the same stars makes the distance disappear for a moment. I really like you, Alana."
              </p>
              <p className="text-xs text-muted mt-6">(Click anywhere to close)</p>
            </div>
          </motion.div>
        )}

        {/* 8317 Giant Heart */}
        {showGiantHeart && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: [1, 1.2, 1] }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[90] flex items-center justify-center pointer-events-none"
          >
            <div className="text-[300px]" style={{ filter: 'drop-shadow(0 0 50px rgba(255,139,167,0.8))' }}>❤️</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hearts Rain */}
      {heartsRain && (
        <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={`heart-${i}`}
              className="absolute text-pink text-2xl"
              initial={{ y: -50, x: `${Math.random() * 100}vw`, opacity: 1 }}
              animate={{ y: '100vh', opacity: 0 }}
              transition={{ duration: Math.random() * 2 + 2, ease: "easeIn" }}
            >
              ❤️
            </motion.div>
          ))}
        </div>
      )}

      {/* Shooting Stars (Spacebar) */}
      {shootingStars && (
        <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute h-px bg-white"
              style={{ 
                width: '100px', 
                boxShadow: '0 0 10px 2px rgba(255,255,255,0.8)',
                transform: 'rotate(-45deg)'
              }}
              initial={{ 
                top: `${Math.random() * 50}vh`, 
                right: '-100px', 
                opacity: 1 
              }}
              animate={{ 
                top: `${Math.random() * 50 + 50}vh`, 
                right: '120vw', 
                opacity: 0 
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                delay: Math.random() * 1 
              }}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default EasterEggs;
