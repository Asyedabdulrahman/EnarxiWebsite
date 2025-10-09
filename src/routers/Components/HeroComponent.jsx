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

        {/* Main Heading */}
        <h1 className="hero-arc-title">
          Enarxi is a new way of
          <br />
          <span className="hero-arc-title-gradient">creating software</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-arc-subtitle">
          Beautifully designed, privacy-focused, and packed with features.
          <br />
          We care about your experience, not your data.
        </p>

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
