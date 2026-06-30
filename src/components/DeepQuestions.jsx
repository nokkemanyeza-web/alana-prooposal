import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { sendEmail } from '../utils/sendEmail';

const QuestionCard = ({ question, index }) => {
  const [answer, setAnswer] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`question-${index}`);
    if (saved) {
      setAnswer(saved);
      setIsSaved(true);
    }
  }, [index]);

  const handleSave = () => {
    if (answer.trim() !== '') {
      localStorage.setItem(`question-${index}`, answer);
      setIsSaved(true);
      sendEmail('New Answer Saved', { question, answer });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`glass-card mb-6 transition-all duration-500 ${isSaved ? 'bg-[rgba(255,255,255,0.8)] text-[#0A0F24]' : ''}`}
      style={isSaved ? { transform: 'rotate(-2deg)', fontFamily: "'Caveat', cursive" } : {}}
    >
      <h3 className={`text-lg mb-4 ${isSaved ? 'font-bold' : 'text-pink'}`}>{question}</h3>
      
      {!isSaved ? (
        <div className="flex flex-col gap-3">
          <textarea 
            className="w-full bg-transparent border-b border-glass-border focus:border-pink outline-none resize-none py-2 text-text-main"
            rows={3}
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button onClick={handleSave} className="self-end text-sm text-pink hover:text-pink-light">
            Save Note
          </button>
        </div>
      ) : (
        <div className="relative">
          <p className="text-xl leading-relaxed" style={{ fontFamily: "'Caveat', cursive" }}>{answer}</p>
          <button 
            onClick={() => setIsSaved(false)} 
            className="absolute top-0 right-0 text-xs text-gray-400 hover:text-gray-600 opacity-0 hover:opacity-100 transition-opacity"
          >
            edit
          </button>
        </div>
      )}
    </motion.div>
  );
};

const DeepQuestions = () => {
  const questions = [
    "What's something that always makes you smile?",
    "What moment have you enjoyed most with me?",
    "What's one place you'd love for us to visit together?",
    "What's your biggest dream?",
    "What do you think love really means?",
    "If distance disappeared tomorrow... what would be the first thing we'd do?"
  ];

  return (
    <section className="section-container" style={{ minHeight: '100vh' }}>
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Deep Questions</h2>
          <p className="text-muted">A penny for your thoughts...</p>
        </div>
        
        <div className="flex flex-col gap-2">
          {questions.map((q, i) => (
            <QuestionCard key={i} question={q} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeepQuestions;
