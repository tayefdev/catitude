import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { sampleProducts } from "@/data/products";
import { cn } from "@/lib/utils";

const Trending = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Get trending products (products with high ratings and sales)
  const trendingProducts = sampleProducts
    .filter(p => p.category === 'cat' && p.rating >= 4.5 && (p.sold || 0) > 100)
    .slice(0, 12);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Page Header */}
        <section className="py-16 px-6 bg-gradient-to-br from-background via-background/95 to-background/90">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-luxury mb-4 font-poppins">Trending Products</h1>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-poppins">
              Discover the most popular cat products loved by pet owners everywhere
            </p>
          </div>
        </section>

        {/* Trending Products */}
        <ProductGrid 
          products={trendingProducts} 
          title="Most Popular This Month" 
          showCarousel={true}
        />

        <Footer />
      </main>
    </div>
  );
};

export default Trending;