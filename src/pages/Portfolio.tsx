import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, X, Calendar, Users, Clock, Award, Eye, ArrowRight, Target } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";
import businessCards from "@/assets/portfolio-business-cards.jpg";
import flyers from "@/assets/portfolio-flyers.jpg";
import invitations from "@/assets/portfolio-invitations.jpg";
import calendars from "@/assets/portfolio-calendars.jpg";

const Portfolio = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const portfolioSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });
  const servicesSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for portfolio items
  const { setElementRef: setPortfolioRef, visibleItems: portfolioVisible } = useScrollAnimationGroup(8);

  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const portfolioItems = [
    {
      id: 1,
      image: businessCards,
      title: "Business Cards",
      category: "Design & Print",
      company: "TechVision Solutions",
      description: "Professional business cards with various finishes including matte, glossy, and metallic options",
      details: {
        client: "TechVision Solutions",
        project: "Corporate Identity Package",
        duration: "5 days",
        quantity: "1000 cards",
        services: ["Custom Design", "Premium Cardstock", "Matte Lamination", "Spot UV"],
        challenge: "Create a modern, tech-forward business card design that reflects the company's innovative approach while maintaining professional credibility.",
        solution: "Designed minimalist cards with clean typography, subtle geometric patterns, and premium matte finish with spot UV logo treatment.",
        result: "Increased brand recognition and professional image, leading to 30% more business inquiries."
      }
    },
    {
      id: 2,
      image: flyers,
      title: "Marketing Flyers",
      category: "Marketing Materials",
      company: "FreshMart Grocery",
      description: "Eye-catching flyers and informative brochures for effective marketing campaigns",
      details: {
        client: "FreshMart Grocery",
        project: "Weekly Promotional Campaign",
        duration: "3 days",
        quantity: "5000 flyers",
        services: ["Graphic Design", "Full Color Printing", "Bulk Distribution"],
        challenge: "Design weekly promotional flyers that stand out in mailboxes and drive foot traffic to the store.",
        solution: "Created vibrant, food-focused designs with clear pricing, attractive product photography, and compelling call-to-action elements.",
        result: "25% increase in weekly sales and improved customer engagement with promotional offers."
      }
    },
    {
      id: 3,
      image: invitations,
      title: "Wedding Invitations",
      category: "Special Events",
      company: "Sarah & Michael's Wedding",
      description: "Elegant wedding invitations with premium finishes and custom designs",
      details: {
        client: "Sarah & Michael Thompson",
        project: "Wedding Invitation Suite",
        duration: "10 days",
        quantity: "200 invitations",
        services: ["Custom Design", "Letterpress Printing", "Gold Foil Stamping", "RSVP Cards"],
        challenge: "Create elegant, timeless wedding invitations that reflect the couple's romantic garden theme.",
        solution: "Designed botanical-inspired invitations with hand-drawn floral elements, gold foil accents, and premium paper stock.",
        result: "Guests praised the beautiful invitations, setting the perfect tone for an unforgettable wedding celebration."
      }
    },
    {
      id: 4,
      image: calendars,
      title: "Corporate Calendars",
      category: "Corporate Materials",
      company: "BuildRight Construction",
      description: "Professional wall and desk calendars with custom branding and design",
      details: {
        client: "BuildRight Construction",
        project: "2024 Corporate Calendar",
        duration: "7 days",
        quantity: "500 calendars",
        services: ["Custom Photography", "Layout Design", "Wire-O Binding", "UV Coating"],
        challenge: "Create professional calendars showcasing completed projects while serving as effective marketing tools.",
        solution: "Designed calendars featuring high-quality project photography, company branding, and practical layout for daily use.",
        result: "Enhanced brand visibility in client offices and generated new project inquiries throughout the year."
      }
    },
    {
      id: 5,
      image: businessCards,
      title: "Premium Cards",
      category: "Specialty Printing",
      company: "Luxe Boutique",
      description: "Luxury business cards with special finishes like embossing and foil stamping",
      details: {
        client: "Luxe Boutique",
        project: "Premium Business Cards",
        duration: "8 days",
        quantity: "300 cards",
        services: ["Embossed Design", "Rose Gold Foil", "Thick Cardstock", "Custom Die-Cut"],
        challenge: "Create luxury business cards that reflect the high-end nature of the boutique brand.",
        solution: "Designed sophisticated cards with embossed logo, rose gold foil accents, and unique die-cut shape.",
        result: "Cards became conversation starters, enhancing brand perception and customer referrals."
      }
    },
    {
      id: 6,
      image: flyers,
      title: "Event Posters",
      category: "Large Format",
      company: "City Music Festival",
      description: "High-quality posters for events, promotions, and announcements",
      details: {
        client: "City Music Festival",
        project: "Festival Promotion Campaign",
        duration: "4 days",
        quantity: "1000 posters",
        services: ["Large Format Printing", "Weather-Resistant Material", "Vibrant Colors"],
        challenge: "Create eye-catching posters that capture the energy of the music festival and attract attendees.",
        solution: "Designed dynamic posters with bold typography, vibrant colors, and festival lineup information.",
        result: "Successful festival promotion leading to sold-out weekend passes and increased brand awareness."
      }
    },
    {
      id: 7,
      image: invitations,
      title: "Birthday Invitations",
      category: "Special Events",
      company: "Emma's 5th Birthday",
      description: "Custom invitations for birthdays, anniversaries, and special celebrations",
      details: {
        client: "The Johnson Family",
        project: "Princess-Themed Birthday Party",
        duration: "3 days",
        quantity: "50 invitations",
        services: ["Custom Illustration", "Glitter Accents", "Shaped Die-Cut", "Matching Envelopes"],
        challenge: "Create magical princess-themed invitations for a 5-year-old's birthday party.",
        solution: "Designed whimsical invitations with custom princess illustrations, glitter details, and castle-shaped die-cuts.",
        result: "Delighted birthday girl and parents, with guests excited about the upcoming celebration."
      }
    },
    {
      id: 8,
      image: calendars,
      title: "Photo Calendars",
      category: "Personalized",
      company: "The Anderson Family",
      description: "Custom photo calendars with personal or professional images",
      details: {
        client: "The Anderson Family",
        project: "Family Photo Calendar 2024",
        duration: "5 days",
        quantity: "20 calendars",
        services: ["Photo Enhancement", "Custom Layout", "Premium Paper", "Spiral Binding"],
        challenge: "Create personalized family calendars featuring precious memories from throughout the year.",
        solution: "Designed monthly layouts showcasing family photos with important dates and anniversaries highlighted.",
        result: "Cherished family keepsakes that were gifted to grandparents and relatives, preserving precious memories."
      }
    },
  ];

  // Get unique categories for filter buttons
  const categories = ["All", ...Array.from(new Set(portfolioItems.map(item => item.category)))];

  // Filter portfolio items based on active filter
  const filteredItems = activeFilter === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navigation />
      
      <main className="flex-1 overflow-x-hidden pt-16 lg:pt-20">
        {/* Hero Section */}
        <section ref={heroSection.elementRef} className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-800 ${heroSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Our Portfolio
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Explore our collection of high-quality printing and design projects for real clients
            </p>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section ref={portfolioSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${portfolioSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Click on any project to see detailed case studies and results
              </p>
              
              {/* Filter Buttons */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={activeFilter === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(category)}
                    className={`transition-all duration-300 hover:scale-105 ${
                      activeFilter === category 
                        ? 'bg-accent hover:bg-accent/90 text-black shadow-lg' 
                        : 'hover:bg-blue-900 hover:text-white hover:border-blue-900'
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              
              {/* Results Count */}
              <div className="text-center mb-8">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredItems.length} of {portfolioItems.length} projects
                  {activeFilter !== "All" && (
                    <span className="ml-2 px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                      {activeFilter}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => setPortfolioRef(index)(el)}
                  className={`group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer ${
                    portfolioVisible[index] ? 'animate-scale-in' : 'opacity-0 scale-90'
                  }`}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => setSelectedProject(item.id)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent transition-opacity duration-300 ${
                      hoveredItem === item.id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground">
                      <p className="text-xs text-accent-foreground mb-1">{item.category}</p>
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-xs opacity-75 mb-2">{item.company}</p>
                      {hoveredItem === item.id && (
                        <div className="animate-in fade-in slide-in-from-bottom-2">
                          <p className="text-sm opacity-90 line-clamp-2 mb-2">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-1 text-xs opacity-75">
                            <Eye className="h-3 w-3" />
                            <span>Click for details</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 slide-in-from-bottom-4">
              {(() => {
                const project = portfolioItems.find(item => item.id === selectedProject);
                if (!project) return null;
                
                return (
                  <div>
                    {/* Modal Header */}
                    <div className="relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 object-cover"
                      />
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <div className="text-white">
                          <p className="text-sm opacity-75 mb-1">{project.category}</p>
                          <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                          <p className="text-lg opacity-90">{project.company}</p>
                        </div>
                      </div>
                    </div>

                    {/* Modal Content */}
                    <div className="p-6">
                      {/* Project Overview */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <Card>
                          <CardContent className="p-4 text-center">
                            <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                            <div className="font-semibold">{project.details.duration}</div>
                            <div className="text-sm text-muted-foreground">Duration</div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4 text-center">
                            <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                            <div className="font-semibold">{project.details.quantity}</div>
                            <div className="text-sm text-muted-foreground">Quantity</div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4 text-center">
                            <Award className="h-8 w-8 text-accent mx-auto mb-2" />
                            <div className="font-semibold">{project.details.client}</div>
                            <div className="text-sm text-muted-foreground">Client</div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Services */}
                      <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-4">Services Provided</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.details.services.map((service, idx) => (
                            <span key={idx} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Challenge, Solution, Result */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                            <Target className="h-5 w-5 text-accent" />
                            Challenge
                          </h3>
                          <p className="text-muted-foreground">{project.details.challenge}</p>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                            <ArrowRight className="h-5 w-5 text-accent" />
                            Solution
                          </h3>
                          <p className="text-muted-foreground">{project.details.solution}</p>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                            <Award className="h-5 w-5 text-accent" />
                            Result
                          </h3>
                          <p className="text-muted-foreground">{project.details.result}</p>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="mt-8 pt-6 border-t text-center">
                        <h4 className="text-lg font-semibold mb-4">Interested in a similar project?</h4>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                          <Button asChild className="bg-accent hover:bg-accent/90">
                            <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                              <MessageCircle className="mr-2 h-4 w-4" />
                              Discuss Your Project
                            </a>
                          </Button>
                          <Button asChild variant="outline">
                            <a href="mailto:printsyndicate2023@gmail.com">
                              <Mail className="mr-2 h-4 w-4" />
                              Get Quote
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section ref={ctaSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className={`text-3xl font-bold mb-4 transition-all duration-800 ${ctaSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Like What You See?
            </h2>
            <p className={`text-lg text-muted-foreground mb-6 max-w-2xl mx-auto transition-all duration-800 delay-200 ${ctaSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Request a similar design or tell us about your project requirements. We will get back to you within 24 hours.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-600 delay-400 ${ctaSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Request Similar Design
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="mailto:printsyndicate2023@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Your Requirements
                </a>
              </Button>
            </div>
          </div>
        </section>
        {/* Services Link */}
        <section ref={servicesSection.elementRef} className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className={`text-2xl font-bold mb-4 transition-all duration-800 ${servicesSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Interested in Our Services?
            </h2>
            <p className={`text-muted-foreground mb-6 transition-all duration-800 delay-200 ${servicesSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
              Learn more about what we offer and how we can help bring your ideas to life
            </p>
            <div className={`flex flex-wrap gap-4 justify-center transition-all duration-600 delay-400 ${servicesSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <Button asChild variant="outline">
                <a href="/printing">Printing Services</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/design">Design Services</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/binding">Binding Services</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/digital">Digital Services</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;