'use client';

import { useState, useEffect } from 'react';

interface NavigationProps {
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ className = '' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero');
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        setIsScrolled(window.scrollY > heroHeight * 0.2);
      }

      // Update active section
      const sections = ['hero', 'technical-services', 'competencies', 'value', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80; // Actual navbar height (h-20 = 80px)
      const elementRect = element.getBoundingClientRect();
      const elementTop = elementRect.top + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: elementTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Services', id: 'technical-services' },
    { name: 'Expertise', id: 'competencies' },
    { name: 'Value', id: 'value' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 ease-out ${
          isScrolled 
            ? 'bg-white/90 shadow-2xl backdrop-blur-2xl border-b border-gray-200/30 supports-[backdrop-filter]:bg-white/75' 
            : 'bg-transparent backdrop-blur-0'
        } ${className}`}
      >
        {/* Premium background effect when scrolled */}
        {isScrolled && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        )}
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20 gap-8">
            {/* Enhanced Logo with premium effects */}
            <div className="flex-shrink-0 relative">
              <button 
                onClick={() => scrollToSection('hero')}
                className="group flex items-center space-x-2 transition-all duration-500 relative"
                aria-label="CxSy Logo - Go to home"
              >
                {/* Glow effect on hover */}
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500" />
                
                <div className="relative text-3xl lg:text-4xl font-heading font-bold tracking-tight">
                  <span className="text-primary transition-all duration-500 group-hover:drop-shadow-lg">
                    Cx
                  </span>
                  <span className="text-accent transition-all duration-500 group-hover:drop-shadow-lg">
                    Sy
                  </span>
                </div>
                
                {/* Animated dot indicator */}
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-accent transition-colors duration-300" />
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-primary/30 group-hover:bg-accent/30 animate-ping" />
                </div>
              </button>
            </div>

            {/* Enhanced Desktop Navigation Links */}
            <div className="hidden lg:flex lg:flex-1 lg:justify-center">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/20">
                {navLinks.map((link, index) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`relative px-6 py-3 text-sm font-medium tracking-wide transition-all duration-500 rounded-xl group overflow-hidden ${
                      activeSection === link.id
                        ? isScrolled 
                          ? 'text-white bg-gradient-to-r from-primary to-accent' 
                          : 'text-white bg-white/20 backdrop-blur-sm'
                        : isScrolled 
                          ? 'text-cxsy-charcoal hover:text-white hover:bg-gradient-to-r hover:from-primary/80 hover:to-accent/80' 
                          : 'text-white/90 hover:text-white hover:bg-white/20'
                    }`}
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12" />
                    
                    <span className="relative z-10">
                      {link.name}
                    </span>
                    
                    {/* Active section indicator */}
                    {activeSection === link.id && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full opacity-80" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Premium CTA Button */}
            <div className="hidden lg:block flex-shrink-0">
              <button
                onClick={() => scrollToSection('contact')}
                className="group relative overflow-hidden bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-white font-bold py-4 px-8 rounded-full transition-all duration-500 text-sm tracking-wide border-2 border-transparent"
              >
                {/* Button glow effect - removed blur to prevent layout shifts */}
                
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Get Started</span>
                  <svg className="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`relative p-3 rounded-xl transition-all duration-300 group ${
                  isScrolled 
                    ? 'text-cxsy-charcoal hover:bg-gray-100 bg-white/50 backdrop-blur-sm border border-gray-200/50' 
                    : 'text-white hover:bg-white/10 bg-white/10 backdrop-blur-sm border border-white/20'
                }`}
                aria-label="Toggle mobile menu"
              >
                <div className="relative w-6 h-6">
                  <span className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 top-3' : 'top-1'
                  }`} />
                  <span className={`absolute block w-6 h-0.5 bg-current top-3 transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`} />
                  <span className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 top-3' : 'top-5'
                  }`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Navigation Menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        <div className={`absolute top-24 left-4 right-4 transform transition-all duration-500 ${
          isMobileMenuOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 -translate-y-8 opacity-0'
        }`}>
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden">
            {/* Mobile menu header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 border-b border-gray-200/50">
              <h3 className="text-lg font-heading font-bold text-cxsy-charcoal">Navigation</h3>
              <p className="text-sm text-gray-600 mt-1">Choose your destination</p>
            </div>
            
            {/* Mobile menu items */}
            <div className="p-6 space-y-2">
              {navLinks.map((link, index) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="w-full text-left px-6 py-4 text-cxsy-charcoal hover:text-white hover:bg-gradient-to-r hover:from-primary/90 hover:to-accent/90 font-medium rounded-xl transition-all duration-300 flex items-center space-x-4 group relative overflow-hidden"
                  style={{
                    animationDelay: `${index * 100 + 200}ms`
                  }}
                >
                  <span className="flex-1">{link.name}</span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
            
            {/* Mobile CTA */}
            <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200/50">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-white font-bold py-4 px-6 rounded-full transition-all duration-500 hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;