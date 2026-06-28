import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const FORM_ENDPOINT = "https://formspree.io/f/xbdvyjpe";

  return (
    <section id="contact" ref={ref} className="relative py-32 px-8 overflow-hidden bg-[#986543]">
      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          animate={isInView ? { opacity: 1, y: 0 } : {}} 
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center w-full"
        >
          <h2 className="font-fondamento text-5xl md:text-6xl text-[#E8E2D5] mb-16">Send me a Letter</h2>

          <form
            action={FORM_ENDPOINT}
            method="POST"
            className="relative w-full max-w-xl mx-auto shadow-2xl text-left mb-16 p-12 md:p-16"
            style={{
              backgroundImage: `url('/assets/paper.png')`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="relative z-10 flex flex-col gap-6">
              <div className="border-b border-[#986543]/20 pb-2">
                <p className="font-jim text-2xl text-[#4a423c]">To: Michaella</p>
              </div>
              <div className="border-b border-[#986543]/20 pb-2">
                <input required type="text" name="name" placeholder="Your Name" className="w-full bg-transparent outline-none font-jim text-2xl text-[#4a423c] placeholder-[#4a423c]/50" />
              </div>
              <div className="border-b border-[#986543]/20 pb-2">
                <input required type="email" name="email" placeholder="Your Email" className="w-full bg-transparent outline-none font-jim text-2xl text-[#4a423c] placeholder-[#4a423c]/50" />
              </div>
              <div className="h-[144px] flex items-start pt-2">
                <textarea required name="message" placeholder="Your Message" className="w-full h-full bg-transparent outline-none font-jim text-2xl text-[#4a423c] placeholder-[#4a423c]/50 resize-none"></textarea>
              </div>
              <div className="mt-4 text-center">
                <button type="submit" className="bg-[#4a3b2c] text-[#F9F6F0] font-sans text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-[#2C2520] transition-colors">
                  Send Letter
                </button>
              </div>
            </div>
          </form>

                    <div className="flex gap-8 mt-4">
            <a href="https://github.com/mchllmrz"  className="font-jim text-xl font-bold uppercase tracking-[0.2em] text-[#E8E2D5]/60 hover:text-[#E8E2D5] transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/michaella-merza-aa1a66403"  className="font-jim text-xl font-bold uppercase tracking-[0.2em] text-[#E8E2D5]/60 hover:text-[#E8E2D5] transition-colors">
              LinkedIn
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;