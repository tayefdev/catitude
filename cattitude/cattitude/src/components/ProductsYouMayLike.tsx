import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { generateProductUrl } from "@/utils/urlHelpers";

interface ProductsYouMayLikeProps {
  currentProductId: string;
}

const ProductsYouMayLike = ({ currentProductId }: ProductsYouMayLikeProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const { data: products, isLoading } = useQuery({
    queryKey: ['suggested-products', currentProductId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .neq('id', currentProductId)
        .eq('in_stock', true)
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      
      // Use Fisher-Yates shuffle for better distribution
      const shuffled = [...(data || [])];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled.slice(0, 4);
    }
  });

  const handleProductClick = (product: any) => {
    if (product.category) {
      const productUrl = generateProductUrl(product.category, product.title);
      navigate(productUrl);
    } else {
      navigate(`/product/${product.id}`);
    }
  };

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    
    addToCart({
      id: product.id,
      title: product.title,
      price: Number(product.price),
      image: Array.isArray(product.images) && product.images.length > 0 
        ? String(product.images[0])
        : '/placeholder.jpg',
      category: product.category,
      in_stock: product.in_stock
    });
  };

  if (isLoading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-8">Products You May Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-8">Products You May Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card 
              key={product.id}
              className="group cursor-pointer transition-all duration-300 hover:shadow-elegant bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/30 overflow-hidden h-full flex flex-col"
              onClick={() => handleProductClick(product)}
            >
              <CardContent className="p-0 flex flex-col h-full">
                <div className="relative overflow-hidden">
                  <img 
                    src={Array.isArray(product.images) && product.images.length > 0 
                      ? String(product.images[0])
                      : '/placeholder.jpg'}
                    alt={product.title}
                    className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-poppins font-medium text-base sm:text-lg mb-3 line-clamp-1 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  
                  {/* Price and Stock Status in one row */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="font-poppins text-base sm:text-lg font-medium text-luxury-purple">
                        Tk {Number(product.price).toFixed(0)}
                      </span>
                      {product.original_price && (
                        <span className="text-xs text-muted-foreground line-through font-brand">
                          Tk {product.original_price}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={product.in_stock ? "default" : "secondary"} className="text-xs">
                        {product.in_stock ? "In Stock" : "Out of Stock"}
                      </Badge>
                      {/* Show sold count on desktop */}
                      <span className="hidden sm:block text-xs text-muted-foreground">
                        {product.sold_units || 0} sold
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons - Buy Now on top */}
                  <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                    <Button 
                      className="w-full text-xs min-h-[32px] sm:min-h-[28px]"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/checkout?product=${product.id}&quantity=1`);
                      }}
                      disabled={!product.in_stock}
                    >
                      Buy Now
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full text-xs min-h-[32px] sm:min-h-[28px]"
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={!product.in_stock}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsYouMayLike;