import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO, TechFlow Solutions",
    company: "Technology Startup",
    content: "Elomireku Scitech transformed our business operations completely. Their CRM implementation increased our customer retention by 40% and their tax planning saved us thousands.",
    rating: 5,
    avatar: "/placeholder.svg"
  },
  {
    name: "Michael Chen",
    position: "CFO, GrowthCorp",
    company: "Manufacturing",
    content: "The cybersecurity audit they conducted revealed critical vulnerabilities we didn't know existed. Their ongoing security monitoring gives us peace of mind.",
    rating: 5,
    avatar: "/placeholder.svg"
  },
  {
    name: "Emma Rodriguez",
    position: "Founder, Digital Marketing Agency",
    company: "Marketing Services",
    content: "From bookkeeping to SaaS development, they handle everything professionally. The custom software they built for us increased our productivity by 60%.",
    rating: 5,
    avatar: "/placeholder.svg"
  },
  {
    name: "David Wilson",
    position: "Operations Manager, RetailPlus",
    company: "E-commerce",
    content: "Their comprehensive approach to business solutions is impressive. We've seen significant improvements in efficiency and cost reduction since partnering with them.",
    rating: 5,
    avatar: "/placeholder.svg"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-business-navy mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what business leaders are saying 
            about their experience working with Elomireku Scitech LLC.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 shadow-soft border-0 hover:shadow-medium transition-all duration-300">
              <CardContent className="p-0 space-y-6">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-lg text-muted-foreground leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-business-light-blue text-business-blue font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-business-navy">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </div>
                    <div className="text-xs text-business-blue">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="text-center space-y-8">
          <h3 className="text-2xl font-bold text-business-navy">
            Trusted by Industry Leaders
          </h3>
          
          {/* Placeholder for client logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {[1, 2, 3, 4].map((_, index) => (
              <div key={index} className="h-16 bg-business-gray rounded-lg flex items-center justify-center">
                <span className="text-muted-foreground font-medium">Client Logo</span>
              </div>
            ))}
          </div>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust Elomireku Scitech LLC for their 
            business transformation needs. Our proven track record speaks for itself.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;