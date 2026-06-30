import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { sendEmail } from '../utils/sendEmail';

const Countdown = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format a simple live clock or a future countdown. Let's do a live clock for now.
  const timeString = time.toLocaleTimeString('en-US', { hour12: false });

  return (
    <div className="text-center mb-32">
      <p className="text-2xl mb-4">Every second...</p>
      <p className="text-xl text-muted mb-8">I'm one second closer to meeting you someday.</p>
      <div className="text-7xl font-mono text-pink tracking-widest">{timeString}</div>
    </div>
  );
};

const Proposal = () => {
  const [phase, setPhase] = useState(0); // 0: Countdown, 1: Message 1, 2: Message 2, 3: The Question, 4: She said YES!
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef(null);

  const handleNextPhase = () => {
    if (phase < 3) setPhase(phase + 1);
  };

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100; // -100 to 100
    const y = Math.random() * 100 - 50;  // -50 to 50
    setNoButtonPosition({ x, y });
  };

  const handleNo = () => {
    setPhase(5); // Phase for the NO answer
    sendEmail('PROPOSAL RESPONSE!', { answer: 'She chose NO / I need a hug first 🥹' });
  };

  const handleYes = () => {
    setPhase(4);
    sendEmail('PROPOSAL RESPONSE!', { answer: 'SHE SAID YES! ❤️🎉' });
    // Fire confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF8BA7', '#B492DB', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF8BA7', '#B492DB', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section className="section-container" style={{ minHeight: '100vh', justifyContent: 'center' }}>
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div 
            key="countdown"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="w-full flex flex-col items-center"
          >
            <Countdown />
            <motion.button 
              onClick={handleNextPhase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="glass-button mt-16 text-xl px-12 py-4"
              style={{ boxShadow: '0 0 20px rgba(255, 117, 151, 0.3)' }}
            >
              Continue Our Journey <span style={{ marginLeft: '8px' }}>→</span>
            </motion.button>
          </motion.div>
        )}

        {phase === 1 && (
          <motion.div 
            key="msg1"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="text-center max-w-2xl"
          >
            <h2 className="text-4xl mb-12 leading-relaxed">
              Alana...<br/>
              I never expected someone<br/>
              8,317 miles away<br/>
              to make my world feel so much brighter.
            </h2>
            <motion.button 
              onClick={handleNextPhase}
              className="glass-button text-lg px-8 py-3"
            >
              Next <span style={{ marginLeft: '8px' }}>→</span>
            </motion.button>
          </motion.div>
        )}

        {phase === 2 && (
          <motion.div 
            key="msg2"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="text-center max-w-2xl"
          >
            <h2 className="text-3xl mb-6 leading-relaxed">
              You've become someone I genuinely look forward to talking to.
            </h2>
            <p className="text-2xl text-pink mb-6 font-serif italic">You make me smile when I least expect it.</p>
            <p className="text-xl mb-16 leading-relaxed">You've shown me that distance doesn't stop two people from caring about each other.</p>
            <motion.button 
              onClick={handleNextPhase}
              className="glass-button text-lg px-8 py-3"
            >
              Next <span style={{ marginLeft: '8px' }}>→</span>
            </motion.button>
          </motion.div>
        )}

        {phase === 3 && (
          <motion.div 
            key="question"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="text-center w-full relative z-20"
          >
            {/* Darken background slightly to draw focus */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="fixed inset-0 bg-black pointer-events-none z-[-1]"
            />

            <motion.div 
              animate={{ 
                scale: [1, 1.25, 1], 
                filter: [
                  'drop-shadow(0 0 20px rgba(255,117,151,0.3))', 
                  'drop-shadow(0 0 80px rgba(255,117,151,0.9))', 
                  'drop-shadow(0 0 20px rgba(255,117,151,0.3))'
                ] 
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-[100px] mb-12"
            >
              ❤️
            </motion.div>
            
            <h1 
              className="text-5xl md:text-7xl font-serif mb-20 leading-tight"
              style={{ 
                background: 'linear-gradient(to right, #ffb3c6, #ff7597, #c7a4ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0px 10px 40px rgba(255, 117, 151, 0.4)'
              }}
            >
              Alana...<br/>
              can you make me the happiest man<br/>
              by being my girlfriend?
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative mt-8">
              <motion.button 
                onClick={handleYes}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  boxShadow: [
                    '0 0 20px rgba(255,117,151,0.4)', 
                    '0 0 60px rgba(255,117,151,0.8)', 
                    '0 0 20px rgba(255,117,151,0.4)'
                  ] 
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl px-16 py-6 rounded-full font-serif font-bold text-white relative overflow-hidden"
                style={{ 
                  background: 'linear-gradient(135deg, #ff7597, #9a67ea)',
                  border: '2px solid rgba(255,255,255,0.4)'
                }}
              >
                <span className="relative z-10 drop-shadow-md">❤️ YES</span>
                <div className="absolute inset-0 bg-white opacity-20 hover:opacity-0 transition-opacity"></div>
              </motion.button>
              
              <motion.button 
                onClick={handleNo}
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.98 }}
                className="glass-button text-2xl px-12 py-5 text-muted"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                NO
              </motion.button>
            </div>
          </motion.div>
        )}

        {phase === 4 && (
          <motion.div 
            key="yes"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="text-center max-w-2xl"
          >
            <h1 className="text-6xl text-pink font-serif mb-8">❤️</h1>
            <h2 className="text-4xl mb-6 leading-relaxed">
              You just made me the happiest guy alive.
            </h2>
            <p className="text-2xl text-muted">
              Now all that's left...<br/>
              is closing those 8,317 miles someday.
            </p>
          </motion.div>
        )}

        {phase === 5 && (
          <motion.div 
            key="no"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="text-center max-w-2xl"
          >
            <h1 className="text-6xl mb-8">🥹</h1>
            <h2 className="text-4xl mb-6 leading-relaxed text-pink font-serif">
              That's completely okay.
            </h2>
            <p className="text-2xl text-muted leading-relaxed">
              I just wanted you to know how special you are to me.<br/>
              I'm not going anywhere.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Proposal;
