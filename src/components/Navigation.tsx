import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const location = useLocation();

  const services = [
    { name: "Printing Services", path: "/printing" },
    { name: "Design & Creative", path: "/design" },
    { name: "Binding & Finishing", path: "/binding" },
    { name: "Digital Services", path: "/digital" },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isServiceActive = () => services.some(s => location.pathname === s.path);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Syndicate Prints" className="h-16 lg:h-20 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`font-medium transition-colors hover:text-accent ${
                isActive("/") ? "text-accent" : "text-foreground"
              }`}
            >
              Home
            </Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowServices(true)}
              onMouseLeave={() => setShowServices(false)}
            >
              <button 
                onClick={() => setShowServices(!showServices)}
                className={`font-medium transition-all duration-200 hover:text-accent flex items-center gap-1 ${
                  isServiceActive() ? "text-accent" : "text-foreground"
                }`}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showServices ? 'rotate-180' : ''}`} />
              </button>
              
              {showServices && (
                <>
                  {/* Backdrop */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowServices(false)}
                  ></div>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute top-full left-0 mt-3 w-64 bg-white border border-gray-200 rounded-xl shadow-xl py-3 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Our Services</h3>
                    </div>
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        onClick={() => setShowServices(false)}
                        className="group flex items-center px-4 py-3 text-foreground hover:bg-accent/5 hover:text-accent transition-all duration-200 border-l-3 border-transparent hover:border-accent"
                      >
                        <div className="flex-1">
                          <div className="font-medium group-hover:translate-x-1 transition-transform duration-200">
                            {service.name}
                          </div>
                        </div>
                        <ChevronDown className="h-4 w-4 -rotate-90 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <Link
              to="/portfolio"
              className={`font-medium transition-colors hover:text-accent ${
                isActive("/portfolio") ? "text-accent" : "text-foreground"
              }`}
            >
              Portfolio
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors hover:text-accent ${
                isActive("/about") ? "text-accent" : "text-foreground"
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`font-medium transition-colors hover:text-accent ${
                isActive("/contact") ? "text-accent" : "text-foreground"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Desktop Contact */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919840031990"
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">Call Us</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t animate-fade-in">
            <div className="flex flex-col gap-3">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive("/") ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                Home
              </Link>
              
              <div className="px-4 py-2">
                <div className="text-muted-foreground text-sm font-semibold mb-2">Services</div>
                <div className="pl-4 space-y-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className={`block py-1 font-medium transition-colors ${
                        isActive(service.path) ? "text-accent" : "text-foreground hover:text-accent"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/portfolio"
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive("/portfolio") ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                Portfolio
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive("/about") ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive("/contact") ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                Contact
              </Link>
              <div className="flex flex-col gap-2 px-4 pt-2 border-t mt-2">
                <a
                  href="tel:+919840031990"
                  className="flex items-center gap-2 py-2 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span className="font-medium">+91 98400 31990</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;