import React from 'react';
import { motion } from 'framer-motion';

const Playlist = () => {
  const songs = [
    {
      title: "This reminds me of your laugh.",
      // Placeholder Spotify Embed - Ed Sheeran - Perfect
      embed: "https://open.spotify.com/embed/track/0tgVpDi06FyKpA1z0VMD4v?utm_source=generator",
      rotation: -2
    },
    {
      title: "This one reminds me of late-night conversations.",
      // Placeholder Spotify Embed - Coldplay - Yellow
      embed: "https://open.spotify.com/embed/track/3AJwUDP919kvQ9QcozQPxg?utm_source=generator",
      rotation: 1
    }
  ];

  return (
    <section className="section-container" style={{ minHeight: '100vh' }}>
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl mb-12 text-center">Our Playlist</h2>
        
        <div className="flex flex-col gap-12">
          {songs.map((song, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Note */}
              <div 
                className="bg-[#FFF9C4] p-6 shadow-md w-64 min-h-[150px] flex items-center justify-center relative"
                style={{ transform: `rotate(${song.rotation}deg)` }}
              >
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-red-400/50"></div>
                <p className="text-navy text-xl text-center" style={{ fontFamily: "'Caveat', cursive" }}>{song.title}</p>
              </div>

              {/* Spotify Embed */}
              <div className="flex-1 w-full max-w-[400px]">
                <iframe 
                  style={{ borderRadius: '12px' }} 
                  src={song.embed} 
                  width="100%" 
                  height="152" 
                  frameBorder="0" 
                  allowFullScreen="" 
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                ></iframe>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Playlist;
