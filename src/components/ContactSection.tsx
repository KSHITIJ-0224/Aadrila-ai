import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  return (
    <section id="contact" className="relative">
      {/* Main Content */}
      <div className="section-padding bg-background">
        <div className="container-main">
          {/* Dot pattern top */}
          <div className="dot-pattern h-20 mb-8" />
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div className="space-y-8 animate-fade-up">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Contact Us
                </h2>
                <p className="text-orange leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.
                </p>
              </div>

              {/* US Office */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange shrink-0" />
                  <h4 className="font-semibold text-foreground underline">U.S. Office</h4>
                </div>
                <div className="pl-6">
                  <p className="text-sm text-muted-foreground">
                    Aadrila Technologies INC,
                  </p>
                  <p className="text-sm text-muted-foreground">
                    8 The Green, Ste R, in the City of Dover County of Kent Zip Code 19901.
                  </p>
                </div>
              </div>

              {/* India Office */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange shrink-0" />
                  <h4 className="font-semibold text-foreground underline">India Office</h4>
                </div>
                <div className="pl-6">
                  <p className="text-sm text-muted-foreground">
                    Aadrila Technologies Private Limited,
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Unit 707, Lotus Trade Centre, Sahakar Nagar, New Link Road, Near D.N.Nagar, Andheri West, Mumbai, Maharashtra 400053.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-up delay-200">
              <form className="bg-card rounded-2xl p-8 shadow-medium space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full Name" className="bg-background rounded-full px-5" />
                  <Input type="email" placeholder="Email" className="bg-background rounded-full px-5" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Phone Number" className="bg-background rounded-full px-5" />
                  <Input placeholder="Company Name" className="bg-background rounded-full px-5" />
                </div>
                <Input placeholder="Inquiry Type" className="bg-background rounded-full px-5" />
                <Textarea
                  placeholder="Message"
                  className="bg-background rounded-2xl px-5 min-h-[140px]"
                />
                <Button variant="hero" size="lg" className="w-full">
                  Send Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-navy text-white py-10">
        <div className="container-main section-padding !py-0 space-y-4">
          <p className="text-sm">
            © 2025 by Aadrila Technologies Private Limited CIN U74999UP2017PTC094688
          </p>
          <p className="text-sm text-white/80">
            Registered Address: B-1, 127/K, Sector-K Aliganj, Lucknow, Lucknow,<br />
            Uttar Pradesh, India, 226024
          </p>
        </div>
      </footer>
    </section>
  );
};

export default ContactSection;
