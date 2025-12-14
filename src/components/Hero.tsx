import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden gap-8 md:gap-12">
      {/* Background Decor Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="z-10 max-w-4xl flex-1">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white mb-6 opacity-0 animate-hero-title">
          THANVITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">B</span>
        </h1>
        
        <h2 className="text-xl md:text-2xl font-medium text-secondary mb-8 opacity-0 animate-hero-subtitle">
          Electronics and Communication Engineering Student
        </h2>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed font-light opacity-0 animate-hero-text">
          Focused on learning technology, building practical skills, and growing as a professional engineer.
        </p>
      </div>

      {/* Profile Image */}
      <div className="z-10 flex-shrink-0 opacity-0 animate-fade-in" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20">
          <img 
            src="/IMG_3107.jpg" 
            alt="Thanvith B" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}>
        <a 
          href="#about" 
          onClick={handleScrollDown}
          aria-label="Scroll down" 
          className="text-zinc-500 hover:text-white transition-colors duration-300 cursor-pointer block"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </a>
      </div>
    </div>
  );
};

export default Hero;