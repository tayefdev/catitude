import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";
import { generateProductUrl } from "@/utils/urlHelpers";
import { ProductInput, normalizeProduct, getProductImage } from "@/types/product";

interface StandardProductCardProps {
  product: ProductInput;
  showSaveAmount?: boolean;
}

const StandardProductCard = ({ product, showSaveAmount = false }: StandardProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // Normalize the product data to ensure consistency
  const normalizedProduct = normalizeProduct(product);

  const handleProductClick = () => {
    // Use new URL structure if category is available, otherwise fall back to legacy
    if (normalizedProduct.category) {
      const productUrl = generateProductUrl(normalizedProduct.category, normalizedProduct.title);
      navigate(productUrl);
    } else {
      navigate(`/product/${normalizedProduct.id}`);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    addToCart({
      id: normalizedProduct.id,
      title: normalizedProduct.title,
      price: normalizedProduct.price,
      image: getProductImage(normalizedProduct),
      category: normalizedProduct.category,
      in_stock: normalizedProduct.in_stock
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/checkout?product=${normalizedProduct.id}`);
  };

  // Calculate sale price and savings
  const originalPrice = normalizedProduct.original_price;
  const currentPrice = normalizedProduct.sale_price || normalizedProduct.price;
  const saveAmount = originalPrice ? originalPrice - currentPrice : 0;
  const isOnSale = normalizedProduct.sale_price && normalizedProduct.sale_price < normalizedProduct.price;
  
  // Get the display image using the helper function
  const displayImage = getProductImage(normalizedProduct);

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-elegant bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/30 overflow-hidden h-full flex flex-col"
      onClick={handleProductClick}
    >
      <CardContent className="p-0 flex flex-col h-full">
        <div className="relative overflow-hidden">
          <img 
            src={displayImage} 
            alt={normalizedProduct.title}
            className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src !== '/placeholder.svg') {
                img.src = '/placeholder.svg';
              }
            }}
          />
          {(showSaveAmount && saveAmount > 0) || isOnSale ? (
            <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground font-semibold">
              {isOnSale ? 'SALE' : `Save Tk${saveAmount}`}
            </Badge>
          ) : null}
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-poppins font-medium text-base sm:text-lg mb-3 line-clamp-1 group-hover:text-primary transition-colors">
            {normalizedProduct.title}
          </h3>
          
          {/* Price and Stock Status in one row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-poppins text-base sm:text-lg font-medium text-luxury-purple">
                Tk {currentPrice}
              </span>
              {(originalPrice || (isOnSale && normalizedProduct.price)) && (
                <span className="text-xs text-muted-foreground line-through font-brand">
                  Tk {originalPrice || normalizedProduct.price}
                </span>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant={normalizedProduct.in_stock ? "default" : "secondary"} className="text-xs">
                {normalizedProduct.in_stock ? "In Stock" : "Out of Stock"}
              </Badge>
              {/* Always show sold count on desktop, default to 0 if not provided */}
              <span className="hidden sm:block text-xs text-muted-foreground">
                {normalizedProduct.sold_units || 0} sold
              </span>
            </div>
          </div>

          {/* Action Buttons - Buy Now on top */}
          <div className="flex flex-col sm:flex-row gap-2 mt-auto">
            <Button 
              className="w-full text-xs min-h-[32px] sm:min-h-[28px]"
              onClick={handleBuyNow}
              disabled={!normalizedProduct.in_stock}
            >
              Buy Now
            </Button>
            <Button 
              variant="outline"
              className="w-full text-xs min-h-[32px] sm:min-h-[28px]"
              onClick={handleAddToCart}
              disabled={!normalizedProduct.in_stock}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StandardProductCard;