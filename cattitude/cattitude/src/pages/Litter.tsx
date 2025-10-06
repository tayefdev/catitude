import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PaginatedProductSection from "@/components/PaginatedProductSection";
import { sampleProducts } from "@/data/products";

const Litter = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Get litter products (filter by name containing "litter" or "box")
  const litterProducts = sampleProducts
    .filter(p => p.category === 'cat' && (
      p.name.toLowerCase().includes('litter') || 
      p.name.toLowerCase().includes('box')
    ))
    .map((product, index) => ({
      ...product,
      image: index < 6 ? `/src/assets/product-cat-food-${(index % 6) + 1}.jpg` : product.image
    }));

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Page Header */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-luxury-purple mb-2">Cat Litter</h1>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              High-quality litter solutions for a clean and comfortable environment
            </p>
          </div>
        </section>

        {/* Litter Products */}
        <PaginatedProductSection 
          products={litterProducts} 
          title=""
          showSaveAmount={true}
        />

        <Footer />
        <ScrollToTop />
      </main>
    </div>
  );
};

export default Litter;