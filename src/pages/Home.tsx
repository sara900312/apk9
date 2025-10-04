import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-collection.jpg";

const Home = () => {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={heroImage}
          alt="New Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end">
          <div className="p-6 w-full">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              New Collection
            </h1>
            <p className="text-muted-foreground mb-4">
              Discover our latest arrivals
            </p>
            <Button 
              onClick={() => navigate("/products")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-6">
        <h2 className="text-xl font-semibold mb-4">Shop by Category</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes"].map((category) => (
            <Button
              key={category}
              variant="secondary"
              onClick={() => navigate("/products")}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Featured Products</h2>
          <Button 
            variant="ghost" 
            onClick={() => navigate("/products")}
            className="text-accent"
          >
            View All
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
