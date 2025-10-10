import React, { useState, useEffect } from 'react';

/**
 * Helper component to render text with a staggered blur-in animation.
 * It's defined in the same file as HeroComponent because it's only used here.
 * @param {object} props - The component props.
 * @param {string} props.text - The text to animate.
 * @param {string} [props.tag='div'] - The HTML tag to use for the container.
 * @param {string} props.className - CSS classes for the container.
 */
const AnimatedText = ({ text, tag: Tag = 'div', className }) => {
  const characters = text.split('');

  return (
    <Tag className={className}>
      {characters.map((char, index) => {
        // Render a non-breaking space for spaces to maintain layout
        const characterToRender = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={index}
            className="animated-char"
            style={{ animationDelay: `${index * 0.03}s` }}
          >
            {characterToRender}
          </span>
        );
      })}
    </Tag>
  );
};

/**
 * Component that rotates through different words with smooth transitions
 */
const RotatingText = ({ words, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true); // start fade-out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false); // fade-in
      }, 500); // match CSS duration
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="rotating-text-container">
      <span
        key={currentIndex}
        className={`${className} rotating-text ${
          isAnimating ? "fade-out" : "fade-in"
        }`}
      >
        {words[currentIndex]}
      </span>
    </span>
  );
};



const HeroComponent = () => {
  const handleExploreClick = () => {
    const productSection = document.getElementById('product-development-section');
    if (productSection) {
      productSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="hero-arc-section">
      {/* Grid Background */}
      <div className="hero-grid-background"></div>
      
      {/* Animated Dots */}
      <div className="hero-floating-dots">
        <div className="dot dot-1"></div>
        <div className="dot dot-2"></div>
        <div className="dot dot-3"></div>
        <div className="dot dot-4"></div>
        <div className="dot dot-5"></div>
      </div>

      {/* Content */}
      <div className="hero-arc-content">
        {/* Small Badge */}
        <div className="hero-badge">
          <span>BUILD PRODUCTS FOR EVERYONE</span>
          <svg 
            className="ml-2 w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>

        {/* Main Heading
          We wrap two AnimatedText components to preserve the line-break and gradient styling.
        */}
        <div className="hero-arc-title">
          <AnimatedText tag="span" text="Enarxi is a new way of" />
          <br />
          <span style={{ display: 'inline-block' }}>
            <AnimatedText tag="span" text="creating " />
            <RotatingText 
              words={['software', 'hardware', 'innovation']}
              className="hero-arc-title-gradient"
            />
          </span>
        </div>

        {/* Subtitle */}
        <AnimatedText
          tag="p"
          className="hero-arc-subtitle"
          text="Beautifully designed, privacy-focused, and packed with features. We care about your experience, not your data."
        />

        {/* CTA Button */}
        <button className="hero-arc-button" onClick={handleExploreClick}>
          Explore
          <svg 
            className="ml-2 w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroComponent;