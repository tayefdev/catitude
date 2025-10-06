import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";
import { generateProductUrl } from "@/utils/urlHelpers";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import OptimizedImage from "./OptimizedImage";
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[] | any[];
  category: string;
  description: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  sold?: number;
}
interface ProductGridProps {
  products: Product[];
  title: string;
  showCarousel?: boolean;
}
const ProductGrid = ({
  products,
  title,
  showCarousel = false
}: ProductGridProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const handleProductClick = (product: Product) => {
    // Use new URL structure if category is available
    if (product.category) {
      const productUrl = generateProductUrl(product.category, product.name);
      navigate(productUrl);
    } else {
      navigate(`/product/${product.id}`);
    }
  };
  
  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      title: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      in_stock: product.inStock
    });
  };
  
  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    navigate(`/checkout?product=${product.id}`);
  };

  // Split products into rows of 4
  const rows = [];
  for (let i = 0; i < products.length; i += 4) {
    rows.push(products.slice(i, i + 4));
  }

  // Limit to 3 rows maximum
  const displayRows = rows.slice(0, 3);

  if (showCarousel) {
    return (
      <div className="mb-12">
        <Carousel
          plugins={[Autoplay({ delay: 6000 })]}
          className="w-full"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/4 pl-4">
                <ProductCard
                  product={product}
                  onClick={() => handleProductClick(product)}
                  onAddToCart={(e) => handleAddToCart(e, product)}
                  onBuyNow={(e) => handleBuyNow(e, product)}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="space-y-8">
        {displayRows.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {row.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => handleProductClick(product)}
                onAddToCart={(e) => handleAddToCart(e, product)}
                onBuyNow={(e) => handleBuyNow(e, product)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: (e: React.MouseEvent) => void;
  onBuyNow: (e: React.MouseEvent) => void;
}
const ProductCard = ({
  product,
  onClick,
  onAddToCart,
  onBuyNow
}: ProductCardProps) => {
  // Get the display image - use first image from images array if available, otherwise use image prop
  const displayImage = product.images && Array.isArray(product.images) && product.images.length > 0
    ? String(product.images[0])
    : product.image;

  return <Card className="group cursor-pointer hover-scale bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-elegant" onClick={onClick}>
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <OptimizedImage 
            src={displayImage} 
            alt={product.name} 
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
            width={224}
            height={224}
          />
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
            <span className="text-xs text-muted-foreground font-poppins">{product.sold || 0} units sold</span>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-poppins" onClick={onAddToCart} disabled={!product.inStock}>
              Add to Cart
            </Button>
            <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-poppins" onClick={onBuyNow} disabled={!product.inStock}>
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default ProductGrid;