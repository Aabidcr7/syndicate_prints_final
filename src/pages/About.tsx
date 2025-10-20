import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Target, Award, Users, MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";

const About = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const storySection = useScrollAnimation({ threshold: 0.2 });
  const missionSection = useScrollAnimation({ threshold: 0.2 });
  const valuesSection = useScrollAnimation({ threshold: 0.2 });
  const statsSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setValueRef, visibleItems: valueVisible } = useScrollAnimationGroup(4);

  // Counter animation state
  const [counters, setCounters] = useState({
    years: 0,
    clients: 0,
    projects: 0,
    support: 0
  });

  // Counter animation effect
  useEffect(() => {
    if (statsSection.isVisible) {
      const animateCounter = (target: number, key: keyof typeof counters, suffix: string = '') => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }, 30);
      };

      animateCounter(10, 'years');
      animateCounter(5000, 'clients');
      animateCounter(50000, 'projects');
      animateCounter(24, 'support');
    }
  }, [statsSection.isVisible]);

  const values = [
    {
      icon: Clock,
      title: "Speed",
      description: "Quick turnaround times without compromising on quality",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Attention to detail in every project we undertake",
    },
    {
      icon: Award,
      title: "Creativity",
      description: "Innovative designs that make your brand stand out",
    },
    {
      icon: Users,
      title: "Value",
      description: "Competitive pricing with exceptional service",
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
              About Syndicate Prints
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Your trusted partner for all printing and creative solutions in Royapettah
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section ref={storySection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className={`text-3xl lg:text-4xl font-bold mb-6 text-center transition-all duration-800 ${storySection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                Our Story
              </h2>
              <div className={`prose prose-lg max-w-none text-muted-foreground transition-all duration-800 delay-200 ${storySection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
                <p className="mb-4">
                  Syndicate Prints has been serving the Royapettah community for years, providing 
                  comprehensive printing and creative solutions to businesses, organizations, and individuals. 
                  What started as a small printing shop has grown into a full-service print and design center.
                </p>
                <p className="mb-4">
                  We pride ourselves on staying at the forefront of printing technology while maintaining 
                  the personal touch and attention to detail that our customers have come to expect. From 
                  traditional offset printing to modern UV printing, from simple xerox services to complex 
                  design projects, we handle it all under one roof.
                </p>
                <p>
                  Our commitment to quality, speed, and customer satisfaction has made us the preferred 
                  choice for printing services in the area. We understand that your printed materials 
                  represent your brand, and we treat every project with the importance it deserves.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section ref={missionSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className={`transition-all duration-800 ${missionSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-accent">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To provide exceptional printing and creative services that exceed our customers' 
                    expectations through quality craftsmanship, innovative solutions, and dedicated service. 
                    We aim to be the one-stop solution for all printing needs in our community.
                  </p>
                </CardContent>
              </Card>

              <Card className={`transition-all duration-800 delay-200 ${missionSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-accent">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To be the leading printing and creative solutions provider in Chennai, recognized for 
                    our commitment to quality, innovation, and customer satisfaction. We envision a future 
                    where every business has access to professional, affordable printing services.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section ref={valuesSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${valuesSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Syndicate Prints?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine expertise, technology, and dedication to deliver exceptional results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card 
                  key={value.title} 
                  ref={(el) => setValueRef(index)(el)}
                  className={`text-center border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                    valueVisible[index] ? 'animate-bounce' : 'opacity-0 translate-y-12'
                  }`}>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={statsSection.elementRef} className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 text-center transition-all duration-800 ${statsSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <div className="transition-all duration-500 hover:scale-110">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-accent-foreground">
                  {counters.years}+
                </div>
                <div className="text-sm lg:text-base opacity-90">Years Experience</div>
              </div>
              <div className="transition-all duration-500 hover:scale-110">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-accent-foreground">
                  {counters.clients.toLocaleString()}+
                </div>
                <div className="text-sm lg:text-base opacity-90">Happy Clients</div>
              </div>
              <div className="transition-all duration-500 hover:scale-110">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-accent-foreground">
                  {counters.projects >= 1000 ? `${Math.floor(counters.projects / 1000)}K+` : `${counters.projects}+`}
                </div>
                <div className="text-sm lg:text-base opacity-90">Projects Completed</div>
              </div>
              <div className="transition-all duration-500 hover:scale-110">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-accent-foreground">
                  {counters.support}/7
                </div>
                <div className="text-sm lg:text-base opacity-90">Support Available</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section ref={ctaSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className={`text-3xl lg:text-4xl font-bold mb-4 transition-all duration-800 ${ctaSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Ready to Work With Us?
            </h2>
            <p className={`text-lg text-muted-foreground mb-8 max-w-2xl mx-auto transition-all duration-800 delay-200 ${ctaSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Experience the Syndicate Prints difference. Contact us today for all your printing needs.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-600 delay-400 ${ctaSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/contact">View Contact Details</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;