import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ThreeRowProductSection from "@/components/ThreeRowProductSection";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const CatCare = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Fetch cat care products from database
  const { data: dbProducts = [], isLoading } = useQuery({
    queryKey: ['products', 'cat-care'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .or('category.ilike.%care%,title.ilike.%care%,title.ilike.%health%,title.ilike.%vitamin%,title.ilike.%medicine%,tags.cs.{care,health,vitamin,medicine}')
        .eq('in_stock', true)
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(24);

      if (error) throw error;
      return data || [];
    },
  });

  // Transform database products to match component interface
  const products = dbProducts.map(product => {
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
      title: product.title,
      price: Number(product.price),
      originalPrice: product.original_price ? Number(product.original_price) : undefined,
      image: imageArray.length > 0 
        ? String(imageArray[0])
        : '/placeholder.svg',
      inStock: product.in_stock,
      in_stock: product.in_stock,
      soldCount: product.sold_units || 0,
      category: product.category,
      tags: product.tags || []
    };
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Page Header */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-luxury-purple mb-2">Cat Care</h1>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              Health and wellness products to keep your cat happy and healthy
            </p>
          </div>
        </section>

        {/* Products Section */}
        <ThreeRowProductSection
          products={products}
          title=""
          gradient="luxury"
          showSaveAmount={true}
        />

        <Footer />
        <ScrollToTop />
      </main>
    </div>
  );
};

export default CatCare;