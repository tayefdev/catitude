import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import HeroSlideshow from "@/components/HeroSlideshow";
import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedProducts from "@/components/FeaturedProducts";
import BottomBanner from "@/components/BottomBanner";
import TrendingProducts from "@/components/TrendingProducts";
import BrandHighlightsBanner from "@/components/BrandHighlightsBanner";
import ShopByCategory from "@/components/ShopByCategory";
import CustomerReviews from "@/components/CustomerReviews";
import SocialMediaBanner from "@/components/SocialMediaBanner";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="p-4 sm:p-6">
          <HeroSlideshow />
        </section>

        {/* Featured Categories */}
        <FeaturedCategories />

        {/* Featured Products */}
        <FeaturedProducts />

        {/* Trending Products */}
        <TrendingProducts />

        {/* Bottom Banner */}
        <BottomBanner />

        {/* Shop by Category */}
        <ShopByCategory />

        {/* Customer Reviews */}
        <CustomerReviews />

        {/* Social Media Banner */}
        <SocialMediaBanner />

        {/* Footer */}
        <Footer />
        
        {/* Scroll to Top */}
        <ScrollToTop />
      </main>
    </div>
  );
};

export default Index;
