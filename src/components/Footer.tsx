'use client';

const Footer: React.FC = () => {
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
  };

  const quickLinks = [
    { name: 'Services', id: 'technical-services' },
    { name: 'Expertise', id: 'competencies' },
    { name: 'Value', id: 'value' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <footer id="contact" className="bg-gradient-to-br from-cxsy-charcoal via-cxsy-charcoal to-cxsy-charcoal/95 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full -translate-y-48 translate-x-48 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent rounded-full translate-y-40 -translate-x-40 blur-3xl"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          
          {/* Top Section */}
          <div className="pt-24 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-20">
              
              {/* Column 1: Company Info */}
              <div>
                {/* Logo */}
                <div className="mb-8">
                  <h3 className="text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-4">
                    <span className="text-primary">Cx</span><span className="text-accent">Sy</span>
                  </h3>
                  <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                </div>
                
                {/* Company Description */}
                <div className="mb-8">
                  <p className="text-white text-2xl font-semibold leading-relaxed mb-4">
                    We provide Commissioning and Sustainability Only.
                  </p>
                  <p className="text-gray-400 text-lg leading-relaxed mb-4">
                    Professional commissioning and sustainability consulting services for optimal building performance.
                  </p>
                  <p className="text-primary font-semibold text-xl">
                    Building Excellence. Ensuring Performance.
                  </p>
                </div>

                {/* Contact Links */}
                <div className="flex gap-4">
                  <a 
                    href="tel:+3523184648" 
                    className="group bg-primary/20 hover:bg-primary text-primary hover:text-white p-4 rounded-xl transition-all duration-300 transform hover:scale-105"
                    aria-label="Call (352) 318-4648"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                  <a 
                    href="mailto:info@cxsy.org" 
                    className="group bg-accent/20 hover:bg-accent text-accent hover:text-white p-4 rounded-xl transition-all duration-300 transform hover:scale-105"
                    aria-label="Email"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Column 2: Contact Information */}
              <div>
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1.5 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                    <h4 className="text-2xl font-heading font-bold text-white">Contact Information</h4>
                  </div>
                  <p className="text-gray-400 text-base">Get in touch with our team</p>
                </div>
                
                {/* Contact Items */}
                <div className="space-y-6">
                  
                  {/* Phone */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 rounded-lg p-3">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-300 font-medium text-sm mb-1">Phone</p>
                        <a href="tel:+3523184648" className="text-white text-lg hover:text-primary transition-colors font-medium">
                          (352) 318-4648
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-accent/20 rounded-lg p-3">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-300 font-medium text-sm mb-1">Email</p>
                        <a href="mailto:info@cxsy.org" className="text-white text-lg hover:text-accent transition-colors font-medium">
                          info@cxsy.org
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 rounded-lg p-3">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-300 font-medium text-sm mb-1">Location</p>
                        <p className="text-white text-lg font-medium">Alachua, Florida</p>
                      </div>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent/20 rounded-lg p-3">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-300 font-medium text-sm mb-2">Business Hours</p>
                        <p className="text-white text-lg font-medium mb-1">Mon - Fri: 9:00 AM - 5:00 PM</p>
                        <p className="text-accent text-base font-medium">Emergency Support: 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Quick Links & CTA */}
              <div>
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1.5 h-8 bg-gradient-to-b from-accent to-primary rounded-full"></div>
                    <h4 className="text-2xl font-heading font-bold text-white">Quick Links</h4>
                  </div>
                  <p className="text-gray-400 text-base">Navigate to key sections</p>
                </div>
                
                {/* Quick Links */}
                <div className="mb-8">
                  <div className="space-y-3">
                    {quickLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => scrollToSection(link.id)}
                        className="group flex items-center justify-between w-full text-left p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                      >
                        <span className="text-gray-300 group-hover:text-primary transition-colors font-medium">
                          {link.name}
                        </span>
                        <svg className="w-4 h-4 text-gray-500 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA Card */}
                <div className="bg-gradient-to-br from-primary/20 via-primary/15 to-accent/20 rounded-2xl border border-primary/30 backdrop-blur-sm p-6 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent rounded-full -translate-y-12 translate-x-12 blur-xl"></div>
                  </div>
                  
                  <div className="relative">
                    <h5 className="text-xl font-heading font-bold text-white mb-3">
                      Ready to Get Started?
                    </h5>
                    <p className="text-gray-300 text-base mb-6 leading-relaxed">
                      Contact us today for a free consultation on your commissioning and sustainability needs.
                    </p>
                    <a 
                      href="mailto:info@cxsy.org"
                      className="group bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-3 text-base"
                    >
                      <span>Start Your Project</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <p className="text-gray-400 text-base font-medium">
                  © 2025 CxSy Consulting. All Rights Reserved.
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  Professional Commissioning & Sustainability Excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;