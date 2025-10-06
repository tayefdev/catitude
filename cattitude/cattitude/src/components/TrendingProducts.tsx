import { useState, useEffect } from "react";
import { Flame } from "lucide-react";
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

const TrendingProducts = () => {
  const [products, setProducts] = useState<ProductCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('trending', true)
          .eq('in_stock', true)
          .eq('published', true)
          .order('created_at', { ascending: false })
          .limit(16);

        if (error) throw error;

        const transformedProducts = data?.map(product => {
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
          
          return {
            id: product.id,
            name: product.title,
            price: Number(product.price),
            image: imageArray.length > 0 
              ? String(imageArray[0])
              : '/src/assets/product-cat-food-1.jpg',
            inStock: product.in_stock,
            sold: product.sold_units || 0
          };
        }) || [];

        setProducts(transformedProducts);
      } catch (error) {
        console.error('Error fetching trending products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  if (loading) {
    return (
      <div className="relative" id="trending">
        <div className="text-center py-8 sm:py-12 px-4 sm:px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Flame className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 animate-pulse" />
            <h2 className="text-3xl font-bold text-luxury-purple">
              Trending Products
            </h2>
            <Flame className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 animate-pulse" />
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Loading hot picks...
          </p>
        </div>
        <div className="container mx-auto px-4">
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
      </div>
    );
  }

  return (
    <div className="relative" id="trending">
      <div className="text-center py-8 sm:py-12 px-4 sm:px-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Flame className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 animate-pulse" />
          <h2 className="text-3xl font-bold text-luxury-purple">
            Trending Products
          </h2>
          <Flame className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 animate-pulse" />
        </div>
        <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
          Hot picks that cat lovers can't get enough of
        </p>
      </div>
      
      <ThreeRowProductSection
        products={products}
        title=""
        gradient="fire"
        showSaveAmount={true}
      />
    </div>
  );
};

export default TrendingProducts;