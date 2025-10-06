import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Product {
  id: string;
  title: string;
  price: number;
  images: any; // Use any for Json compatibility
  in_stock: boolean;
  sold_units: number;
  description?: string;
}

const ITEMS_PER_PAGE = 12;

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Get the category from the URL path
  const currentPath = location.pathname;
  const categoryFromPath = currentPath.replace('/', '');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Category mapping
  const categoryNames: Record<string, string> = {
    'cat-litter': 'Cat Litter',
    'cat-dry-food': 'Cat Dry Food',
    'cat-wet-food': 'Cat Wet Food',
    'cat-accessories': 'Cat Accessories',
    'cat-treats': 'Cat Treats',
    'all-products': 'All Products',
    'cat-care': 'Cat Care',
    'cat-toys': 'Cat Toys',
    'on-sale': 'Sale Products'
  };

  // Use path-based category if slug is not available
  const actualCategory = slug || categoryFromPath;
  const categoryName = actualCategory ? categoryNames[actualCategory] || 'Products' : 'Products';
  
  // Debug logging removed for production
  
  // Force title for on-sale to test
  const displayTitle = actualCategory === 'on-sale' ? 'Sale Products' : categoryName;

  useEffect(() => {
    const fetchProducts = async () => {
      if (!actualCategory) return;
      
      setLoading(true);
      try {
        let query = supabase.from('products').select('*', { count: 'exact' }).eq('in_stock', true).eq('published', true);

        // Apply tag filter for specific categories (except 'all-products' and 'on-sale')
        if (actualCategory !== 'all-products' && actualCategory !== 'on-sale') {
          // Use a single query with join instead of multiple queries
          const { data: productsWithTags, error: tagError } = await supabase
            .from('products')
            .select(`
              *,
              product_tags!inner(
                tags!inner(
                  slug
                )
              )
            `)
            .eq('product_tags.tags.slug', actualCategory)
            .eq('in_stock', true)
            .eq('published', true)
            .order('created_at', { ascending: false })
            .range((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE - 1);

          if (tagError) {
            console.error('Error fetching products with tags:', tagError);
            setProducts([]);
            setTotalCount(0);
            setLoading(false);
            return;
          }

          if (!productsWithTags || productsWithTags.length === 0) {
            setProducts([]);
            setTotalCount(0);
            setLoading(false);
            return;
          }

          // Get total count for pagination
          const { count } = await supabase
            .from('products')
            .select('*', { count: 'exact', head: true })
            .eq('product_tags.tags.slug', actualCategory)
            .eq('in_stock', true)
            .eq('published', true);

          setProducts(productsWithTags);
          setTotalCount(count || 0);
          setLoading(false);
          return;
        } else if (actualCategory === 'on-sale') {
          // For on-sale category, get all products and filter in JavaScript
          const { data: allProducts, error: allError } = await supabase
            .from('products')
            .select('*')
            .not('original_price', 'is', null)
            .eq('in_stock', true)
            .eq('published', true)
            .order('created_at', { ascending: false });

          if (allError) {
            console.error('Error fetching products:', allError);
            throw allError;
          }

          console.log('All products with original_price:', allProducts?.length || 0);

          // Filter products where original_price > price
          const saleProducts = (allProducts || []).filter(product => 
            product.original_price && Number(product.original_price) > Number(product.price)
          );

          console.log('Sale products found:', saleProducts.length);

          // Apply pagination to filtered results
          const from = (currentPage - 1) * ITEMS_PER_PAGE;
          const to = from + ITEMS_PER_PAGE;
          const paginatedProducts = saleProducts.slice(from, to);

          // Transform the data to ensure images is an array
          const transformedData = paginatedProducts.map(product => ({
            ...product,
            images: Array.isArray(product.images) ? product.images : 
                    typeof product.images === 'string' ? [product.images] : []
          }));
          
          console.log('Setting products:', transformedData.length);
          setProducts(transformedData);
          setTotalCount(saleProducts.length);
          setLoading(false);
          return;
        }

        // Add pagination
        const from = (currentPage - 1) * ITEMS_PER_PAGE;
        const to = from + ITEMS_PER_PAGE - 1;
        
        const { data, error, count } = await query
          .range(from, to)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform the data to ensure images is an array
        const transformedData = (data || []).map(product => ({
          ...product,
          images: Array.isArray(product.images) ? product.images : 
                  typeof product.images === 'string' ? [product.images] : []
        }));
        
        setProducts(transformedData);
        setTotalCount(count || 0);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
        setTotalCount(0);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [actualCategory, currentPage]);

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    navigate('/checkout', { state: { product } });
  };

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  const renderProductCard = (product: Product) => (
    <Card 
      key={product.id}
      className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
      onClick={() => handleProductClick(product.id)}
    >
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.images[0] || '/placeholder.svg'}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* In-stock badge */}
          <Badge 
            variant={product.in_stock ? "default" : "destructive"}
            className="absolute top-2 left-2 text-xs"
          >
            {product.in_stock ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          
          {/* Footer: Price left, Sold right */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary">৳{product.price}</span>
            <span className="text-sm text-muted-foreground">Sold: {product.sold_units}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={(e) => handleAddToCart(e, product)}
              disabled={!product.in_stock}
            >
              Add to Cart
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={(e) => handleBuyNow(e, product)}
              disabled={!product.in_stock}
            >
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Page Header */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-luxury-purple mb-2">{displayTitle}</h1>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              {actualCategory === 'all-products' 
                ? 'Browse our complete collection of premium cat products'
                : actualCategory === 'on-sale'
                ? 'Limited time offers! Grab these amazing deals before they\'re gone'
                : `Discover our premium ${categoryName.toLowerCase()} collection`
              }
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-square bg-muted rounded-lg mb-3"></div>
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold text-muted-foreground mb-2">No products found</h3>
                <p className="text-muted-foreground">
                  We're working on adding more products to this category.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                  {products.map(renderProductCard)}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                      if (page > totalPages) return null;
                      
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </Button>
                      );
                    })}
                    
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default CategoryPage;