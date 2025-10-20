import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, Palette, Layers, Zap, Users, Award, CheckCircle, Eye, Lightbulb, Target, Settings, Star, Brush, PenTool, Monitor } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";
import designImage from "@/assets/design-services.jpg";

const DesignServices = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const featuredSection = useScrollAnimation({ threshold: 0.2 });
  const servicesSection = useScrollAnimation({ threshold: 0.2 });
  const processSection = useScrollAnimation({ threshold: 0.2 });
  const toolsSection = useScrollAnimation({ threshold: 0.2 });
  const portfolioSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setServiceRef, visibleItems: serviceVisible } = useScrollAnimationGroup(5);
  const { setElementRef: setProcessRef, visibleItems: processVisible } = useScrollAnimationGroup(4);
  const { setElementRef: setToolRef, visibleItems: toolVisible } = useScrollAnimationGroup(6);
  const { setElementRef: setPortfolioRef, visibleItems: portfolioVisible } = useScrollAnimationGroup(4);

  const services = [
    {
      title: "Calendars",
      description: "Custom wall and desk calendars with professional design and high-quality printing.",
      features: ["Wall Calendars", "Desk Calendars", "Custom Dates", "Corporate Branding"],
    },
    {
      title: "Business Cards",
      description: "Professional business cards that make a lasting impression with premium finishes.",
      features: ["Multiple Finishes", "Custom Design", "Premium Paper", "Quick Turnaround"],
    },
    {
      title: "Flyers & Brochures",
      description: "Eye-catching flyers and informative brochures to promote your business effectively.",
      features: ["Creative Design", "Various Sizes", "Bulk Orders", "Fast Delivery"],
    },
    {
      title: "Invitations",
      description: "Beautiful wedding, event, and party invitations with elegant designs and finishes.",
      features: ["Wedding Cards", "Event Invites", "Custom Design", "Premium Finishes"],
    },
    {
      title: "ID Cards",
      description: "Professional ID cards for employees, students, and members with secure printing.",
      features: ["PVC Cards", "Laminated", "Photo Quality", "Bulk Orders"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navigation />
      
      <main className="flex-1 overflow-x-hidden pt-16 lg:pt-20">
        {/* Hero Section */}
        <section ref={heroSection.elementRef} className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-800 ${heroSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Design & Creative Services
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Creative design solutions that bring your ideas to life with professional execution
            </p>
          </div>
        </section>

        {/* Design Overview Section */}
        <section ref={featuredSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image on Left */}
              <div className={`transition-all duration-800 ${featuredSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}>
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <img
                    src={designImage}
                    alt="Design Services"
                    className="w-full h-auto hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              
              {/* Content on Right */}
              <div className={`transition-all duration-800 delay-200 ${featuredSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">Creative Design Excellence</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Transform your brand identity with our comprehensive design services. From concept to completion, 
                  we create visually stunning designs that communicate your message effectively and leave a lasting impression.
                </p>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Brush className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Custom Design Solutions</h3>
                      <p className="text-muted-foreground">
                        Tailored designs that reflect your unique brand personality and business objectives
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Palette className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Brand Consistency</h3>
                      <p className="text-muted-foreground">
                        Cohesive visual identity across all your marketing materials and touchpoints
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <PenTool className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Professional Quality</h3>
                      <p className="text-muted-foreground">
                        Print-ready designs optimized for high-quality reproduction and professional results
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">1000+</div>
                    <div className="text-sm text-muted-foreground">Designs Created</div>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">98%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">24h</div>
                    <div className="text-sm text-muted-foreground">Fast Turnaround</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section ref={servicesSection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${servicesSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">What We Design</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From concept to completion, we handle all your design and printing needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Card 
                  key={service.title} 
                  ref={(el) => setServiceRef(index)(el)}
                  className={`border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                    serviceVisible[index] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                    
                    <div className="space-y-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process Section */}
        <section ref={processSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${processSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Design Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A systematic approach to bring your creative vision to life
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description: "Understanding your vision, brand, and requirements",
                  icon: Eye
                },
                {
                  step: "02", 
                  title: "Concept Design",
                  description: "Creating initial concepts and design mockups",
                  icon: Lightbulb
                },
                {
                  step: "03",
                  title: "Refinement",
                  description: "Perfecting the design based on your feedback",
                  icon: Target
                },
                {
                  step: "04",
                  title: "Final Delivery",
                  description: "Print-ready files and production execution",
                  icon: CheckCircle
                }
              ].map((item, index) => (
                <div 
                  key={item.step}
                  ref={(el) => setProcessRef(index)(el)}
                  className={`text-center transition-all duration-600 ${
                    processVisible[index] ? 'animate-bounce' : 'opacity-0 translate-y-12'
                  }`}>
                  <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                    <item.icon className="h-10 w-10 text-accent" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Tools & Software Section */}
        <section ref={toolsSection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${toolsSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Design Tools</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We use industry-leading software and tools for exceptional design quality
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Brush,
                  title: "Adobe Creative Suite",
                  description: "Photoshop, Illustrator, InDesign for professional design work",
                  features: ["Photo Editing", "Vector Graphics", "Layout Design"]
                },
                {
                  icon: PenTool,
                  title: "Custom Illustrations",
                  description: "Hand-crafted illustrations and graphics tailored to your brand",
                  features: ["Logo Design", "Icon Creation", "Brand Elements"]
                },
                {
                  icon: Palette,
                  title: "Color Theory",
                  description: "Expert color selection and brand-consistent palettes",
                  features: ["Brand Colors", "Print Colors", "Color Psychology"]
                },
                {
                  icon: Layers,
                  title: "Typography",
                  description: "Professional font selection and text layout design",
                  features: ["Font Pairing", "Hierarchy", "Readability"]
                },
                {
                  icon: Monitor,
                  title: "Digital Mockups",
                  description: "Realistic previews of your designs before printing",
                  features: ["3D Mockups", "Real Previews", "Client Approval"]
                },
                {
                  icon: Settings,
                  title: "Print Optimization",
                  description: "Files optimized for high-quality printing results",
                  features: ["Color Profiles", "Resolution", "Print Ready"]
                }
              ].map((tool, index) => (
                <Card 
                  key={tool.title}
                  ref={(el) => setToolRef(index)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    toolVisible[index] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8 rotate-6'
                  }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <tool.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold">{tool.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm">{tool.description}</p>
                  <div className="space-y-2">
                    {tool.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Star className="w-3 h-3 text-accent fill-current" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Design Portfolio Showcase */}
        <section ref={portfolioSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${portfolioSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Design Excellence</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Showcasing our commitment to quality and creativity
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Design Features */}
              <div className={`space-y-6 transition-all duration-800 ${portfolioSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-12'}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Award-Winning Designs</h3>
                    <p className="text-muted-foreground">Our creative team has won multiple design awards for innovative and impactful visual communications.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Client-Centered Approach</h3>
                    <p className="text-muted-foreground">Every design is tailored to your brand identity and target audience for maximum impact and engagement.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Fast Turnaround</h3>
                    <p className="text-muted-foreground">Quick design iterations and revisions to meet your deadlines without compromising on quality.</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className={`grid grid-cols-2 gap-6 transition-all duration-800 delay-400 ${portfolioSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
                <Card 
                  ref={(el) => setPortfolioRef(0)(el)}
                  className={`text-center p-6 bg-primary text-primary-foreground transition-all duration-500 ${
                    portfolioVisible[0] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">1000+</div>
                  <div className="text-sm opacity-90">Designs Created</div>
                </Card>
                <Card 
                  ref={(el) => setPortfolioRef(1)(el)}
                  className={`text-center p-6 bg-accent text-accent-foreground transition-all duration-500 ${
                    portfolioVisible[1] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm">Client Satisfaction</div>
                </Card>
                <Card 
                  ref={(el) => setPortfolioRef(2)(el)}
                  className={`text-center p-6 border-2 border-accent transition-all duration-500 ${
                    portfolioVisible[2] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2 text-accent">24h</div>
                  <div className="text-sm text-muted-foreground">Average Turnaround</div>
                </Card>
                <Card 
                  ref={(el) => setPortfolioRef(3)(el)}
                  className={`text-center p-6 bg-secondary-foreground text-secondary transition-all duration-500 ${
                    portfolioVisible[3] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">5+</div>
                  <div className="text-sm">Design Awards</div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Have a Design in Mind?</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Send us your requirements and we'll create a custom design that perfectly matches your vision
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <a href="/contact" rel="noopener noreferrer">
                  Discuss Your Project
                </a>
              </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DesignServices;