import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shuffle } from "lucide-react";
import { sampleProducts } from "@/data/products";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const RandomProducts = () => {
  const navigate = useNavigate();
  const [randomProducts, setRandomProducts] = useState<any[]>([]);
  
  // Memoize the shuffle function to prevent recreation on every render
  const shuffleProducts = useCallback(() => {
    // Use Fisher-Yates shuffle for better distribution
    const shuffled = [...sampleProducts];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    const selected = shuffled.slice(0, 8).map(product => ({
      ...product,
      image: product.image.replace('/api/placeholder/300/300', '/api/placeholder/280/280'),
      sold: Math.floor(Math.random() * 500) + 50
    }));
    setRandomProducts(selected);
  }, []);

  useEffect(() => {
    shuffleProducts();
    const interval = setInterval(shuffleProducts, 10000); // Auto-shuffle every 10 seconds
    return () => clearInterval(interval);
  }, [shuffleProducts]);
  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };
  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`
    });
  };
  const handleBuyNow = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    navigate(`/checkout?product=${product.id}`);
  };
  return <section className="py-16 px-6 bg-gradient-to-br from-background via-background/95 to-background/90">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {randomProducts.map(product => <Card key={product.id} className="group cursor-pointer hover-scale bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-elegant" onClick={() => handleProductClick(product.id)}>
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img src={product.image} alt={product.name} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" />
                  {product.originalPrice && <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                       Save Tk{product.originalPrice - product.price}
                     </Badge>}
                </div>
                
                <div className="p-4">
                   <h3 className="font-semibold text-lg mb-4 line-clamp-2 group-hover:text-primary transition-colors font-poppins">
                     {product.name}
                   </h3>
                  
                   <div className="flex items-center justify-between mb-2">
                     <Badge variant={product.inStock ? "default" : "secondary"}>
                       {product.inStock ? "In Stock" : "Out of Stock"}
                     </Badge>
                     {product.originalPrice ? <div className="flex items-center gap-2">
                         <span className="text-xl font-bold text-primary font-poppins">
                           Tk{product.price}
                         </span>
                         <span className="text-sm text-muted-foreground line-through font-poppins">
                           Tk{product.originalPrice}
                         </span>
                       </div> : <span className="text-xl font-bold text-primary font-poppins">
                         Tk{product.price}
                       </span>}
                   </div>

                  <div className="mb-4">
                    <span className="text-xs text-muted-foreground">{product.sold || 0} units sold</span>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={e => handleAddToCart(e, product)} disabled={!product.inStock}>
                      Add to Cart
                    </Button>
                    <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={e => handleBuyNow(e, product)} disabled={!product.inStock}>
                      Buy Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
export default RandomProducts;