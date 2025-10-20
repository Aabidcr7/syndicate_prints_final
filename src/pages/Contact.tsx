import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";

const Contact = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const contactInfoSection = useScrollAnimation({ threshold: 0.2 });
  const mapSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setContactRef, visibleItems: contactVisible } = useScrollAnimationGroup(3);
  const { setElementRef: setDetailsRef, visibleItems: detailsVisible } = useScrollAnimationGroup(2);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navigation />
      
      <main className="flex-1 overflow-x-hidden pt-16 lg:pt-20">
        {/* Hero Section */}
        <section ref={heroSection.elementRef} className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-800 ${heroSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Contact Us
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              We're just a message away! Reach out to us for all your printing needs
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section ref={contactInfoSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <Card 
                ref={(el) => setContactRef(0)(el)}
                className={`text-center border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                  contactVisible[0] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                }`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Phone</h3>
                  <div className="space-y-2">
                    <a
                      href="tel:044-45863637"
                      className="text-muted-foreground hover:text-accent transition-colors text-lg block"
                    >
                      044 - 4586 3637
                    </a>
                    <a
                      href="tel:+919840031990"
                      className="text-muted-foreground hover:text-accent transition-colors text-lg block"
                    >
                      +91 98400 31990
                    </a>
                    <a
                      href="tel:+919841078065"
                      className="text-muted-foreground hover:text-accent transition-colors text-lg block"
                    >
                      +91 98410 78065
                    </a>
                  </div>
                  <div className="mt-4">
                    <Button asChild className="bg-accent hover:bg-accent/90">
                      <a href="tel:+919840031990">Call Now</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card 
                ref={(el) => setContactRef(1)(el)}
                className={`text-center border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                  contactVisible[1] ? 'animate-bounce' : 'opacity-0 translate-y-12'
                }`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">WhatsApp</h3>
                  <p className="text-muted-foreground text-lg mb-2">
                  63839 30561
                  </p>
                  <p className="text-muted-foreground text-sm mb-4">
                    Chat with us instantly
                  </p>
                  <Button asChild className="bg-accent hover:bg-accent/90">
                    <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                      Open WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card 
                ref={(el) => setContactRef(2)(el)}
                className={`text-center border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                  contactVisible[2] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                }`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Email</h3>
                  <a
                    href="mailto:printsyndicate2023@gmail.com"
                    className="text-muted-foreground hover:text-accent transition-colors break-all"
                  >
                    printsyndicate2023@gmail.com
                  </a>
                  <div className="mt-4">
                    <Button asChild variant="outline">
                      <a href="mailto:printsyndicate2023@gmail.com">Send Email</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Address and Hours */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card 
                ref={(el) => setDetailsRef(0)(el)}
                className={`transition-all duration-800 hover:shadow-lg ${
                  detailsVisible[0] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                }`}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Our Location</h3>
                      <p className="text-muted-foreground mb-2">
                        New No. 225, Old No. 98, Bharathi Salai,<br />
                        Bharath Mansion Basement,<br />
                        (Opp. Zambazzar Police Station),<br />
                        Royapettah, Chennai - 600 014.
                      </p>
                      <p className="text-muted-foreground mb-4">
                        <span className="font-medium">GSTIN:</span> 33ALSPS7215E1ZW
                      </p>
                      <Button asChild variant="outline" size="sm">
                        <a
                          href="https://maps.app.goo.gl/ka34Vq7D1c5aeQq57"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Get Directions
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                ref={(el) => setDetailsRef(1)(el)}
                className={`transition-all duration-800 delay-200 hover:shadow-lg ${
                  detailsVisible[1] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                }`}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
                      <div className="space-y-3 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <span className="w-32 font-medium">Monday - Saturday:</span>
                          <span className="font-medium">10:00 AM - 10:00 PM</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-32 font-medium">Sunday:</span>
                          <span className="font-medium">Holiday</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section ref={mapSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-bold mb-8 text-center transition-all duration-800 ${mapSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Find Us on the Map
            </h2>
            <div className="max-w-5xl mx-auto">
              <div className={`aspect-video rounded-lg overflow-hidden shadow-lg transition-all duration-800 delay-200 ${mapSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6345026762724!2d80.26818787602407!3d13.058921312955853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52674d14cf96d1%3A0x7d7a8fc3c26b2752!2sSyndicate%20Prints!5e0!3m2!1sen!2sin!4v1759901284483!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Syndicate Prints Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaSection.elementRef} className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className={`text-3xl lg:text-4xl font-bold mb-4 transition-all duration-800 ${ctaSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              Ready to Start Your Project?
            </h2>
            <p className={`text-lg mb-8 max-w-2xl mx-auto opacity-90 transition-all duration-800 delay-200 ${ctaSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              Contact us today and let's bring your printing ideas to life
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-600 delay-400 ${ctaSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us Now
                </a>
              </Button>
              <Button
  asChild
  size="lg"
  variant="outline"
  className="border-primary-foreground text-blue-900 hover:bg-primary-foreground hover:text-primary"
>
  <a href="tel:+919840031990">
    <Phone className="mr-2 h-5 w-5" />
    Call Us Now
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

export default Contact;