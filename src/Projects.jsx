import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedProject]);

const projects = [
    { 
      id: '01', 
      title: 'Petal.log', 
      tags: 'FULL-STACK DEVELOPMENT · REACT · SUPABASE', 
      span: 'md:col-span-2', 
      role: 'Full Stack Developer',
      rotation: -1,
      paperImg: '/assets/paperclip.png', 
      description: 'A serene, cloud-synced markdown note-taking app. I wanted something clean and fast, so I built it with React and Supabase, and even added an offline guest mode so you can jot down thoughts anytime, anywhere without needing an account.',
      client: 'Personal Project',
      liveLink: 'https://petallog.vercel.app/', 
      screenshots: [
        '/petallog/petallog1.png', 
        '/petallog/petallog2.png',
        '/petallog/petallog3.png',
        '/petallog/petallog4.png',
        '/petallog/petallog5.png'
      ]
    },
    { 
      id: '02', 
      title: 'Petalbooth', 
      tags: 'WEB APP · HARDWARE INTEGRATION', 
      role:'Full-Stack Developer',
      span: 'md:col-span-1', 
      rotation: 2,
      paperImg: '/assets/paperclip.png', 
      description: 'A fully functional, browser-based photobooth right on your screen. It hooks directly up to your webcam and lets you snap and save photos instantly. It was a super fun dive into hardware integration and canvas manipulation.',
      client: 'Personal Project',
      liveLink: 'https://petal-booth.vercel.app/', 
      screenshots: [
        '/petalbooth/petalbooth1.png', 
        '/petalbooth/petalbooth2.png',
        '/petalbooth/petalbooth3.png'
      ]
    },
    { 
      id: '03', 
      title: 'Lakbay Outdoors', 
      tags: 'UX RESEARCH · INTERFACE DESIGN', 
      role: 'Front-End Developer',
      span: 'md:col-span-1', 
      rotation: -2,
      paperImg: '/assets/paperclip.png', 
      description: 'An e-commerce redesign focused on getting out of the user\'s way. I stripped down the friction in the checkout flow and made discovering new gear feel like a breath of fresh air, keeping the interface as clean as the outdoors.',
      client: 'Academic Project',
      liveLink: 'https://lakbay-outdoors.vercel.app/', 
      screenshots: [
        '/lakbay/lakbay1.png', 
        '/lakbay/lakbay2.png',
        '/lakbay/lakbay3.png',
        '/lakbay/lakbay4.png',
        '/lakbay/lakbay5.png'
      ]
    },
    { 
      id: '04', 
      title: 'Scriba', 
      tags: 'SYSTEMS PROGRAMMING · COMPILER DESIGN', 
      span: 'md:col-span-1', 
      role: 'Front-end developer',
      rotation: 1,
      paperImg: '/assets/paperclip.png', 
      description: 'A web-based Integrated Development Environment (IDE) built to provide easy access for "Scriba," a custom programming language that compiles high-level syntax into optimized MIPS64 machine code via a C-based pipeline.',
      client: 'Personal/Academic Project',
      liveLink: 'https://scriba-ide.vercel.app/', 
      screenshots: [
        '/scriba/scriba1.png', 
        '/scriba/scriba2.png',
        '/scriba/scriba3.png',
        '/scriba/scriba4.png'
      ]
    },
    { 
      id: '05', 
      title: 'Fill Master', 
      tags: 'PYTHON DEVELOPMENT · GAME LOGIC', 
      span: 'md:col-span-1', 
      rotation: -1,
      paperImg: '/assets/paperclip.png', 
      description: 'A cozy 2D color puzzle game I brought to life using Python. I built out the core game mechanics and logic from the ground up to make sure the gameplay loop felt smooth, satisfying, and just the right amount of challenging.',
      client: 'Personal Project',
      liveLink: 'https://example.com', 
      screenshots: [
        '/assets/project5-shot1.png', 
        '/assets/project5-shot2.png'
      ]
    }
  ];

  return (
    <section 
      id="projects" 
      ref={ref} 
      className="py-20 md:py-32 px-4 md:px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: '#96623c', 
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='150' height='150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='150' height='150' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#bdae9f] mb-4">
              Portfolio
            </p>
            <h2 className="font-fondamento text-5xl md:text-6xl text-[#E8E2D5] leading-tight">
              Recent <span className="italic">projects</span>
            </h2>
          </motion.div>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`relative group ${project.span}`}
              initial={{ opacity: 0, y: 50, rotate: project.rotation * 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: project.rotation } : {}}
              transition={{ duration: 0.8, delay: 0.2 + (i * 0.15), ease: "easeOut" }}
              whileHover={{ scale: 1.02, rotate: 0, zIndex: 20 }}
            >
              <div className="relative w-full aspect-[4/3] md:aspect-auto h-[350px] flex flex-col justify-end p-8 md:p-10 drop-shadow-2xl cursor-pointer">
                <img 
                  src={project.paperImg} 
                  alt="torn paper texture" 
                  className="absolute inset-0 w-full h-full object-cover md:object-fill z-0 rounded-sm"
                />
                <div className="relative z-20 flex justify-center items-center transition-transform duration-300 group-hover:translate-x-2">
                  <p className="font-sans text-[10px] tracking-widest text-black mb-5">
                    {project.id}
                  </p>
                  <h3 className="font-fondamento text-3xl text-black flex items-center mb-14">
                    {project.title}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="font-sans text-[10px] tracking-widest uppercase text-black">
                      {project.tags}
                    </p>
                    <span className="text-black opacity-0 group-hover:opacity-100 transition-opacity">
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            // ✅ CHANGE 1: items-start on mobile so modal starts from top of viewport,
            // not behind the navbar. Also added pt-safe and overflow-y-auto here.
            className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 md:p-8 overflow-y-auto pt-[env(safe-area-inset-top)]"
            style={{ backgroundColor: 'rgba(46, 30, 18, 0.85)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelectedProject(null)} 
          >
            <motion.div 
              // ✅ CHANGE 2: mt-16 on mobile pushes the card below the navbar.
              // md:mt-0 removes it on desktop where centering handles placement.
              // Also added mb-4 so it doesn't clip at the bottom on short screens.
              className="relative w-full max-w-5xl bg-[#F9F6F0] shadow-2xl flex flex-col overflow-hidden mt-16 md:mt-0 mb-4 md:mb-0"
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()} 
            >
              {/* ✅ CHANGE 3: z-30 (was z-20) ensures button is always tappable above content */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-4 pt-12 md:pt-14 md:top-6 md:right-6 z-30 bg-[#2e1e12]/30 hover:bg-[#2e1e12]/60 backdrop-blur-md p-2 rounded-full text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>

              <div className="p-6 md:p-12 pt-14 md:pt-16 flex-1 text-[#2C2520] relative z-10 bg-[#F9F6F0] mb-12">
                <p className="font-sans text-xs tracking-widest uppercase text-[#8c827a] mb-4">
                  {selectedProject.tags}
                </p>
                <h2 className="font-fondamento text-4xl md:text-5xl mb-12 text-[#2e1e12]">
                  {selectedProject.title}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                  <div className="md:col-span-2 space-y-6 font-sans text-[15px] leading-relaxed text-[#4a423c]">
                    <p className="text-lg font-medium text-[#2C2520] leading-snug">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="md:col-span-1 space-y-6 font-sans text-sm border-t md:border-t-0 md:border-l border-[#d4ccc4] pt-6 md:pt-0 pl-0 md:pl-6 h-fit">
                    <div>
                      <span className="block text-[#8c827a] uppercase tracking-widest text-[10px] mb-1">Client</span>
                      <span className="text-[#2C2520] font-medium">{selectedProject.client}</span>
                    </div>
                    <div>
                      <span className="block text-[#8c827a] uppercase tracking-widest text-[10px] mb-1">Role</span>
                      <span className="text-[#2C2520] font-medium">{selectedProject.role}</span>
                    </div>
                    <div className="pt-4">
                      <button className="font-sans text-xs tracking-[0.2em] uppercase text-[#2e1e12] border-b border-[#2e1e12] pb-1 hover:text-[#8b0000] hover:border-[#8b0000] transition-colors">
                        <a href={selectedProject.liveLink}>View Live Site</a> 
                      </button>
                    </div>
                  </div>
                </div>

                {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                  <div className="mt-16 pt-12 border-t border-[#d4ccc4]/50">
                    <div className="flex justify-between items-end mb-8">
                      <h3 className="font-sans text-xs tracking-widest uppercase text-[#8c827a]">Project Gallery</h3>
                      <span className="font-sans text-[10px] tracking-widest uppercase text-[#8c827a] italic hidden md:block">Swipe & Click to expand</span>
                    </div>
                    <div className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] cursor-grab active:cursor-grabbing">
                      {selectedProject.screenshots.map((shot, index) => (
                        <div 
                          key={index} 
                          className="flex-shrink-0 w-[280px] md:w-[400px] aspect-video overflow-hidden rounded-md shadow-sm border border-[#d4ccc4]/30 bg-white cursor-zoom-in snap-center group"
                          onClick={() => setExpandedImage(shot)}
                        >
                          <img 
                            src={shot} 
                            alt={`${selectedProject.title} screenshot ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/600x400/E3DCCF/4a423c?text=Screenshot" }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-sm cursor-zoom-out"
            onClick={() => setExpandedImage(null)}
          >
            <img 
              src={expandedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
            />
            <div className="absolute top-6 right-6 text-white/50 text-sm font-sans tracking-widest uppercase pointer-events-none">
              Click anywhere to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;