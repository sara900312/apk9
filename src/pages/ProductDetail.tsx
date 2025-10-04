import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState("");

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen pb-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Product not found</h2>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    
    const cartItem = {
      ...product,
      quantity: 1,
      selectedSize
    };
    
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItemIndex = existingCart.findIndex(
      (item: any) => item.id === product.id && item.selectedSize === selectedSize
    );
    
    if (existingItemIndex > -1) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem("cart", JSON.stringify(existingCart));
    toast.success("Added to cart");
  };

  return (
    <div className="pb-32">
      <div className="sticky top-0 bg-background z-10 border-b border-border p-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="absolute left-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-center font-semibold">Product Details</h1>
      </div>

      <div className="aspect-square bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-3xl font-bold text-accent mb-4">${product.price}</p>
        
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Select Size</h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? "default" : "outline"}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "min-w-[60px]",
                  selectedSize === size && "bg-accent hover:bg-accent/90"
                )}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-muted-foreground">{product.description}</p>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 p-4 bg-background border-t border-border">
        <Button
          onClick={handleAddToCart}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          size="lg"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductDetail;
