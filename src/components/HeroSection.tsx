import { Button } from "@/components/ui/button";
import heroDocuments from "@/assets/hero-documents.png";
import waveBg from "@/assets/wave-bg.png";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${waveBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.5,
        }}
      />
      
      <div className="container-main section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                AI-Powered
                <br />
                <span className="text-foreground">Document Automation</span>
                <br />
                <span className="text-accent">&amp; Fraud Detection</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Enhance security, accuracy, and efficiency with our cutting-edge AI solutions for seamless document processing and fraud prevention.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg">
                Get a Demo
              </Button>
              <Button variant="heroOutline" size="lg">
                Explore Solutions
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-up delay-200">
            <div className="relative">
              <img
                src={heroDocuments}
                alt="Document Processing"
                className="w-full max-w-lg mx-auto animate-float"
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Dot pattern decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 dot-pattern opacity-30" />
    </section>
  );
};

export default HeroSection;
