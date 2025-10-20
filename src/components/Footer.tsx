import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import logo from "@/assets/img_logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img src={logo} alt="Syndicate Prints" className="h-24 w-auto mb-4" />
            <p className="text-sm text-primary-foreground/80">
              All kinds of print work in one place. Professional printing and creative solutions in Royapettah.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-accent transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/printing" className="hover:text-accent transition-colors">
                  Printing Services
                </Link>
              </li>
              <li>
                <Link to="/design" className="hover:text-accent transition-colors">
                  Design & Creative
                </Link>
              </li>
              <li>
                <Link to="/binding" className="hover:text-accent transition-colors">
                  Binding & Finishing
                </Link>
              </li>
              <li>
                <Link to="/digital" className="hover:text-accent transition-colors">
                  Digital Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>New No. 225, Old No. 98, Bharathi Salai, Bharath Mansion Basement, (Opp. Zambazzar Police Station), Royapettah, Chennai - 600 014.</span>
              </li>
              <li>
                <a
                  href="tel:+919840031990"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 98400 31990</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:printsyndicate2023@gmail.com"
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>printsyndicate2023@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="font-medium">GSTIN:</span>
                <span>33ALSPS7215E1ZW</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Syndicate Prints. All rights reserved.</p>
          <p className="mt-2">
            Developed by{" "}
            <a 
              href="https://www.linkedin.com/in/aabid-ibrahim-s" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors font-medium"
            >
              Aabid Ibrahim
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;