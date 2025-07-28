import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-business.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-business-light-blue overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional business technology" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-business-navy/20 to-business-blue/10"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-business-navy leading-tight">
                Your Trusted Partner for
                <span className="text-business-blue block">
                  Tax, SaaS & Cybersecurity
                </span>
                Solutions
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Streamline your business operations with our comprehensive suite of 
                professional services. From tax preparation to cutting-edge SaaS solutions, 
                we've got you covered.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>500+ Clients Served</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>99% Client Satisfaction</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Certified Professionals</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Book Free Consultation
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Column - Lead Capture Form */}
          <div className="lg:justify-self-end w-full max-w-md">
            <Card className="p-8 shadow-strong bg-white/95 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-business-navy mb-2">
                    Get Your Free Business Assessment
                  </h3>
                  <p className="text-muted-foreground">
                    Discover opportunities to optimize your operations and reduce costs.
                  </p>
                </div>

                <form className="space-y-4">
                  <div>
                    <Input 
                      placeholder="Your Full Name" 
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Input 
                      type="email" 
                      placeholder="Business Email" 
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Input 
                      placeholder="Company Name" 
                      className="h-12"
                    />
                  </div>
                  <div>
                    <select className="w-full h-12 px-3 py-2 border border-input bg-background rounded-md">
                      <option value="">Primary Interest</option>
                      <option value="tax">Tax Preparation</option>
                      <option value="crm">CRM/CSM Solutions</option>
                      <option value="saas">SaaS Development</option>
                      <option value="cybersecurity">Cybersecurity</option>
                      <option value="accounting">Accounting & Bookkeeping</option>
                    </select>
                  </div>
                  <Button variant="business" size="lg" className="w-full h-12">
                    Get Free Assessment
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to our privacy policy. No spam, ever.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;