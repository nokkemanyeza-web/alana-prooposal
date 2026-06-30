import React from 'react';
import { motion } from 'framer-motion';

const MemoryWall = () => {
  const memories = [
    { id: 1, type: 'photo', url: '/1.jpeg', caption: 'Living your best life ☀️', rotation: -2 },
    { id: 2, type: 'photo', url: '/2.jpeg', caption: 'Looking absolutely stunning ✨', rotation: 3 },
    { id: 3, type: 'voice', duration: '0:45', caption: 'Voice Note: \'Good morning...\'', rotation: -1 },
    { id: 4, type: 'photo', url: '/3.jpeg', caption: 'I can\'t wait to hold you.', rotation: 4 },
    { id: 5, type: 'photo', url: '/4.jpeg', caption: 'My favorite person to look at ❤️', rotation: -3 },
    { id: 6, type: 'photo', url: '/5.jpeg', caption: 'What If... 🎵', rotation: 2 },
    { id: 7, type: 'photo', url: '/6.jpeg', caption: 'Beautiful moments', rotation: -4 },
    { id: 8, type: 'photo', url: '/7.jpeg', caption: 'Always on my mind', rotation: 1 },
    { id: 9, type: 'photo', url: '/8.jpeg', caption: 'Counting the days', rotation: -2 },
    { id: 10, type: 'photo', url: '/9.jpeg', caption: 'You make me so happy', rotation: 3 },
    { id: 11, type: 'photo', url: '/10.jpeg', caption: 'My whole heart', rotation: -1 },
  ];

  return (
    <section className="section-container" style={{ minHeight: '100vh', overflow: 'hidden' }}>
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl mb-16 text-center">Memory Wall</h2>
        
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {memories.map((mem, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid bg-[#f8f8f8] p-4 rounded-sm shadow-xl relative"
              style={{ transform: `rotate(${mem.rotation}deg)` }}
            >
              {mem.type === 'photo' && (
                <div className="w-full h-auto bg-gray-200 mb-4 overflow-hidden">
                  <img src={mem.url} alt="Memory" className="w-full h-auto object-cover" />
                </div>
              )}
              {mem.type === 'message' && (
                <div className="w-full p-6 bg-pink-light/20 border border-pink/30 mb-4 rounded-lg flex items-center justify-center min-h-[150px]">
                  <p className="text-navy font-serif text-center italic">"{mem.content}"</p>
                </div>
              )}
              {mem.type === 'voice' && (
                <div className="w-full p-4 bg-purple-light/20 border border-purple/30 mb-4 rounded-full flex items-center justify-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple flex items-center justify-center">
                    <span className="text-white text-xs">▶</span>
                  </div>
                  <div className="h-2 flex-1 bg-purple/20 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-purple"></div>
                  </div>
                  <span className="text-navy font-mono text-sm">{mem.duration}</span>
                </div>
              )}
              
              <p className="text-center text-navy" style={{ fontFamily: "'Caveat', cursive", fontSize: '1.25rem' }}>
                {mem.caption}
              </p>
              
              {/* Thumbtack or Tape effect */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-white/50 border border-gray-200/50 transform -rotate-2" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}></div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: -1, opacity: 0.3 }}>
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink"
            initial={{ y: "100vh", x: `${Math.random() * 100}vw`, scale: Math.random() * 0.5 + 0.5 }}
            animate={{ 
              y: "-20vh",
              x: `${Math.random() * 100}vw`,
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MemoryWall;
