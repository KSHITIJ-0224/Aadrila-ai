import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/aadrila-logo.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAboutPage = location.pathname === "/about";

  const navLinks = [
    { name: "Home", href: isAboutPage ? "/" : "#home", isRoute: isAboutPage },
    { name: "Industries", href: isAboutPage ? "/#industries" : "#industries", isRoute: false },
    { name: "Products", href: isAboutPage ? "/#products" : "#products", isRoute: false },
    { name: "Blog", href: isAboutPage ? "/#blogs" : "#blogs", isRoute: false },
    { name: "Contact Us", href: isAboutPage ? "/#contact" : "#contact", isRoute: false },
    { name: "About Us", href: "/about", isRoute: true },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container-main section-padding !py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center">
          <img src={logo} alt="AADRILA Technologies" className="h-10 md:h-12 w-auto" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href 
                    ? 'text-primary' 
                    : 'text-foreground/80 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            )
          ))}
        </div>

        <div className="hidden md:block">
          <Button variant="hero" size="sm">
            Get a Demo
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-medium animate-fade-in">
          <div className="container-main py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium py-2 transition-colors ${
                    location.pathname === link.href 
                      ? 'text-primary' 
                      : 'text-foreground/80 hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary py-2 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              )
            ))}
            <Button variant="hero" size="sm" className="mt-2">
              Get a Demo
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
