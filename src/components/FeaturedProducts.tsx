import ProductCard from "./ProductCard";
import earbudsImage from "@/assets/product-earbuds.jpg";
import smartwatchImage from "@/assets/product-smartwatch.jpg";
import speakerImage from "@/assets/product-speaker.jpg";
import chargerImage from "@/assets/product-charger.jpg";

const products = [
  {
    id: 1,
    image: earbudsImage,
    name: "AirWave Pro Earbuds",
    description: "Premium wireless earbuds with active noise cancellation and 30-hour battery life",
    price: "$149.99",
    rating: 5,
  },
  {
    id: 2,
    image: smartwatchImage,
    name: "SmartFit Watch X1",
    description: "Advanced fitness tracking with health monitoring and sleek AMOLED display",
    price: "$299.99",
    rating: 5,
  },
  {
    id: 3,
    image: speakerImage,
    name: "BoomBox Pulse",
    description: "Portable bluetooth speaker with 360° sound and LED light show",
    price: "$89.99",
    rating: 4,
  },
  {
    id: 4,
    image: chargerImage,
    name: "PowerPad Wireless",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices",
    price: "$49.99",
    rating: 5,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Gadgets</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our best-selling tech that's changing the way people live and work
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
