import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PaginatedProductSection from "@/components/PaginatedProductSection";
import { sampleProducts } from "@/data/products";

const Treats = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Get treat products (filter by name containing "treat")
  const treatProducts = sampleProducts
    .filter(p => p.category === 'cat' && p.name.toLowerCase().includes('treat'))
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
            <h1 className="text-4xl md:text-5xl font-bold text-luxury-purple mb-2">Cat Treats</h1>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              Delicious and healthy treats to reward your feline friend
            </p>
          </div>
        </section>

        {/* Treat Products */}
        <PaginatedProductSection 
          products={treatProducts} 
          title=""
          showSaveAmount={true}
        />

        <Footer />
        <ScrollToTop />
      </main>
    </div>
  );
};

export default Treats;