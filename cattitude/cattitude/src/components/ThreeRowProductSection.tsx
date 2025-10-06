import { useState, useEffect } from "react";
import StandardProductCard from "./StandardProductCard";
import ProductCarousel from "./ProductCarousel";
import { ProductInput } from "@/types/product";

interface ThreeRowProductSectionProps {
  products: ProductInput[];
  title: string;
  gradient?: "luxury" | "fire";
  showSaveAmount?: boolean;
}

const ThreeRowProductSection = ({ 
  products, 
  title, 
  gradient = "luxury",
  showSaveAmount = false 
}: ThreeRowProductSectionProps) => {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Divide products into 2 static rows + 1 carousel
  const row1Products = products.slice(0, 4);
  const row2Products = products.slice(4, 8);
  const carouselProducts = products.slice(8);

  const gradientClass = gradient === "fire" ? "bg-gradient-fire-subtle" : "bg-gradient-luxury";

  return (
    <section className="py-8">
      {/* Proper container with max-width and margins for desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              {title}
            </h2>
          </div>
        )}

        {/* Display up to 24 products in 6 rows of 4 (desktop) or 3 rows of 2 (mobile) */}
        {/* Products 1-8: Two static rows */}
        <div className="space-y-6 mb-8">
          {/* First Row - Desktop: 4 items, Mobile: 2 items */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {row1Products.map((product) => (
              <div key={product.id} className="w-full">
                <StandardProductCard
                  product={product}
                  showSaveAmount={showSaveAmount}
                />
              </div>
            ))}
          </div>

          {/* Second Row - Desktop: 4 items, Mobile: 2 items */}
          {row2Products.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {row2Products.map((product) => (
                <div key={product.id} className="w-full">
                  <StandardProductCard
                    product={product}
                    showSaveAmount={showSaveAmount}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Third Row - Carousel */}
        {carouselProducts.length > 0 && (
          <div className="mt-8">
            <ProductCarousel
              products={carouselProducts}
              showSaveAmount={showSaveAmount}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ThreeRowProductSection;