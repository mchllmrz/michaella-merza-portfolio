import React, { useState } from 'react';
import LoadingScreen from './LoadingScreen';
import Navbar from './Navbar';
import { motion } from 'framer-motion';

function Home() {
  // State tracks the 4 phases: 'sealed' -> 'opened' -> 'transitioning' -> 'done'
  const [introState, setIntroState] = useState('sealed');

  const handleEnvelopeClick = () => {
    if (introState !== 'sealed') return;
    
    // 1. Trigger flap opening & letter sliding out
    setIntroState('opened');
    
    // 2. Wait 2 seconds for that to finish, then slide the whole screen up
    setTimeout(() => {
      setIntroState('transitioning');
      
      // 3. Wait 1 second for screen to slide up, then remove envelope from DOM
      setTimeout(() => {
        setIntroState('done');
      }, 900);
    }, 2000);
  };

  return (
    <>
    <LoadingScreen 
        introState={introState} 
        handleEnvelopeClick={handleEnvelopeClick} 
      /> 
      
      {/* <div className={`transition-opacity duration-1000 delay-200 ${introState === 'done' ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'}`}> */}
        <div>
            <Navbar/>
        </div>

        {/**hero section */}
        <section id='home' className='min-h-screen flex justify-center items-center '>
            <div>
            
            
            <h1 className=' font-fondamento font-bold text-5xl md:text-8xl tracking-wider text-center'> Michaella Merza </h1> 
            <p className='font-jim text-xl flex justify-center tracking-wider'> UI/UX Designer | Front-end Developer</p>
            <span className='text-amber-700 font-bold text-2xl mb-0 -my-5 flex justify-center'> _______________________</span>
            

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <p className="font-jim font-semibold tracking tracking-widest text-xl">
                scroll down for more
              </p>

              <motion.img
                src="/assets/arrow.png"
                alt="Scroll arrow"
                className="w-12 object-contain"
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>

                      {/* Floating Butterfly (Top Right) */}
          <motion.div 
            className="absolute top-32 right-10 md:right-32 w-32 md:w-48 opacity-80 pointer-events-none z-0"
            animate={{ y: [-15, 15, -15], rotate: [-4, 4, -4] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
             <img src="/assets/ribbon.png" alt="" className="w-full h-full object-contain" />
          </motion.div>

          {/* Floating Flower (Bottom Left) */}
          <motion.div 
            className="absolute bottom-20 left-10 md:left-32 w-40 md:w-56 opacity-60 pointer-events-none z-0"
            animate={{ y: [-10, 10, -10], rotate: [-2, 3, -2] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
             <img src="/assets/envelope.png" alt="" className="w-full h-full object-contain" />
          </motion.div>


          <motion.div 
            className="absolute bottom-20 left-10 md:left-32 w-40 md:w-56 opacity-60 pointer-events-none z-0"
            animate={{ y: [-10, 10, -10], rotate: [-2, 3, -2] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
             <img src="/assets/flower3.png" alt="" className="w-full h-full object-contain" />
          </motion.div>



            </div>
        </section>
      {/*</div> */}
    </>
  );
}

export default Home