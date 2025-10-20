import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, Check, Clock, Shield, Award, Zap, Users, Settings, Star, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";
import offsetImage from "@/assets/offset-detail.jpg";
import uvImage from "@/assets/uv-detail.jpg";
import metallicImage from "@/assets/metallic-printing.jpg";
import sy from "@/assets/synt.png"
import xerox from "@/assets/xerox.png"

const PrintingServices = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const servicesSection = useScrollAnimation({ threshold: 0.2 });
  const processSection = useScrollAnimation({ threshold: 0.2 });
  const whyChooseSection = useScrollAnimation({ threshold: 0.2 });
  const qualitySection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setServiceRef, visibleItems: serviceVisible } = useScrollAnimationGroup(5);
  const { setElementRef: setProcessRef, visibleItems: processVisible } = useScrollAnimationGroup(4);
  const { setElementRef: setWhyChooseRef, visibleItems: whyChooseVisible } = useScrollAnimationGroup(6);
  const { setElementRef: setQualityRef, visibleItems: qualityVisible } = useScrollAnimationGroup(4);

  const services = [
    {
      title: "Xerox Printing",
      description: "Fast and reliable xerox services for documents, presentations, and bulk printing needs with exceptional clarity and speed.",
      features: ["Black & White", "Color Printing", "Bulk Orders", "Same Day Service", "Document Binding", "Multiple Sizes"],
      image: xerox,
    },
    {
      title: "Offset Printing",
      description: "High-quality offset printing for large volume projects with superior color accuracy and cost-effectiveness.",
      features: ["Large Volume", "Cost Effective", "High Quality", "Custom Sizes", "Pantone Matching", "Premium Paper"],
      image: offsetImage,
    },
    {
      title: "UV Printing",
      description: "Modern UV printing technology for vibrant, durable prints on various materials with instant drying.",
      features: ["Vibrant Colors", "Durable Finish", "Multiple Materials", "Fast Drying", "Waterproof", "Scratch Resistant"],
      image: uvImage,
    },
    {
      title: "SPL Metallic Printing",
      description: "Premium metallic printing for luxury business cards, invitations, and promotional materials that stand out.",
      features: ["Metallic Finish", "Premium Look", "Multiple Colors", "Luxury Feel", "Embossing Available", "Gold & Silver Foil"],
      image: metallicImage,
    },
    {
      title: "Synthetic Stickers & Sheets",
      description: "Weather-resistant synthetic materials perfect for outdoor use and long-lasting applications in any environment.",
      features: ["Waterproof", "Durable", "Weather Resistant", "Custom Sizes", "UV Protected", "Tear Resistant"],
      image: sy,
    }
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navigation />
      
      <main className="flex-1 overflow-x-hidden pt-16 lg:pt-20">
        {/* Hero Section */}
        <section ref={heroSection.elementRef} className="relative bg-primary text-primary-foreground py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-transparent to-primary"></div>
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className={`text-4xl lg:text-6xl font-bold mb-6 transition-all duration-800 ${heroSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Printing Services
            </h1>
            <p className={`text-lg lg:text-2xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Professional printing solutions with state-of-the-art equipment for all your printing needs
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section ref={servicesSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${servicesSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Printing Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From traditional to cutting-edge printing technologies
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={service.title} 
                  ref={(el) => setServiceRef(index)(el)}
                  className={`overflow-hidden border-2 hover:border-accent transition-all duration-500 hover:shadow-xl ${
                    serviceVisible[index] ? 'animate-scale-in' : 'opacity-0 scale-90'
                  }`}>
                  {service.image && (
                    <div className="h-64 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <Check className="h-3 w-3 text-accent" />
                          </div>
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section ref={processSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${processSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Simple, efficient, and professional workflow
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { step: "01", title: "Consultation", desc: "Discuss your needs" },
                { step: "02", title: "Quote", desc: "Get instant pricing" },
                { step: "03", title: "Production", desc: "We print with care" },
                { step: "04", title: "Delivery", desc: "Fast & reliable" }
              ].map((item, index) => (
                <div 
                  key={item.step} 
                  ref={(el) => setProcessRef(index)(el)}
                  className={`text-center transition-all duration-600 ${
                    processVisible[index] ? 'animate-bounce' : 'opacity-0 translate-y-12'
                  }`}>
                  <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Our Printing Services */}
        <section ref={whyChooseSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${whyChooseSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Our Printing Services?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience the difference with our professional printing expertise
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Clock,
                  title: "Fast Turnaround",
                  description: "Same-day service available for urgent projects. Most orders completed within 24-48 hours with rush options.",
                  highlight: "24-48 Hours"
                },
                {
                  icon: Shield,
                  title: "Quality Guarantee",
                  description: "100% satisfaction guarantee on all printing services. We stand behind our work with quality assurance.",
                  highlight: "100% Guarantee"
                },
                {
                  icon: Award,
                  title: "Expert Craftsmanship",
                  description: "10+ years of printing expertise with skilled professionals who understand your printing needs.",
                  highlight: "10+ Years Experience"
                },
                {
                  icon: Zap,
                  title: "Latest Technology",
                  description: "State-of-the-art printing equipment ensuring crisp, vibrant, and professional results every time.",
                  highlight: "Modern Equipment"
                },
                {
                  icon: Users,
                  title: "Personalized Service",
                  description: "Dedicated support team to guide you through every step of your printing project from start to finish.",
                  highlight: "Personal Touch"
                },
                {
                  icon: Settings,
                  title: "Custom Solutions",
                  description: "Tailored printing solutions for unique requirements. No project is too big or too small for us.",
                  highlight: "Flexible Options"
                }
              ].map((item, index) => (
                <Card 
                  key={item.title} 
                  ref={(el) => setWhyChooseRef(index)(el)}
                  className={`text-center p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    whyChooseVisible[index] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="inline-flex items-center bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                    {item.highlight}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Standards & Certifications */}
        <section ref={qualitySection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${qualitySection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Quality Standards & Materials</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Premium materials and strict quality control for exceptional results
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Quality Features */}
              <div className={`space-y-6 transition-all duration-800 ${qualitySection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-12'}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Premium Paper Quality</h3>
                    <p className="text-muted-foreground">We use only high-grade papers from trusted suppliers including coated, uncoated, and specialty papers for different printing needs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Color Accuracy</h3>
                    <p className="text-muted-foreground">Advanced color management systems ensure consistent and accurate color reproduction across all printing processes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Quality Control</h3>
                    <p className="text-muted-foreground">Every print job undergoes rigorous quality checks before delivery to ensure it meets our high standards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Industry Standards</h3>
                    <p className="text-muted-foreground">We follow international printing standards and best practices to deliver professional-grade results.</p>
                  </div>
                </div>
              </div>

              {/* Stats & Certifications */}
              <div className={`grid grid-cols-2 gap-6 transition-all duration-800 delay-400 ${qualitySection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
                <Card 
                  ref={(el) => setQualityRef(0)(el)}
                  className={`text-center p-6 bg-primary text-primary-foreground transition-all duration-500 ${
                    qualityVisible[0] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">99.9%</div>
                  <div className="text-sm opacity-90">Quality Rate</div>
                </Card>
                <Card 
                  ref={(el) => setQualityRef(1)(el)}
                  className={`text-center p-6 bg-accent text-accent-foreground transition-all duration-500 ${
                    qualityVisible[1] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">5000+</div>
                  <div className="text-sm">Projects Completed</div>
                </Card>
                <Card 
                  ref={(el) => setQualityRef(2)(el)}
                  className={`text-center p-6 border-2 border-accent transition-all duration-500 ${
                    qualityVisible[2] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2 text-accent">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </Card>
                <Card 
                  ref={(el) => setQualityRef(3)(el)}
                  className={`text-center p-6 bg-secondary-foreground text-secondary transition-all duration-500 ${
                    qualityVisible[3] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">10+</div>
                  <div className="text-sm">Years Experience</div>
                </Card>

                <div className="col-span-2 mt-6">
                  <h4 className="text-lg font-semibold mb-4 text-center">Our Certifications</h4>
                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="bg-white rounded-lg p-3 shadow-sm border">
                      <div className="text-sm font-medium text-gray-800">ISO 9001:2015</div>
                      <div className="text-xs text-gray-600">Quality Management</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm border">
                      <div className="text-sm font-medium text-gray-800">FSC Certified</div>
                      <div className="text-xs text-gray-600">Sustainable Paper</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm border">
                      <div className="text-sm font-medium text-gray-800">G7 Master</div>
                      <div className="text-xs text-gray-600">Print Quality</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaSection.elementRef} className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 animate-fade-in-up">Need a Custom Printing Solution?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              We offer customized printing services tailored to your specific requirements. Contact us today!
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-600 delay-400 ${ctaSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <a href="https://wa.me/6383930561" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
              <Button
  asChild
  size="lg"
  variant="outline"
  className="border-2 border-primary-foreground text-blue-900 hover:bg-primary-foreground hover:text-primary font-semibold"
>
  <a href="mailto:printsyndicate2023@gmail.com">
    <Mail className="mr-2 h-5 w-5" />
    Email Quote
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

export default PrintingServices;