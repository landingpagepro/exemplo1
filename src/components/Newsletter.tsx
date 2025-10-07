import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success!",
      description: "You've been added to the TechNova Club. Check your inbox!",
    });
    setEmail("");
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-primary/10">
            <Mail className="w-10 h-10 text-primary" />
          </div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Join the <span className="text-primary">TechNova Club</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Get exclusive product updates, early-bird offers, and tech tips delivered straight to your inbox
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 h-12 bg-background border-border"
          />
          <Button type="submit" variant="default" size="lg" className="sm:w-auto">
            Subscribe Now
          </Button>
        </form>

        <p className="text-sm text-muted-foreground mt-4">
          Join 50,000+ tech enthusiasts. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
