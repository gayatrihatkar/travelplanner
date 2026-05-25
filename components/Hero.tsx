import React, { useState, useEffect, useCallback } from 'react';

interface HeroProps {
  onPlanTripClick: () => void;
  onExploreClick: () => void;
}

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    headline: 'Discover Majestic Peaks',
    tagline: 'Craft your perfect mountain getaway and breathe in the adventure.'
  },
  {
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    headline: 'Find Your Paradise',
    tagline: 'From serene beaches to vibrant islands, your escape awaits.'
  },
  {
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
    headline: 'Explore Ancient Streets',
    tagline: 'Journey through history and uncover the stories of timeless cities.'
  },
];

const Hero: React.FC<HeroProps> = ({ onPlanTripClick, onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 7000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[70vh] max-h-[600px] flex items-center justify-center text-center text-white overflow-hidden rounded-2xl shadow-2xl">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={slide.image} alt={slide.headline} className="w-full h-full object-cover" />
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50"></div>
        </div>
      ))}
      
      <div className="relative z-10 p-4 animate-fade-in">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold drop-shadow-lg leading-tight transition-all duration-500">
          {slides[currentSlide].headline}
        </h1>
        <p className="mt-6 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-md transition-all duration-500">
          {slides[currentSlide].tagline}
        </p>
        <div className="mt-10 space-x-4">
            <button
                onClick={onPlanTripClick}
                className="px-8 py-4 bg-primary text-white font-bold text-lg rounded-full shadow-lg hover:bg-secondary transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-accent"
            >
                <i className="fa-solid fa-paper-plane mr-3"></i>
                Start Planning Now
            </button>
            <button
                onClick={onExploreClick}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded-full shadow-lg hover:bg-white hover:text-dark transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-accent"
            >
                <i className="fa-solid fa-compass mr-3"></i>
                Explore Places
            </button>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white scale-125' : 'bg-white bg-opacity-50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
