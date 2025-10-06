import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ThreeRowProductSection from "@/components/ThreeRowProductSection";
import { sampleProducts } from "@/data/products";

const CatLitter = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Filter products for cat litter
  const litterProducts = sampleProducts
    .filter(product => 
      product.name.toLowerCase().includes('litter') ||
      product.category?.toLowerCase().includes('litter')
    )
    .slice(0, 16)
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
              Premium cat litter solutions for optimal hygiene and comfort
            </p>
          </div>
        </section>

        {/* Products Section */}
        <ThreeRowProductSection
          products={litterProducts}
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

export default CatLitter;