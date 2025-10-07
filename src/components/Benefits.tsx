import { Zap, Wifi, Smartphone, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Experience blazing-fast performance with our cutting-edge processors and optimized software",
  },
  {
    icon: Wifi,
    title: "Smart Connectivity",
    description: "Seamlessly connect all your devices with advanced IoT integration and wireless tech",
  },
  {
    icon: Smartphone,
    title: "Ultra Portable",
    description: "Compact, lightweight designs that fit your lifestyle without compromising on features",
  },
  {
    icon: Shield,
    title: "Built to Last",
    description: "Premium materials and rigorous testing ensure durability with 2-year warranty protection",
  },
];

const Benefits = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">TechNova</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Innovation meets convenience with features designed for modern living
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={index}
                className="group bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-cyan animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
