import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { generateProductUrl } from "@/utils/urlHelpers";
interface Product {
  id: string;
  title: string;
  price: number;
  images: any; // Use any for Json compatibility
  in_stock: boolean;
  sold_units: number;
  created_at: string;
  category?: string;
}
interface TrendingProductsEnhancedProps {
  title?: string;
}
const TrendingProductsEnhanced = ({
  title = "Trending Products"
}: TrendingProductsEnhancedProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const carouselRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout>();

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Check if document is hidden (Page Visibility API)
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const {
          data,
          error
        } = await supabase.from('products').select('*').eq('trending', true).eq('in_stock', true).eq('published', true).order('created_at', {
          ascending: false
        });
        if (error) throw error;
        // Transform the data to ensure images is an array
        const transformedData = (data || []).map(product => ({
          ...product,
          images: Array.isArray(product.images) ? product.images : typeof product.images === 'string' ? [product.images] : []
        }));
        setProducts(transformedData);
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to empty array
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Auto-reflow: latest 4 → Row 1, next 4 → Row 2, remainder → Carousel
  const row1Products = products.slice(0, 4);
  const row2Products = products.slice(4, 8);
  const carouselProducts = products.slice(8);

  // Carousel logic - responsive items per view
  const [itemsPerView, setItemsPerView] = useState(window.innerWidth >= 768 ? 4 : 2);

  // Update itemsPerView on window resize
  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth >= 768 ? 4 : 2);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const totalCarouselItems = carouselProducts.length;
  useEffect(() => {
    if (isReducedMotion || isPaused || totalCarouselItems === 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return;
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + itemsPerView) % totalCarouselItems);
    }, 3000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [itemsPerView, totalCarouselItems, isReducedMotion, isPaused]);
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);
  const handleFocus = () => setIsPaused(true);
  const handleBlur = () => setIsPaused(false);
  const handleProductClick = (product: Product) => {
    // Use new URL structure if category is available, otherwise fall back to legacy
    if (product.category) {
      const productUrl = generateProductUrl(product.category, product.title);
      navigate(productUrl);
    } else {
      navigate(`/product/${product.id}`);
    }
  };
  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`
    });
  };
  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    navigate('/checkout', {
      state: {
        product
      }
    });
  };
  const renderProductCard = (product: Product, showRank?: number) => <Card key={product.id} className="group cursor-pointer hover-scale bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-elegant" onClick={() => handleProductClick(product)}>
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-t-lg">
          <img src={product.images[0] || '/placeholder.svg'} alt={product.title} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" />
          
          {/* Trending rank for static rows */}
          {showRank}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-4 line-clamp-2 group-hover:text-primary transition-colors font-poppins">
            {product.title}
          </h3>
          
          {/* In Stock and Price on same line */}
          <div className="flex items-center justify-between mb-2">
            <Badge variant={product.in_stock ? "default" : "secondary"}>
              {product.in_stock ? "In Stock" : "Out of Stock"}
            </Badge>
            <span className="text-xl font-bold text-primary font-poppins">৳{product.price}</span>
          </div>

          {/* Sold units below */}
          <div className="mb-4">
            <span className="text-xs text-muted-foreground">{product.sold_units || 0} units sold</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={e => handleAddToCart(e, product)} disabled={!product.in_stock}>
              Add to Cart
            </Button>
            <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={e => handleBuyNow(e, product)} disabled={!product.in_stock}>
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>;
  if (loading) {
    return <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">{title}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({
            length: 8
          }).map((_, i) => <div key={i} className="animate-pulse">
                <div className="aspect-square bg-muted rounded-lg mb-3"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </div>)}
          </div>
        </div>
      </section>;
  }
  return <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
          <p className="text-muted-foreground text-lg">
            Discover what's hot right now
          </p>
        </div>

        {/* Row 1: Latest 4 products */}
        {row1Products.length > 0 && <div className="mb-12">
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {row1Products.map((product, index) => renderProductCard(product, index + 1))}
            </div>
          </div>}

        {/* Row 2: Next 4 products */}
        {row2Products.length > 0 && <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-muted-foreground">Rising Stars</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {row2Products.map((product, index) => renderProductCard(product, index + 5))}
            </div>
          </div>}

        {/* Row 3: Endless Carousel */}
        {carouselProducts.length > 0 && <div className="mb-8">
            
            
          </div>}
      </div>
    </section>;
};
export default TrendingProductsEnhanced;