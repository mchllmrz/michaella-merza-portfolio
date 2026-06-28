import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Skills() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Data for the scattered cards (colors matched to your mockup)
  const skills = [
    { name: 'React', color: '#149eca', rotate: -6, offsetY: 0 },
    { name: 'Tailwind', color: '#0ea5e9', rotate: 3, offsetY: -20 },
    { name: 'Figma', color: '#a855f7', rotate: -2, offsetY: 10 },
    { name: 'Framer Motion', color: '#d946ef', rotate: 8, offsetY: -30 },
    { name: 'Git', color: '#525252', rotate: -4, offsetY: 0 },
    { name: 'JavaScript', color: '#2563eb', rotate: 5, offsetY: -10 },
    { name: 'Supabase', color: '#10b981', rotate: -8, offsetY: 30 },
    { name: 'UI Design', color: '#9f1239', rotate: 4, offsetY: 15 },
    { name: 'UX Research', color: '#b45309', rotate: -3, offsetY: 40 },
    { name: 'Python', color: '#65a30d', rotate: 6, offsetY: 20 },
  ];

  return (
    <section id="skills" ref={ref} className="py-32 px-8 min-h-dvh bg-[#F9F6F0] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <p className="font-sans italic text-sm tracking-[0.2em] uppercase text-[#b59e7e] mb-4">
            Desk View
          </p>
          <h2 className="font-fondamento text-5xl md:text-6xl text-[#2C2520] mb-6">
            Tools of Practice
          </h2>
          <p className="font-sans text-sm tracking-widest text-[#8c827a] lowercase">
            drag the cards around
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="relative min-h-[500px] flex flex-wrap justify-center items-center gap-6 md:gap-8 cursor-crosshair px-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              drag
              dragConstraints={containerRef}
              dragElastic={0.1}
              dragMomentum={false}
              initial={{ opacity: 0, y: 80, rotate: 0 }}
              animate={isInView ? { opacity: 1, y: skill.offsetY, rotate: skill.rotate } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.05, zIndex: 20 }}
              whileDrag={{
                scale: 1.15,
                zIndex: 50,
                cursor: 'grabbing',
              }}
              className="cursor-grab relative drop-shadow-md flex flex-col items-center justify-center gap-3 w-40 h-28"
            >
              <img 
                src="/assets/papercard.png" 
                alt="Paper card" 
                className="absolute inset-0 w-full h-full object-fill z-0 pointer-events-none"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="hidden absolute inset-0 bg-[#EBE5D9] rounded-sm border border-[#d4ccc4]/60 -z-10"></div>

              <span className="relative z-10 font-sans text-[#4a423c] font-medium tracking-wide text-sm text-center px-2">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Skills;