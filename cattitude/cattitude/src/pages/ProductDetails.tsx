import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Minus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import ProductsYouMayLike from "@/components/ProductsYouMayLike";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { generateProductSlug, parseCategoryFromUrl } from "@/utils/urlHelpers";
import { getFirstImage, getAllImageUrls, handleImageError } from "@/utils/imageUtils";

const ProductDetails = () => {
  const { id, category, productSlug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id, category, productSlug],
    queryFn: async ({ signal }) => {
      // Handle both new URL structure (/:category/:productSlug) and legacy (/product/:id)
      if (id) {
        // Legacy URL structure
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .eq('published', true)
          .maybeSingle()
          .abortSignal(signal);
        
        if (error) throw error;
        return data;
      } else if (category && productSlug) {
        // New URL structure - find product by category and slug
        const categoryName = parseCategoryFromUrl(category);
        
        // Use a more efficient query with limit to prevent performance issues
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .ilike('category', categoryName)
          .eq('in_stock', true)
          .eq('published', true)
          .limit(50) // Limit results to prevent performance issues
          .order('created_at', { ascending: false })
          .abortSignal(signal);
        
        if (error) throw error;
        
        // Find product by matching slug (case-insensitive)
        const matchingProduct = data?.find(p => 
          generateProductSlug(p.title).toLowerCase() === productSlug.toLowerCase()
        );
        
        return matchingProduct || null;
      }
      
      return null;
    },
    enabled: !!(id || (category && productSlug)),
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  const handleBuyNow = () => {
    navigate(`/checkout?product=${product.id}&quantity=${quantity}`);
  };
  
  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: Number(product.price),
      image: getFirstImage(product.images),
      category: product.category,
      in_stock: product.in_stock
    }, quantity);
  };

  // Generate product images from database
  const productImages = getAllImageUrls(product.images);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <Sidebar isOpen={sidebarOpen} />

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      <main className={cn("transition-all duration-300 py-6", sidebarOpen ? "lg:ml-80" : "ml-0")}>
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 hover:bg-accent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <Card className="bg-gradient-card border-border/50">
                <CardContent className="p-6">
                  <div className="aspect-square rounded-lg overflow-hidden relative">
                    <img 
                      src={productImages[activeImage]} 
                      alt={product.title} 
                      className="w-full h-full object-contain bg-transparent"
                      onError={handleImageError}
                    />
                    
                    {/* Discount Badge */}
                    {product.original_price && (
                      <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-2 rounded-lg font-medium">
                        {Math.round((1 - Number(product.price) / product.original_price) * 100)}% OFF
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((image, index) => (
                  <Card 
                    key={index} 
                    className={cn(
                      "cursor-pointer transition-all duration-200 border-2", 
                      activeImage === index 
                        ? "border-primary shadow-glow" 
                        : "border-border/50 hover:border-primary/50"
                    )} 
                    onClick={() => setActiveImage(index)}
                  >
                    <CardContent className="p-2">
                      <div className="aspect-square rounded overflow-hidden">
                        <img 
                          src={image} 
                          alt={`${product.title} ${index + 1}`} 
                          className="w-full h-full object-contain bg-transparent"
                          onError={handleImageError}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Title and Category */}
              <div>
                {product.category && (
                  <Badge variant="secondary" className="mb-3 capitalize">
                    {product.category.replace('-', ' ')}
                  </Badge>
                )}
                <h1 className="text-3xl font-bold text-foreground mb-4">
                  {product.title}
                </h1>
              </div>

              {/* Sales Progress */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">Items Sold</span>
                  <span className="text-sm text-muted-foreground">
                    {product.sold_units || 0} sold
                  </span>
                </div>
                <Progress 
                  value={Math.min(((product.sold_units || 0) * (20 + Math.random() * 60)), 100)} 
                  className="h-2"
                />
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-primary">
                  Tk {Number(product.price).toFixed(0)}
                </span>
                {product.original_price && (
                  <span className="text-xl text-muted-foreground line-through">
                    Tk {product.original_price}
                  </span>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-3 h-3 rounded-full", 
                  product.in_stock ? "bg-green-500" : "bg-red-500"
                )}>
                </div>
                <span className="font-medium">
                  {product.in_stock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    disabled={!product.in_stock}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setQuantity(quantity + 1)} 
                    disabled={!product.in_stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={handleAddToCart} 
                    disabled={!product.in_stock}
                  >
                    Add to Cart
                  </Button>
                </div>

                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 text-lg" 
                  onClick={handleBuyNow} 
                  disabled={!product.in_stock}
                >
                  BUY NOW - Tk {Number(product.price) * quantity}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Products You May Like */}
      <ProductsYouMayLike currentProductId={product.id} />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProductDetails;