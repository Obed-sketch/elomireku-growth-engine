import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, Clock, Target } from "lucide-react";

const stats = [
  { icon: Users, number: "500+", label: "Satisfied Clients" },
  { icon: Clock, number: "10+", label: "Years Experience" },
  { icon: Trophy, number: "99%", label: "Success Rate" },
  { icon: Target, number: "24/7", label: "Support Available" }
];

const certifications = [
  "Certified Public Accountant (CPA)",
  "Certified Information Systems Security Professional (CISSP)",
  "AWS Certified Solutions Architect",
  "QuickBooks ProAdvisor",
  "Microsoft Certified Partner"
];

const AboutSection = () => {
  return (
    <section className="py-24 bg-business-gray">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-business-blue border-business-blue">
                About Elomireku Scitech LLC
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-business-navy">
                Trusted Expertise. 
                <span className="text-business-blue block">Proven Results.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Elomireku Scitech LLC, we combine deep industry expertise with cutting-edge 
                technology to deliver comprehensive business solutions. Our team of certified 
                professionals has been helping businesses streamline operations, reduce costs, 
                and accelerate growth for over a decade.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-business-navy">
                Why Choose Us?
              </h3>
              <div className="grid gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-business-blue flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-business-navy">Comprehensive Expertise</h4>
                    <p className="text-muted-foreground">From financial services to technology solutions, we cover all aspects of business operations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-business-blue flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-business-navy">Personalized Approach</h4>
                    <p className="text-muted-foreground">Every business is unique. We tailor our solutions to match your specific needs and goals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-business-blue flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-business-navy">Scalable Solutions</h4>
                    <p className="text-muted-foreground">Our solutions grow with your business, ensuring long-term value and continuous improvement.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-business-navy">
                Certifications & Credentials
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-8">
            <Card className="p-8 shadow-medium border-0">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-business-navy mb-8 text-center">
                  Our Track Record
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center space-y-3">
                      <div className="w-16 h-16 rounded-full bg-business-light-blue flex items-center justify-center mx-auto">
                        <stat.icon className="w-8 h-8 text-business-blue" />
                      </div>
                      <div className="text-3xl font-bold text-business-navy">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mission Statement */}
            <Card className="p-8 bg-gradient-to-br from-business-blue to-business-navy text-white shadow-medium border-0">
              <CardContent className="p-0 text-center space-y-4">
                <h3 className="text-xl font-bold">Our Mission</h3>
                <p className="text-lg opacity-90 leading-relaxed">
                  To empower businesses with innovative solutions that drive growth, 
                  enhance efficiency, and ensure long-term success in an ever-evolving 
                  digital landscape.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;