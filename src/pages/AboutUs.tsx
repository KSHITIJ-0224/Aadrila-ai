import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import img1 from "@/assets/1.png";
import img2 from "@/assets/2.png";
import img3 from "@/assets/3.png";


const VisionIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="28" stroke="#E86F2A" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="30" cy="30" r="20" fill="#F5F7FA" />
    <circle cx="30" cy="30" r="12" stroke="#4A6FA5" strokeWidth="2" />
    <circle cx="30" cy="30" r="6" fill="#4A6FA5" />
    <path d="M30 10 L30 14" stroke="#E86F2A" strokeWidth="2" />
    <path d="M30 46 L30 50" stroke="#E86F2A" strokeWidth="2" />
    <path d="M10 30 L14 30" stroke="#E86F2A" strokeWidth="2" />
    <path d="M46 30 L50 30" stroke="#E86F2A" strokeWidth="2" />
  </svg>
);

const MissionIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="28" stroke="#E86F2A" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="30" cy="30" r="20" fill="#F5F7FA" />
    <path d="M22 30 L28 36 L38 24" stroke="#4A6FA5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="30" cy="30" r="14" stroke="#4A6FA5" strokeWidth="2" />
    <path d="M30 8 L30 12" stroke="#E86F2A" strokeWidth="2" />
    <path d="M30 48 L30 52" stroke="#E86F2A" strokeWidth="2" />
    <path d="M8 30 L12 30" stroke="#E86F2A" strokeWidth="2" />
    <path d="M48 30 L52 30" stroke="#E86F2A" strokeWidth="2" />
  </svg>
);

const DotPattern = ({ className }: { className?: string }) => (
  <div className={`grid grid-cols-5 gap-2 ${className}`}>
    {Array.from({ length: 20 }).map((_, i) => (
      <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary/30" />
    ))}
  </div>
);

const teamMembers = [
  {
    id: 1,
    name: "MANSI SHUKLA",
    role: "CEO FutureSphere",
    image: img1,
    quote: "For this time-constrained generation in a NOW economy, we would want to play our parts. We intend to make Banking not feel out of place."
  },
  {
    id: 2,
    name: "PRIYA SHARMA",
    role: "CTO TechVision",
    image: img2,
    quote: "Innovation drives us forward. We're committed to building technology that transforms how businesses handle documents."
  },
  {
    id: 3,
    name: "RAHUL PATEL",
    role: "Lead Developer",
    image: img3,
    quote: "Our mission is to simplify complex processes through intelligent automation and cutting-edge AI solutions."
  }
];

const AboutUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === 0 ? teamMembers.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev === teamMembers.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const getVisibleMembers = () => {
    const prev = activeIndex === 0 ? teamMembers.length - 1 : activeIndex - 1;
    const next = activeIndex === teamMembers.length - 1 ? 0 : activeIndex + 1;
    return [teamMembers[prev], teamMembers[activeIndex], teamMembers[next]];
  };

  const visibleMembers = getVisibleMembers();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        {/* Wave Background */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
            <path 
              d="M0,100 C360,200 720,0 1080,100 C1260,150 1380,100 1440,100 L1440,600 L0,600 Z" 
              fill="url(#waveGradient)" 
              opacity="0.3"
            />
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--primary-light))" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container-main section-padding relative z-10">
          {/* About Us Title */}
          <div className="text-center mb-16">
            <div className="inline-block bg-white rounded-3xl px-12 py-8 shadow-lg">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">About Us</h1>
              <p className="text-primary font-medium italic">Meet the Minds Shaping Document Automation.</p>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Vision */}
            <div className="flex items-center gap-6 bg-primary/10 rounded-2xl p-6">
              <p className="text-sm text-foreground/80 flex-1">
                To redefine document management with cutting-edge technology that ensures accuracy, efficiency, and trust.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-px h-12 bg-accent"></div>
                <span className="font-bold text-foreground">Our<br/>Vision</span>
              </div>
              <VisionIcon />
            </div>

            {/* Mission */}
            <div className="flex items-center gap-6 bg-white rounded-2xl p-6 shadow-lg">
              <MissionIcon />
              <div className="flex items-center gap-3">
                <span className="font-bold text-foreground">Our<br/>Mission</span>
                <div className="w-px h-12 bg-accent"></div>
              </div>
              <p className="text-sm text-foreground/80 flex-1">
                To redefine document management with cutting-edge technology that ensures accuracy, efficiency, and trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Wave */}
        <div className="absolute top-0 left-0 right-0 h-64 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path 
              d="M0,100 Q360,0 720,100 T1440,100 L1440,200 L0,200 Z" 
              fill="hsl(var(--primary))"
            />
          </svg>
        </div>

        <div className="container-main section-padding relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet our team</h2>
            <p className="text-primary italic max-w-2xl mx-auto">
              Meet our passionate and talented team, committed to delivering exceptional results, driving innovation, and transforming your vision into reality.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-2 mb-8">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Team Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <DotPattern className="absolute -right-20 top-20 opacity-50" />
            
            {/* Team Members Display */}
            <div className="flex items-end justify-center gap-8 mb-8 min-h-[300px]">
              {visibleMembers.map((member, index) => {
                const isCenter = index === 1;
                return (
                  <div 
                    key={member.id}
                    className={`transition-all duration-500 ease-out ${
                      isCenter 
                        ? 'z-20 transform scale-100' 
                        : 'z-10 transform scale-75 opacity-70'
                    }`}
                  >
                    <div 
                      className={`rounded-full overflow-hidden border-4 transition-all duration-500 ${
                        isCenter 
                          ? 'w-48 h-48 md:w-64 md:h-64 border-accent' 
                          : 'w-24 h-24 md:w-32 md:h-32 border-transparent'
                      }`}
                    >
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Info Card */}
            <div className="relative">
              {/* Arrow Pointer */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-4 w-8 h-8 bg-primary rotate-45"></div>
              
              <div className="bg-primary rounded-2xl px-8 py-10 text-center text-white relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {teamMembers[activeIndex].name}
                </h3>
                <p className="text-accent font-medium italic mb-4">
                  {teamMembers[activeIndex].role}
                </p>
                <p className="text-white/90 max-w-xl mx-auto">
                  {teamMembers[activeIndex].quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 relative">
        <DotPattern className="absolute left-8 top-8 opacity-50" />
        
        <div className="container-main section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Contact Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact Us</h2>
              <p className="text-primary italic mb-8">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-foreground flex items-center gap-2 mb-2">
                    <span className="text-red-500">📍</span>
                    <span className="underline">U.S. Office</span>
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Aadrila Technologies INC,<br />
                    8 The Green, Ste R, in the City of Dover County of Kent Zip Code 19901.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-foreground flex items-center gap-2 mb-2">
                    <span className="text-red-500">📍</span>
                    <span className="underline">India Office</span>
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Aadrila Technologies Private Limited,<br />
                    Unit 707, Lotus Trade Centre, Sahakar Nagar, New Link Road, Near D.N.Nagar, Andheri West, Mumbai, Maharashtra 400053.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Inquiry Type"
                  className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary"
                />
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border/50 focus:outline-none focus:border-primary resize-none"
                />
                <Button variant="hero" className="w-full">
                  Send Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container-main section-padding">
          <p className="text-sm mb-4">
            © 2025 by Aadrila Technologies Private Limited CIN U74993UP2017PTC094688
          </p>
          <p className="text-sm text-white/70">
            Registered Address: R-1 127/K, Sector-K Aliganj, Lucknow, Lucknow,<br />
            Uttar Pradesh, India, 226024
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
