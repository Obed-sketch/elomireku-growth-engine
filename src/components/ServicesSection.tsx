import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Users, Cloud, Shield, BookOpen } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Tax Preparation & Planning",
    description: "Comprehensive tax services for individuals and businesses. Maximize deductions and ensure compliance.",
    features: ["Individual & Business Returns", "Tax Planning Strategies", "IRS Representation", "Quarterly Filings"],
    pricing: "Starting at $199"
  },
  {
    icon: Users,
    title: "CRM & Customer Success",
    description: "Streamline customer relationships and boost retention with our tailored CRM solutions.",
    features: ["Custom CRM Setup", "Customer Journey Mapping", "Automation Workflows", "Analytics Dashboard"],
    pricing: "Starting at $299/month"
  },
  {
    icon: Cloud,
    title: "SaaS Development",
    description: "Build scalable software solutions that grow with your business needs.",
    features: ["Custom Software Development", "Cloud Architecture", "API Integration", "Scalable Infrastructure"],
    pricing: "Custom Quote"
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Protect your business with enterprise-grade security measures and compliance frameworks.",
    features: ["Security Audits", "Compliance Management", "Threat Monitoring", "Incident Response"],
    pricing: "Starting at $499/month"
  },
  {
    icon: BookOpen,
    title: "Accounting & Bookkeeping",
    description: "Keep your finances organized and compliant with our professional accounting services.",
    features: ["Monthly Bookkeeping", "Financial Reporting", "Payroll Processing", "Budget Planning"],
    pricing: "Starting at $149/month"
  }
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-business-navy mb-6">
            Comprehensive Business Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From tax preparation to cutting-edge technology solutions, we provide everything 
            your business needs to thrive in today's competitive landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-medium transition-all duration-300 border-0 shadow-soft">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-business-light-blue flex items-center justify-center mb-4 group-hover:bg-business-blue group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl text-business-navy">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-business-blue mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="pt-4 space-y-3">
                  <div className="text-lg font-semibold text-business-navy">
                    {service.pricing}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-business-blue group-hover:text-white group-hover:border-business-blue transition-all duration-300">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-business-blue to-business-navy rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Get a free consultation to discover which solutions are right for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="text-lg px-8">
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-business-navy">
                Download Service Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;