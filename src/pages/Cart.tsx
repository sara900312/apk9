import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus } from "lucide-react";
import { CartItem } from "@/types/product";
import { toast } from "sonner";

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const loadCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartItems(cart);
    };
    loadCart();
    
    window.addEventListener("storage", loadCart);
    return () => window.removeEventListener("storage", loadCart);
  }, []);

  const updateQuantity = (id: string, size: string, delta: number) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0);
    
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id: string, size: string) => {
    const updatedCart = cartItems.filter(
      item => !(item.id === id && item.selectedSize === size)
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    toast.success("Item removed from cart");
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="pb-32">
      <div className="sticky top-0 bg-background z-10 border-b border-border p-4">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-4">Add some items to get started</p>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 bg-card border border-border rounded-lg p-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">Size: {item.selectedSize}</p>
                <p className="font-semibold text-accent mb-2">${item.price}</p>
                
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeItem(item.id, item.selectedSize)}
                    className="ml-auto text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 bg-background border-t border-border p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-accent">${total.toFixed(2)}</span>
          </div>
          <Button 
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" 
            size="lg"
            onClick={() => toast.success("Checkout coming soon!")}
          >
            Checkout
          </Button>
        </div>
      )}
    </div>
  );
};

export default Cart;
