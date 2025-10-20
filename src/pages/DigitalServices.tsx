import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, FileText, Image as ImageIcon, File, Monitor, Cloud, Database, Shield, Zap, CheckCircle, Globe, Smartphone, Laptop, Server, HardDrive, Wifi, Lock, Eye, Target, Settings } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useScrollAnimationGroup } from "@/hooks/useScrollAnimation";
import scanningImage from "@/assets/scanning-services.jpg";

const DigitalServices = () => {
  // Scroll animation hooks for sections
  const heroSection = useScrollAnimation({ threshold: 0.2 });
  const mainServiceSection = useScrollAnimation({ threshold: 0.2 });
  const featuresSection = useScrollAnimation({ threshold: 0.2 });
  const digitalSolutionsSection = useScrollAnimation({ threshold: 0.2 });
  const technologySection = useScrollAnimation({ threshold: 0.2 });
  const securitySection = useScrollAnimation({ threshold: 0.2 });
  const specificationsSection = useScrollAnimation({ threshold: 0.2 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  // Group animations for cards
  const { setElementRef: setFeatureRef, visibleItems: featureVisible } = useScrollAnimationGroup(3);
  const { setElementRef: setSolutionRef, visibleItems: solutionVisible } = useScrollAnimationGroup(6);
  const { setElementRef: setTechRef, visibleItems: techVisible } = useScrollAnimationGroup(4);
  const { setElementRef: setSecurityRef, visibleItems: securityVisible } = useScrollAnimationGroup(3);
  const { setElementRef: setSpecRef, visibleItems: specVisible } = useScrollAnimationGroup(4);

  const features = [
    {
      icon: FileText,
      title: "Document Scanning",
      description: "High-quality scanning of documents with OCR capabilities",
    },
    {
      icon: ImageIcon,
      title: "Photo Scanning",
      description: "Professional photo scanning and digital restoration",
    },
    {
      icon: File,
      title: "Large Format Scanning",
      description: "Scanning of blueprints, posters, and large documents",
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
              Professional Scanning Services
            </h1>
            <p className={`text-lg lg:text-xl max-w-3xl mx-auto opacity-90 transition-all duration-800 delay-200 ${heroSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              High-quality document and photo scanning with advanced OCR technology and digital preservation
            </p>
          </div>
        </section>

        {/* Main Service Section */}
        <section ref={mainServiceSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`transition-all duration-800 ${mainServiceSection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}>
                <img
                  src={scanningImage}
                  alt="Scanning Services"
                  className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className={`transition-all duration-800 delay-200 ${mainServiceSection.isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'}`}>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">Professional Scanning Services</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Convert your physical documents into high-quality digital files with our advanced scanning technology. 
                  Perfect for archiving, document management, and digital preservation.
                </p>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <FileText className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">High Resolution</h3>
                      <p className="text-muted-foreground">
                        Up to 1200 DPI scanning for crystal clear digital copies
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <ImageIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Multiple Formats</h3>
                      <p className="text-muted-foreground">
                        Save as PDF, JPEG, PNG, or TIFF formats with OCR capabilities
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <File className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Bulk Scanning</h3>
                      <p className="text-muted-foreground">
                        Efficient processing of large document volumes with automated workflows
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${featuresSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Types of Scanning Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive scanning solutions for documents, photos, and large format materials
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  ref={(el) => setFeatureRef(index)(el)}
                  className={`text-center border-2 hover:border-accent transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                    featureVisible[index] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Digital Solutions Section */}
        <section ref={digitalSolutionsSection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${digitalSolutionsSection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Advanced Scanning Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional scanning services with digital enhancement and processing capabilities
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: FileText,
                  title: "OCR Text Recognition",
                  description: "Convert scanned documents into searchable and editable text with 99.9% accuracy",
                  features: ["Searchable PDFs", "Text Extraction", "Multi-Language"]
                },
                {
                  icon: ImageIcon,
                  title: "Photo Restoration",
                  description: "Digital enhancement and restoration of old or damaged photographs",
                  features: ["Color Correction", "Damage Repair", "Quality Enhancement"]
                },
                {
                  icon: File,
                  title: "Batch Processing",
                  description: "Efficient scanning of large document volumes with automated workflows",
                  features: ["Auto-Feed Scanning", "Bulk Processing", "Quality Control"]
                },
                {
                  icon: Cloud,
                  title: "Digital Delivery",
                  description: "Multiple delivery options for your scanned documents and images",
                  features: ["Cloud Upload", "USB Delivery", "Email Transfer"]
                },
                {
                  icon: Database,
                  title: "Document Indexing",
                  description: "Organize and categorize scanned documents with metadata and tags",
                  features: ["Smart Indexing", "Metadata Tags", "Search Functions"]
                },
                {
                  icon: Shield,
                  title: "Secure Scanning",
                  description: "Confidential document scanning with secure handling and encryption",
                  features: ["Data Encryption", "Secure Handling", "Privacy Protection"]
                }
              ].map((solution, index) => (
                <Card 
                  key={solution.title}
                  ref={(el) => setSolutionRef(index)(el)}
                  className={`p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    solutionVisible[index] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8 rotate-3'
                  }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <solution.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold">{solution.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm">{solution.description}</p>
                  <div className="space-y-2">
                    {solution.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-accent" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology & Equipment Section */}
        <section ref={technologySection.elementRef} className="py-16 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${technologySection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Scanning Equipment</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                State-of-the-art scanners and technology for superior document digitization
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Server,
                  title: "Production Scanners",
                  description: "High-speed document scanners capable of processing up to 200 pages per minute",
                  stats: "Up to 200 PPM"
                },
                {
                  icon: Monitor,
                  title: "Flatbed Scanners",
                  description: "High-resolution flatbed scanners for books, photos, and delicate documents",
                  stats: "Up to 1200 DPI"
                },
                {
                  icon: HardDrive,
                  title: "Large Format Scanners",
                  description: "Specialized scanners for blueprints, maps, and oversized documents",
                  stats: "Up to A0 Size"
                },
                {
                  icon: Laptop,
                  title: "Photo Scanners",
                  description: "Dedicated photo scanners with advanced color correction and restoration",
                  stats: "Professional Grade"
                }
              ].map((tech, index) => (
                <Card 
                  key={tech.title}
                  ref={(el) => setTechRef(index)(el)}
                  className={`text-center p-6 hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    techVisible[index] ? 'animate-bounce' : 'opacity-0 translate-y-12'
                  }`}>
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <tech.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tech.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{tech.description}</p>
                  <div className="inline-flex items-center bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                    {tech.stats}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Security & Compliance Section */}
        <section ref={securitySection.elementRef} className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className={`text-center mb-12 transition-all duration-800 ${securitySection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Secure Document Scanning</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Your sensitive documents are protected with comprehensive security measures throughout the scanning process
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Security Features */}
              <div className={`space-y-6 transition-all duration-800 ${securitySection.isVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-12'}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Secure Document Handling</h3>
                    <p className="text-muted-foreground">Chain of custody protocols ensure your documents are tracked and secured throughout the scanning process.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Confidential Scanning</h3>
                    <p className="text-muted-foreground">Dedicated secure scanning area with restricted access for confidential and sensitive documents.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Data Protection</h3>
                    <p className="text-muted-foreground">Encrypted storage and secure transmission of scanned files with GDPR compliance and privacy protection.</p>
                  </div>
                </div>
              </div>

              {/* Security Stats */}
              <div className={`grid grid-cols-1 gap-6 transition-all duration-800 delay-400 ${securitySection.isVisible ? 'animate-scale-in' : 'opacity-0 scale-75'}`}>
                <Card 
                  ref={(el) => setSecurityRef(0)(el)}
                  className={`text-center p-6 bg-primary text-primary-foreground transition-all duration-500 ${
                    securityVisible[0] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">10,000+</div>
                  <div className="text-sm opacity-90">Documents Scanned</div>
                </Card>
                <Card 
                  ref={(el) => setSecurityRef(1)(el)}
                  className={`text-center p-6 bg-accent text-accent-foreground transition-all duration-500 ${
                    securityVisible[1] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2">99.9%</div>
                  <div className="text-sm">Quality Rate</div>
                </Card>
                <Card 
                  ref={(el) => setSecurityRef(2)(el)}
                  className={`text-center p-6 border-2 border-accent transition-all duration-500 ${
                    securityVisible[2] ? 'animate-bounce' : 'opacity-0 translate-y-8'
                  }`}>
                  <div className="text-4xl font-bold mb-2 text-accent">24h</div>
                  <div className="text-sm text-muted-foreground">Turnaround Time</div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Specifications Section */}
        <section ref={specificationsSection.elementRef} className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className={`text-3xl font-bold mb-8 text-center transition-all duration-800 ${specificationsSection.isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                Scanning Specifications
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card 
                  ref={(el) => setSpecRef(0)(el)}
                  className={`hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    specVisible[0] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Target className="h-5 w-5 text-accent" />
                      Resolution Options
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Standard: 300 DPI
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        High Quality: 600 DPI
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Archive Grade: 1200 DPI
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card 
                  ref={(el) => setSpecRef(1)(el)}
                  className={`hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    specVisible[1] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <File className="h-5 w-5 text-accent" />
                      File Formats
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        PDF (Searchable OCR)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        JPEG / PNG
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        TIFF (Archival Quality)
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card 
                  ref={(el) => setSpecRef(2)(el)}
                  className={`hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    specVisible[2] ? 'animate-slide-in-left' : 'opacity-0 -translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-accent" />
                      Document Types
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Legal Documents
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Photographs & Images
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Books & Magazines
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card 
                  ref={(el) => setSpecRef(3)(el)}
                  className={`hover:shadow-lg transition-all duration-500 border-2 hover:border-accent ${
                    specVisible[3] ? 'animate-slide-in-right' : 'opacity-0 translate-x-8'
                  }`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Cloud className="h-5 w-5 text-accent" />
                      Delivery Options
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        USB Drive Delivery
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Cloud Upload (Secure)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-accent" />
                        Email (Small Files)
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Need Digital Copies?</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto opacity-90">
              Let us convert your physical documents into high-quality digital files
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href="https://wa.me/916383930561" target="_blank" rel="noopener noreferrer">
                Request Scanning Service
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DigitalServices;