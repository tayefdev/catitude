import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ThreeRowProductSection from "./ThreeRowProductSection";

interface ProductCard {
  id: string;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
  sold: number;
}

const FeaturedProducts = () => {
  // Fetch featured products with React Query for automatic refetching
  const { data: products = [], isLoading: productsLoading } = useQuery<ProductCard[]>({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .eq('in_stock', true)
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(16);

      if (error) throw error;

      return data?.map(product => {
        // Handle images - could be string, array, or null
        let imageArray = [];
        if (Array.isArray(product.images)) {
          imageArray = product.images;
        } else if (typeof product.images === 'string') {
          try {
            imageArray = JSON.parse(product.images);
          } catch (e) {
            console.error('Failed to parse images JSON:', e);
            imageArray = [];
          }
        }
        
        const imageUrl = imageArray.length > 0 
          ? String(imageArray[0])
          : '/placeholder.svg';
        
        return {
          id: product.id,
          name: product.title,
          price: Number(product.price),
          image: imageUrl,
          inStock: product.in_stock,
          sold: product.sold_units || 0
        };
      }) || [];
    },
  });

  // Fetch settings for titles
  const { data: settings = [] } = useQuery({
    queryKey: ['settings', 'featured-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('key, value')
        .in('key', ['featured_products_title', 'featured_products_subtitle']);

      if (error) throw error;
      return data || [];
    },
  });

  const featuredTitle = settings.find(s => s.key === 'featured_products_title')?.value || 'Featured Products';
  const featuredSubtitle = settings.find(s => s.key === 'featured_products_subtitle')?.value || 'Discover our premium selection of cat products';

  if (productsLoading) {
    return (
      <section id="featured-products" className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-luxury-purple mb-2">
              {featuredTitle}
            </h2>
            <p className="text-muted-foreground text-sm">Loading our premium selection...</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="featured-products" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-luxury-purple mb-2">
            {featuredTitle}
          </h2>
          <p className="text-muted-foreground text-sm">{featuredSubtitle}</p>
        </div>
      </div>
      <ThreeRowProductSection
        products={products}
        title=""
        gradient="luxury"
        showSaveAmount={true}
      />
    </section>
  );
};

export default FeaturedProducts;