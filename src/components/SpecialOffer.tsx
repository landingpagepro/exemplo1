import { Button } from "@/components/ui/button";
import { Clock, Gift } from "lucide-react";

const SpecialOffer = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-30 animate-glow-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl opacity-30 animate-glow-pulse" style={{ animationDelay: "1s" }}></div>
      
      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold flex items-center gap-2 animate-glow-pulse">
              <Gift className="w-5 h-5" />
              Limited Time Offer
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-slide-up">
            Bundle & Save Up to <span className="text-secondary">40% OFF</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Create your perfect tech setup with our exclusive bundle deals. Mix and match your favorite gadgets!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button variant="secondary" size="xl" className="group">
              <Clock className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Claim Your Deal
            </Button>
            <Button variant="outline" size="xl">
              View All Bundles
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="animate-fade-in">
              <p className="text-3xl font-bold text-primary">2+ Items</p>
              <p className="text-muted-foreground">Save 20%</p>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <p className="text-3xl font-bold text-primary">3+ Items</p>
              <p className="text-muted-foreground">Save 30%</p>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <p className="text-3xl font-bold text-secondary">4+ Items</p>
              <p className="text-muted-foreground">Save 40%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
