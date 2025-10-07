import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Star } from "lucide-react";

interface ProductCardProps {
  image: string;
  name: string;
  description: string;
  price: string;
  rating: number;
}

const ProductCard = ({ image, name, description, price, rating }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-cyan">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs font-bold">
          NEW
        </div>
      </div>
      <CardContent className="pt-4">
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating ? "fill-secondary text-secondary" : "text-muted"
              }`}
            />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">({rating}.0)</span>
        </div>
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        <p className="text-2xl font-bold text-primary">{price}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="default">
          Buy Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
