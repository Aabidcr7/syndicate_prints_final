import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, Book, Layers, Scissors, Shield, Award, CheckCircle, Clock, Settings, Star, Bookmark, FileText, Package, Zap, Target, Eye } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";
import bindingImage from "@/assets/binding-services.jpg";

const BindingServices = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const featuredSection = useScrollAnimation({ threshold: 0.2 });
  const servicesSection = useScrollAnimation({ threshold: 0.2 });
  const typesSection = useScrollAnimation({ threshold: 0.2 });
  const processSection = useScrollAnimation({ threshold: 0.2 });
  const materialsSection = useScrollAnimation({ threshold: 0.2 });
  const whyChooseSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setServiceRef, visibleItems: serviceVisible } = useScrollAnimationGroup(3);
  const { setElementRef: setTypeRef, visibleItems: typeVisible } = useScrollAnimationGroup(6);
  const { setElementRef: setProcessRef, visibleItems: processVisible } = useScrollAnimationGroup(4);
  const { setElementRef: setMaterialRef, visibleItems: materialVisible } = useScrollAnimationGroup(4);
  const { setElementRef: setWhyChooseRef, visibleItems: whyChooseVisible } = useScrollAnimationGroup(3);

  const services = [
    {
      title: "Book Binding",
      description: "Professional book binding services for reports, manuals, catalogs, and publications.",
      features: ["Hardcover Binding", "Softcover Binding", "Wire-O Binding", "Spiral Binding"],
    },
    {
      title: "Perfect Binding",
      description: "High-quality perfect binding for a professional finish on books and publications.",
      features: ["Professional Finish", "Durable", "Clean Edges", "Multiple Sizes"],
    },
    {
      title: "Lamination",
      description: "Protect and enhance your prints with glossy, matte, or textured lamination.",
      features: ["Glossy Lamination", "Matte Lamination", "Textured Finish", "UV Protection"],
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
              Binding & Finishing Services
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Professional binding and finishing touches that give your projects a polished, lasting quality
            </p>
          </div>
        </section>

        {/* Binding Overview Section */}
        <section ref={featuredSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image on Left */}
              <div className={`transition-all duration-800 ${featuredSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}>
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <img
                    src={bindingImage}
                    alt="Binding Services"
                    className="w-full h-auto hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              
              {/* Content on Right */}
              <div className={`transition-all duration-800 delay-200 ${featuredSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">Professional Document Binding</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Give your documents the professional finish they deserve with our comprehensive binding services. 
                  From simple presentations to complex publications, we provide durable and attractive binding solutions 
                  that enhance the presentation and longevity of your materials.
                </p>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Book className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Multiple Binding Options</h3>
                      <p className="text-muted-foreground">
                        Choose from spiral, comb, perfect binding, and more to suit your specific needs
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Durable Materials</h3>
                      <p className="text-muted-foreground">
                        High-quality covers and binding materials that withstand regular use and handling
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Quick Turnaround</h3>
                      <p className="text-muted-foreground">
                        Fast and efficient binding services with same-day options for urgent projects
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">2000+</div>
                    <div className="text-sm text-muted-foreground">Documents Bound</div>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">15+</div>
                    <div className="text-sm text-muted-foreground">Binding Types</div>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4 text-center flex-1">
                    <div className="text-2xl font-bold text-accent mb-1">12h</div>
                    <div className="text-sm text-muted-foreground">Average Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section ref={servicesSection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${servicesSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Binding Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional finishing services to make your documents stand out
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={service.title} 
                  ref={(el) => setServiceRef(index)(el)}
                  className={`border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                    serviceVisible[index] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    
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

        {/* Binding Types Section */}
        <section ref={typesSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${typesSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Types of Binding We Offer</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose from our comprehensive range of binding options for every need
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Book,
                  title: "Saddle Stitching",
                  description: "Perfect for booklets, brochures, and magazines with folded sheets",
                  features: ["Cost Effective", "Quick Turnaround", "Professional Look"]
                },
                {
                  icon: Layers,
                  title: "Wire-O Binding",
                  description: "Durable spiral binding that lays flat and allows 360° rotation",
                  features: ["Lay Flat Design", "Durable", "Professional"]
                },
                {
                  icon: Bookmark,
                  title: "Comb Binding",
                  description: "Plastic comb binding for easy page addition and removal",
                  features: ["Editable", "Cost Effective", "Various Colors"]
                },
                {
                  icon: FileText,
                  title: "Thermal Binding",
                  description: "Clean, professional binding using heat-activated adhesive",
                  features: ["Clean Finish", "Professional", "Permanent"]
                },
                {
                  icon: Package,
                  title: "Case Binding",
                  description: "Hardcover binding for premium books and publications",
                  features: ["Premium Quality", "Durable", "Professional"]
                },
                {
                  icon: Scissors,
                  title: "Coil Binding",
                  description: "Flexible coil binding for manuals and presentations",
                  features: ["Flexible", "Durable", "Lay Flat"]
                }
              ].map((type, index) => (
                <Card 
                  key={type.title}
                  ref={(el) => setTypeRef(index)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    typeVisible[index] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8 rotate-3'
                  }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <type.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold">{type.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm">{type.description}</p>
                  <div className="space-y-2">
                    {type.features.map((feature) => (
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

        {/* Binding Process Section */}
        <section ref={processSection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${processSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Binding Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional workflow ensuring perfect results every time
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Document Review",
                  description: "Analyzing your document specifications and requirements",
                  icon: Eye
                },
                {
                  step: "02", 
                  title: "Preparation",
                  description: "Preparing materials and setting up binding equipment",
                  icon: Settings
                },
                {
                  step: "03",
                  title: "Binding Process",
                  description: "Professional binding using appropriate techniques",
                  icon: Target
                },
                {
                  step: "04",
                  title: "Quality Check",
                  description: "Final inspection and quality assurance before delivery",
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

        {/* Materials & Quality Section */}
        <section ref={materialsSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${materialsSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Premium Materials & Quality</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We use only the finest materials for lasting durability and professional appearance
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Materials Features */}
              <div className={`space-y-6 transition-all duration-800 ${materialsSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-12'}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Durable Materials</h3>
                    <p className="text-muted-foreground">High-quality covers, spines, and binding materials that withstand regular use and handling.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Professional Finish</h3>
                    <p className="text-muted-foreground">Precision cutting, perfect alignment, and flawless finishing for a professional appearance.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Long-Lasting Quality</h3>
                    <p className="text-muted-foreground">Binding that maintains its integrity over time, ensuring your documents stay secure.</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className={`grid grid-cols-2 gap-6 transition-all duration-800 delay-400 ${materialsSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
                <Card 
                  ref={(el) => setMaterialRef(0)(el)}
                  className={`text-center p-6 bg-primary text-primary-foreground transition-all duration-500 ${
                    materialVisible[0] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">2000+</div>
                  <div className="text-sm opacity-90">Documents Bound</div>
                </Card>
                <Card 
                  ref={(el) => setMaterialRef(1)(el)}
                  className={`text-center p-6 bg-accent text-accent-foreground transition-all duration-500 ${
                    materialVisible[1] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">99%</div>
                  <div className="text-sm">Quality Rate</div>
                </Card>
                <Card 
                  ref={(el) => setMaterialRef(2)(el)}
                  className={`text-center p-6 border-2 border-accent transition-all duration-500 ${
                    materialVisible[2] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2 text-accent">12h</div>
                  <div className="text-sm text-muted-foreground">Average Turnaround</div>
                </Card>
                <Card 
                  ref={(el) => setMaterialRef(3)(el)}
                  className={`text-center p-6 bg-secondary-foreground text-secondary transition-all duration-500 ${
                    materialVisible[3] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">15+</div>
                  <div className="text-sm">Binding Types</div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section ref={whyChooseSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`max-w-3xl mx-auto text-center transition-all duration-800 ${whyChooseSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl font-bold mb-6">Why Our Binding Services?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <Card 
                  ref={(el) => setWhyChooseRef(0)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    whyChooseVisible[0] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg text-accent">Quality Materials</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    We use premium materials for long-lasting, professional results that stand the test of time
                  </p>
                </Card>
                <Card 
                  ref={(el) => setWhyChooseRef(1)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    whyChooseVisible[1] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg text-accent">Expert Craftsmanship</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Skilled technicians with years of experience ensure perfect binding every single time
                  </p>
                </Card>
                <Card 
                  ref={(el) => setWhyChooseRef(2)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    whyChooseVisible[2] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <div className="flex items-center gap-3 mb-3">
                    <Zap className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg text-accent">Quick Turnaround</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Fast service without compromising on quality - most projects completed within 24 hours
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Finish Your Project?</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto opacity-90">
              Contact us for professional binding and finishing services
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                  Get Started
                </a>
              </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BindingServices;