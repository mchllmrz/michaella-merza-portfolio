import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion'; 

function About () {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="min-h-svh py-20 md:py-32 px-6 md:px-8 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        
        <motion.div 
          className="md:col-span-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#8c827a] mb-4 md:mb-6 flex items-center gap-4">
            <span>§ 01</span>
            <span className="w-6 h-[1px] bg-[#d4ccc4]"></span>
            <span>About</span>
          </p>
          <h2 className="font-fondamento text-4xl md:text-6xl text-[#2C2520] leading-tight">
            About<br/>
            <span className="italic">Me.</span>
          </h2>
        </motion.div>

        <motion.div 
          className="md:col-span-4 flex flex-col gap-4 md:gap-6 text-[#4a423c] font-sans leading-relaxed text-[15px]"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>
            I spent the last four years studying computer science; today I find myself most drawn to the space where technology meets human experience. Building projects taught me that great products are not just functional they are intuitive, thoughtful, and designed around the people using them.
          </p>
          <p>
            I enjoy thinking through the small decisions behind digital products: user flows, interaction patterns, and the details that make complex systems feel simple. My favorite work is the kind people hardly notice, because everything works exactly as expected.
          </p>
          <p className="font-jim text-2xl mt-4 text-[#2C2520]">
            — constantly learning, occasionally confused.
          </p>
        </motion.div>

        <motion.div 
          className="md:col-span-4 flex justify-center md:justify-end mt-12 md:mt-0 relative"
          initial={{ opacity: 0, x: 30, rotate: 0 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="relative w-64 md:w-80 rotate-3 hover:rotate-0 transition-transform duration-500 drop-shadow-xl">
            <img 
              src="/assets/polaroid.png" 
              alt="Michaella Merza" 
              className="w-full h-auto object-contain" 
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;