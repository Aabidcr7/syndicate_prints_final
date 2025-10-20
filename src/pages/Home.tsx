import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Printer,
  Palette,
  BookOpen,
  Scan,
  Phone,
  Mail,
  MessageCircle,
  Award,
  Clock,
  Target,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Lightbulb,
  Settings,
  HelpCircle,
  ChevronDown,
  Newspaper,
  ExternalLink,
} from "lucide-react";
import {
  useScrollAnimation,
  useScrollAnimationGroup,
} from "@/hooks/useScrollAnimation";
import { useCounterAnimation } from "@/hooks/useCounterAnimation";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-printing-advanced.jpg";
import businessCards from "@/assets/portfolio-business-cards.jpg";
import flyers from "@/assets/portfolio-flyers.jpg";
import invitations from "@/assets/portfolio-invitations.jpg";
import calendars from "@/assets/portfolio-calendars.jpg";

const Home = () => {
  // Scroll animation hooks
  const servicesSection = useScrollAnimation({ threshold: 0.2 });
  const featuresSection = useScrollAnimation({ threshold: 0.2 });
  const portfolioSection = useScrollAnimation({ threshold: 0.2 });
  const statsSection = useScrollAnimation({ threshold: 0.3 });
  const testimonialsSection = useScrollAnimation({ threshold: 0.2 });
  const processSection = useScrollAnimation({ threshold: 0.2 });
  const technologySection = useScrollAnimation({ threshold: 0.2 });
  const printweekSection = useScrollAnimation({ threshold: 0.2 });
  const faqSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setServiceRef, visibleItems: serviceVisible } =
    useScrollAnimationGroup(4);
  const { setElementRef: setFeatureRef, visibleItems: featureVisible } =
    useScrollAnimationGroup(4);
  const { setElementRef: setPortfolioRef, visibleItems: portfolioVisible } =
    useScrollAnimationGroup(4);
  const { setElementRef: setTestimonialRef, visibleItems: testimonialVisible } =
    useScrollAnimationGroup(3);
  const { setElementRef: setProcessRef, visibleItems: processVisible } =
    useScrollAnimationGroup(4);
  const { setElementRef: setTechRef, visibleItems: techVisible } =
    useScrollAnimationGroup(4);
  const { setElementRef: setFaqRef, visibleItems: faqVisible } =
    useScrollAnimationGroup(4);

  // Counter animations for stats
  const yearsCounter = useCounterAnimation<HTMLDivElement>({
    end: 10,
    suffix: "+",
    duration: 2500,
  });
  const clientsCounter = useCounterAnimation<HTMLDivElement>({
    end: 5000,
    suffix: "+",
    duration: 3000,
    delay: 200,
  });
  const projectsCounter = useCounterAnimation<HTMLDivElement>({
    end: 50000,
    suffix: "+",
    duration: 3500,
    delay: 400,
  });
  const supportCounter = useCounterAnimation<HTMLDivElement>({
    end: 24,
    suffix: "/7",
    duration: 2000,
    delay: 600,
  });

  // Handle scroll animations for elements with scroll-animate class
  useEffect(() => {
    const handleScrollAnimation = () => {
      const elements = document.querySelectorAll(".scroll-animate");
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
          element.classList.add("in-view");
        }
      });
    };

    window.addEventListener("scroll", handleScrollAnimation);
    handleScrollAnimation(); // Check on mount

    return () => window.removeEventListener("scroll", handleScrollAnimation);
  }, []);

  const services = [
    {
      icon: Printer,
      title: "Printing Services",
      description: "Xerox, Offset, UV, Metallic & Synthetic printing",
      link: "/printing",
    },
    {
      icon: Palette,
      title: "Design & Creative",
      description: "Business cards, flyers, invitations & more",
      link: "/design",
    },
    {
      icon: BookOpen,
      title: "Binding & Finishing",
      description: "Book binding, lamination & finishing services",
      link: "/binding",
    },
    {
      icon: Scan,
      title: "Digital Services",
      description: "High-quality scanning & digital solutions",
      link: "/digital",
    },
  ];

  const portfolioItems = [
    { image: businessCards, title: "Business Cards", link: "/portfolio" },
    { image: flyers, title: "Flyers & Brochures", link: "/portfolio" },
    { image: invitations, title: "Invitations", link: "/portfolio" },
    { image: calendars, title: "Calendars", link: "/portfolio" },
  ];

  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Top-notch printing with attention to detail",
    },
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Quick delivery without compromising quality",
    },
    {
      icon: Target,
      title: "Precision Printing",
      description: "Accurate colors and sharp details",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals at your service",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "TechStart Solutions",
      rating: 5,
      text: "Outstanding quality and service! They delivered our business cards and brochures on time with perfect finishing.",
    },
    {
      name: "Priya Sharma",
      company: "Creative Agency",
      rating: 5,
      text: "Best printing service in Chennai. Their attention to detail and customer service is exceptional.",
    },
    {
      name: "Mohammed Ali",
      company: "Local Business",
      rating: 5,
      text: "Reliable and professional. They handle all our printing needs with great care and precision.",
    },
  ];

  const processSteps = [
    {
      icon: MessageCircle,
      title: "Discuss",
      description: "Share your requirements and get expert consultation",
    },
    {
      icon: Palette,
      title: "Design",
      description: "Our team creates or refines your design concepts",
    },
    {
      icon: Settings,
      title: "Print",
      description: "High-quality printing using advanced technology",
    },
    {
      icon: CheckCircle,
      title: "Deliver",
      description: "Quality check and timely delivery to your doorstep",
    },
  ];

  const technologies = [
    {
      icon: Zap,
      title: "UV Printing",
      description: "Vibrant colors with UV-resistant finish",
    },
    {
      icon: Shield,
      title: "Offset Technology",
      description: "High-volume printing with consistent quality",
    },
    {
      icon: Lightbulb,
      title: "Digital Solutions",
      description: "Quick turnaround for small to medium runs",
    },
    {
      icon: Target,
      title: "Metallic Printing",
      description: "Premium metallic finishes for luxury appeal",
    },
  ];

  const faqs = [
    {
      question: "What types of printing services do you offer?",
      answer:
        "We offer Xerox, Offset, UV, Metallic, and Synthetic printing along with design, binding, and digital services.",
    },
    {
      question: "How long does it take to complete a printing job?",
      answer:
        "Turnaround time varies by project size and complexity. Small jobs can be completed within 24 hours, while larger projects may take 3-7 days.",
    },
    {
      question: "Do you provide design services?",
      answer:
        "Yes, we have an expert design team that can create business cards, flyers, brochures, invitations, and other marketing materials.",
    },
    {
      question: "What file formats do you accept?",
      answer:
        "We accept PDF, AI, PSD, JPEG, PNG, and other common design file formats. Our team can also work with your existing designs.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navigation />

      <main className="flex-1 overflow-x-hidden pt-16 lg:pt-20">
        {/* Advanced Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background with Parallax Effect */}
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Professional Printing Services"
              className="w-full h-full object-cover scale-110 animate-pulse-slow"
            />
            {/* Multiple Gradient Overlays for Depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-accent/20"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-primary/30"></div>

            {/* Animated Geometric Shapes */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-float"></div>
            <div className="absolute bottom-32 right-16 w-24 h-24 bg-primary-foreground/10 rounded-full blur-lg animate-bounce"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/30 rotate-45 blur-sm animate-pulse-slow"></div>

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                  backgroundSize: "50px 50px",
                  animation: "shimmer 20s linear infinite",
                }}
              ></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground max-w-4xl">
            {/* Badge/Tag */}
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 sm:px-6 py-2 mb-8 lg:mb-12 animate-fade-in mx-4 sm:mx-0">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium text-white text-center">
                Syndicate Prints - Professional Printing Solutions
              </span>
            </div>

            {/* Main Heading with Advanced Typography */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block text-white text-shadow-lg mb-2">
                <span className="word-reveal animate-word-1">ALL</span>{" "}
                <span className="word-reveal animate-word-2">KINDS</span>{" "}
                <span className="word-reveal animate-word-3">OF</span>
              </span>
              <span className="block text-accent drop-shadow-2xl mb-2 lg:mb-3">
                PRINT WORK
              </span>
              <span
                className="block text-primary-foreground/90 text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-light animate-fade-in"
                style={{ animationDelay: "3s" }}
              >
                ONE PLACE
              </span>
            </h1>

            {/* Enhanced Description */}
            <div className="max-w-4xl mx-auto mb-12 animate-slide-in-left stagger-2">
              {/* <p className="text-xl sm:text-2xl md:text-2xl lg:text-3xl mb-4 font-light text-primary-foreground/95">
                Professional printing and creative solutions
              </p> */}
              <p className="text-lg sm:text-xl lg:text-xl text-primary-foreground/80 max-w-2xl mx-auto px-4 sm:px-0 leading-relaxed">
                Transform your ideas into reality with our state-of-the-art
                printing technology and expert craftsmanship in Royapettah
              </p>
            </div>

            {/* Advanced Button Group */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-scale-in stagger-3">
              <Button
                asChild
                size="lg"
                className="group relative bg-accent hover:bg-accent/90 text-black font-semibold text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 rounded-full shadow-2xl hover:shadow-accent/25 transition-all duration-300 hover:scale-105 overflow-hidden w-full sm:w-auto"
              >
                <Link
                  to="/contact"
                  className="relative z-10 flex items-center gap-3"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="group relative border-2 border-primary-foreground/50 text-black hover:bg-primary-foreground/10 hover:border-primary-foreground font-semibold text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105 bg-white/90 w-full sm:w-auto"
              >
                <Link to="/portfolio" className="flex items-center gap-3">
                  <span>View Our Work</span>
                  <Target className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12 lg:mt-16 opacity-80 animate-fade-in stagger-4 px-4 sm:px-0">
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                <span className="text-xs sm:text-sm font-medium">
                  10+ Years Experience
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                <span className="text-xs sm:text-sm font-medium">
                  5000+ Happy Clients
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                <span className="text-xs sm:text-sm font-medium">
                  24/7 Support
                </span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}

          {/* Floating Action Elements */}
          <div className="absolute top-1/2 right-8 transform -translate-y-1/2 hidden lg:flex flex-col gap-4">
            <a
              href="tel:+919840031990"
              className="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent/30 transition-all duration-300 cursor-pointer animate-float hover:scale-110 group"
              title="Call us now"
            >
              <Phone className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
            </a>
            <a
              href="mailto:printsyndicate2023@gmail.com"
              className="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent/30 transition-all duration-300 cursor-pointer animate-float hover:scale-110 group"
              style={{ animationDelay: "0.5s" }}
              title="Send us an email"
            >
              <Mail className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://wa.me/916383930561"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent/30 transition-all duration-300 cursor-pointer animate-float hover:scale-110 group"
              style={{ animationDelay: "1s" }}
              title="Chat with us on WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
            </a>
          </div>
        </section>

        {/* Services Section */}
        <section
          ref={servicesSection.elementRef}
          className="py-16 lg:py-24 bg-secondary"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-800 ${
                servicesSection.isVisible
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Our Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive printing and creative solutions tailored to your
                needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Link key={service.title} to={service.link} className="group">
                  <Card
                    ref={(el) => setServiceRef(index)(el)}
                    className={`h-full hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer border-2 hover:border-accent hover-lift hover-glow ${
                      serviceVisible[index]
                        ? "animate-scale-in"
                        : "opacity-0 scale-90"
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform animate-pulse-slow">
                        <service.icon
                          className="h-10 w-10 text-accent animate-float"
                          style={{ animationDelay: `${index * 0.5}s` }}
                        />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-800 ${
                featuresSection.isVisible
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Why Choose Us?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We deliver excellence in every print
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  ref={(el) => setFeatureRef(index)(el)}
                  className={`text-center transition-all duration-600 ${
                    featureVisible[index]
                      ? "animate-slide-in-left opacity-100"
                      : "opacity-0 -translate-x-8"
                  }`}
                >
                  <div
                    className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-float"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section
          ref={portfolioSection.elementRef}
          className="py-16 lg:py-24 bg-secondary"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-800 ${
                portfolioSection.isVisible
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Featured Work
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our portfolio of high-quality printing projects
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {portfolioItems.map((item, index) => (
                <Link
                  key={item.title}
                  to={item.link}
                  ref={(el) => setPortfolioRef(index)(el)}
                  className={`group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 hover-scale ${
                    portfolioVisible[index]
                      ? "animate-slide-in-right"
                      : "opacity-0 translate-x-8"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent flex items-end">
                    <h3 className="text-primary-foreground font-semibold text-lg p-4 w-full">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="font-semibold border-2 hover:bg-primary hover:text-primary-foreground"
              >
                <Link to="/portfolio">View Full Portfolio</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section
          ref={statsSection.elementRef}
          className="py-16 lg:py-24 bg-primary text-primary-foreground"
        >
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div
                className={`transition-all duration-600 ${
                  statsSection.isVisible
                    ? "animate-bounce"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  ref={yearsCounter.countRef}
                  className={`text-5xl lg:text-6xl font-bold mb-2 text-accent-foreground transition-all duration-300 ${
                    yearsCounter.isAnimating ? "animate-pulse-slow" : ""
                  }`}
                >
                  {yearsCounter.displayValue}
                </div>
                <div className="text-sm lg:text-base opacity-90">
                  Years Experience
                </div>
              </div>
              <div
                className={`transition-all duration-600 delay-100 ${
                  statsSection.isVisible
                    ? "animate-bounce"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  ref={clientsCounter.countRef}
                  className={`text-5xl lg:text-6xl font-bold mb-2 text-accent-foreground transition-all duration-300 ${
                    clientsCounter.isAnimating ? "animate-pulse-slow" : ""
                  }`}
                >
                  {clientsCounter.displayValue}
                </div>
                <div className="text-sm lg:text-base opacity-90">
                  Happy Clients
                </div>
              </div>
              <div
                className={`transition-all duration-600 delay-200 ${
                  statsSection.isVisible
                    ? "animate-bounce"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  ref={projectsCounter.countRef}
                  className={`text-5xl lg:text-6xl font-bold mb-2 text-accent-foreground transition-all duration-300 ${
                    projectsCounter.isAnimating ? "animate-pulse-slow" : ""
                  }`}
                >
                  {projectsCounter.displayValue}
                </div>
                <div className="text-sm lg:text-base opacity-90">
                  Projects Completed
                </div>
              </div>
              <div
                className={`transition-all duration-600 delay-300 ${
                  statsSection.isVisible
                    ? "animate-bounce"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  ref={supportCounter.countRef}
                  className={`text-5xl lg:text-6xl font-bold mb-2 text-accent-foreground transition-all duration-300 ${
                    supportCounter.isAnimating ? "animate-pulse-slow" : ""
                  }`}
                >
                  {supportCounter.displayValue}
                </div>
                <div className="text-sm lg:text-base opacity-90">
                  Support Available
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          ref={testimonialsSection.elementRef}
          className="py-16 lg:py-24"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-800 ${
                testimonialsSection.isVisible
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                What Our Clients Say
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied
                customers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={testimonial.name}
                  ref={(el) => setTestimonialRef(index)(el)}
                  className={`hover:shadow-xl transition-all duration-500 hover-lift ${
                    testimonialVisible[index]
                      ? "animate-scale-in"
                      : "opacity-0 scale-90"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.company}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section
          ref={processSection.elementRef}
          className="py-16 lg:py-24 bg-secondary"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-1000 ${
                processSection.isVisible
                  ? "animate-slide-in-left"
                  : "opacity-0 -translate-x-12"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                How We Work
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process ensures quality results every time
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  ref={(el) => setProcessRef(index)(el)}
                  className={`text-center relative transition-all duration-700 ${
                    processVisible[index]
                      ? "animate-bounce"
                      : "opacity-0 translate-y-12"
                  }`}
                >
                  <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                    <step.icon className="h-10 w-10 text-accent" />
                    <Badge className="absolute -top-2 -right-2 bg-accent text-black font-bold">
                      {index + 1}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-10 -right-4 h-6 w-6 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section ref={technologySection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-900 ${
                technologySection.isVisible
                  ? "animate-scale-in"
                  : "opacity-0 scale-75"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Advanced Technology
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                State-of-the-art equipment for superior printing quality
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <Card
                  key={tech.title}
                  ref={(el) => setTechRef(index)(el)}
                  className={`hover:shadow-xl transition-all duration-600 hover:-translate-y-2 hover-glow ${
                    techVisible[index]
                      ? "animate-slide-in-left"
                      : "opacity-0 -translate-x-12 rotate-12"
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <tech.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{tech.title}</h3>
                    <p className="text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Printweek News Section */}
        <section
          ref={printweekSection.elementRef}
          className="py-16 lg:py-24 bg-secondary"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-800 ${
                printweekSection.isVisible
                  ? "animate-fade-in-up"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-6">
                <Newspaper className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">
                  Featured in PrintWeek
                </span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Chennai's Syndicate Paper buys Canon
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Chennai-based Syndicate Paper Converter has recently invested in a Canon ImagePress C9010VP.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                14 Apr 2023 | By Rahul Kumar
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Article Content */}
                <div
                  className={`transition-all duration-800 ${
                    printweekSection.isVisible
                      ? "animate-slide-in-left"
                      : "opacity-0 -translate-x-8"
                  }`}
                >
                  <Card className="hover:shadow-xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                          <Award className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">Mohamed Yousuf Sulaiman Sait</h3>
                          <p className="text-sm text-muted-foreground">Syndicate Paper Converter</p>
                        </div>
                      </div>
                      
                      <blockquote className="border-l-4 border-accent pl-4 mb-6 italic text-muted-foreground">
                        "The Canon ImagePress has the best-in-class front-back registration which has helped us offer quality products to our customers. And the machine is backed by excellent service support."
                      </blockquote>

                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          Mohamed Yousuf Sulaiman Sait of Syndicate Paper Converter said the company has been using a Canon ImagePress C6010 for the last nine years and is satisfied with Canon's quality and its approach to service.
                        </p>
                        
                        <p>
                          In the digital printing business for the last 15 years in Chennai's Royapettah, Syndicate Paper Converter provides digital printing services to corporate print partners, offset customers and walk-in customers.
                        </p>
                        
                        <p>
                          Besides the new C9010VP and the existing C6010, the company also has a Xerox 5000.
                        </p>
                      </div>

                      <div className="mt-6 p-4 bg-accent/5 rounded-lg">
                        <h4 className="font-semibold text-sm mb-2 text-accent">Canon ImagePress C9010VP Features:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• High-impact colour with 2400x2400-dpi print resolution</li>
                          <li>• Production speeds up to 90 A4 impressions per minute</li>
                          <li>• 450,000 impressions per month capacity</li>
                          <li>• Media options up to 400-gsm including specialty media</li>
                          <li>• Best-in-class front and back registration</li>
                          <li>• Real-time colour calibration and adjustment</li>
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        <Badge variant="secondary" className="text-xs">Syndicate Paper Converter</Badge>
                        <Badge variant="secondary" className="text-xs">Canon</Badge>
                        <Badge variant="secondary" className="text-xs">Digital Printing</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* PrintWeek Article Iframe */}
                <div
                  className={`transition-all duration-800 delay-200 ${
                    printweekSection.isVisible
                      ? "animate-slide-in-right"
                      : "opacity-0 translate-x-8"
                  }`}
                >
                  <Card className="hover:shadow-xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Read Full Article</h3>
                        <a
                          href="https://www.printweek.in/news/chennais-syndicate-paper-buys-canon--57447"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
                        >
                          <span className="text-sm">View on PrintWeek</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      
                      <a
                        href="https://www.printweek.in/news/chennais-syndicate-paper-buys-canon--57447"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <div className="relative aspect-video bg-muted rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
                          <img
                            src="https://cdni.haymarketmedia.in/utils/ImageResizer.ashx?n=https://img.haymarketmedia.in/printweek/88f69080-4a36-42a0-8fef-1b72f8bedc30_Untitled-1Syndicate.jpg&w=800&h=500&q=70&c=1"
                            alt="Syndicate Paper Converter - Canon ImagePress Investment"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                              <ExternalLink className="w-6 h-6 text-primary" />
                            </div>
                          </div>
                        </div>
                      </a>
                      
                      <div className="mt-4 p-3 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium text-primary">PrintWeek</span> is the leading trade publication for the printing industry, featuring the latest news, technology updates, and industry insights.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {/* Call to Action */}
              <div className="text-center mt-12">
                <div
                  className={`transition-all duration-800 delay-400 ${
                    printweekSection.isVisible
                      ? "animate-fade-in-up"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <p className="text-lg text-muted-foreground mb-6">
                    Discover how our advanced Canon technology can elevate your printing needs
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-black font-semibold"
                  >
                    <Link to="/contact">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Get Your Quote Today
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          ref={faqSection.elementRef}
          className="py-16 lg:py-24"
        >
          <div className="container mx-auto px-4">
            <div
              className={`text-center mb-12 transition-all duration-1000 ${
                faqSection.isVisible
                  ? "animate-slide-in-right"
                  : "opacity-0 translate-x-12"
              }`}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get answers to common questions about our services
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <Card
                  key={index}
                  ref={(el) => setFaqRef(index)(el)}
                  className={`transition-all duration-800 hover-lift ${
                    faqVisible[index]
                      ? "animate-fade-in"
                      : "opacity-0 scale-95 blur-sm"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <HelpCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 scroll-animate transition-all duration-1000 animate-pulse-slow">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto scroll-animate transition-all duration-800 delay-200 animate-shimmer">
              Contact us today for all your printing needs. We're just a message
              away!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate transition-all duration-600 delay-400">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-black font-semibold"
              >
                <a
                  href="https://wa.me/916383930561"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="font-semibold border-2 hover:bg-primary hover:text-primary-foreground"
              >
                <a href="tel:+919840031990">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="font-semibold border-2 hover:bg-primary hover:text-primary-foreground"
              >
                <a href="mailto:printsyndicate2023@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
