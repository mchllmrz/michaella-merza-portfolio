import logo from '/assets/wax.png';

function Navbar(){
    const navLink = `
        relative
        top-2

        after:content-['']
        after:absolute
        after:left-0
        after:-bottom-0.5
        after:w-full
        after:h-[0.5px]

        after:scale-x-0
        after:origin-left

        after:bg-black

        after:transition-transform
        after:duration-300

        hover:after:scale-x-100`;


    return(
        <>
            <div className='fixed top-0 left-2 md:left-5 z-[80] px-2 md:px-4 py-3 md:py-5 flex items-center gap-2 md:gap-3 font-jim pointer-events-auto'>
                <button><a href="#home"> <img src={logo} className="w-12 h-12 md:w-20 md:h-20 transition-all "/> </a> </button> 
                 <span className='font-lavish font-bold text-4xl '>merza</span>
            </div>
        <nav className='fixed top-0 w-full z-[70] m-0 px-4 pr-6 md:px-4 py-6 md:py-3
        flex justify-end md:justify-center items-center md:items-end font-jim text-xl md:text-2xl gap-5 md:gap-12 bg-paper'>
            <a href="#about" className={navLink}>about</a>
            <a href="#projects" className={navLink}>projects</a> 
            <a href="#contact" className={navLink}>contact</a>

      <div className="absolute left-0 right-0 -bottom-[32px] h-[32px] w-full text-paper">
        <svg 
          preserveAspectRatio="none" 
          viewBox="0 0 1200 50" 
          className="w-full h-full"
          style={{ filter: 'drop-shadow(0px 8px 6px rgba(0, 0, 0, 0.25))' }}
          fill="currentColor"
        >
          <defs>
            <filter id="paper-tear" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04 0.8" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          <path 
            filter="url(#paper-tear)"
            opacity="0.3"
            d="M0,0 L0,25 C 50,27 100,32 150,30 L 155,35 C 200,38 250,35 300,30 L 305,25 C 350,22 400,20 450,25 C 500,30 550,35 600,32 L 605,36 C 650,40 700,38 750,34 C 800,30 850,25 900,28 L 905,32 C 950,36 1000,34 1050,30 L 1055,26 C 1100,22 1150,25 1200,28 L1200,0 Z" 
          />
          
          <path 
            filter="url(#paper-tear)"
            d="M0,0 L0,21 C 50,23 100,28 150,26 L 155,31 C 200,34 250,31 300,26 L 305,21 C 350,18 400,16 450,21 C 500,26 550,31 600,28 L 605,32 C 650,36 700,34 750,30 C 800,26 850,21 900,24 L 905,28 C 950,32 1000,30 1050,26 L 1055,22 C 1100,18 1150,21 1200,24 L1200,0 Z" 
          />
        </svg>
      </div>
        </nav>
        </>
    );
}

export default Navbar