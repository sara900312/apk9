import { Product } from "@/types/product";
import productDress from "@/assets/product-dress.jpg";
import productTshirt from "@/assets/product-tshirt.jpg";
import productJeans from "@/assets/product-jeans.jpg";
import productJacket from "@/assets/product-jacket.jpg";
import productSneakers from "@/assets/product-sneakers.jpg";
import productSweater from "@/assets/product-sweater.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Elegant Black Dress",
    price: 89.99,
    image: productDress,
    category: "Dresses",
    description: "A timeless elegant black dress perfect for any occasion. Made from premium fabric with a flattering silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "2",
    name: "Classic White Tee",
    price: 29.99,
    image: productTshirt,
    category: "Tops",
    description: "Essential white t-shirt made from soft, breathable cotton. A wardrobe staple for everyday wear.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "3",
    name: "Designer Denim Jeans",
    price: 79.99,
    image: productJeans,
    category: "Bottoms",
    description: "Premium denim jeans with a modern fit. Durable and stylish for everyday comfort.",
    sizes: ["28", "30", "32", "34", "36"]
  },
  {
    id: "4",
    name: "Beige Utility Jacket",
    price: 129.99,
    image: productJacket,
    category: "Outerwear",
    description: "Versatile utility jacket in a neutral beige tone. Perfect layering piece for any season.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "5",
    name: "Classic White Sneakers",
    price: 89.99,
    image: productSneakers,
    category: "Shoes",
    description: "Minimalist white sneakers that go with everything. Comfortable and stylish for all-day wear.",
    sizes: ["7", "8", "9", "10", "11"]
  },
  {
    id: "6",
    name: "Cozy Wool Sweater",
    price: 69.99,
    image: productSweater,
    category: "Tops",
    description: "Soft wool sweater for ultimate comfort. Perfect for layering during cooler months.",
    sizes: ["XS", "S", "M", "L", "XL"]
  }
];

export const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Shoes"];
