import { Package, Sparkles, Tag, Gamepad2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ThreeRowProductSection from "./ThreeRowProductSection";
import StandardProductCard from "@/components/StandardProductCard";
import ProductCarousel from "./ProductCarousel";
const categories = [{
  name: "Cat Care",
  count: "45+ Products",
  icon: Package,
  color: "from-blue-500/20 to-blue-600/30",
  iconColor: "text-blue-400",
  filter: "care"
}, {
  name: "Cat Accessories",
  count: "85+ Products",
  icon: Sparkles,
  color: "from-pink-500/20 to-pink-600/30",
  iconColor: "text-pink-400",
  filter: "accessories"
}, {
  name: "On Sale",
  count: "25+ Products",
  icon: Tag,
  color: "from-red-500/20 to-red-600/30",
  iconColor: "text-red-400",
  filter: "sale"
}, {
  name: "Cat Toys",
  count: "60+ Products",
  icon: Gamepad2,
  color: "from-cyan-500/20 to-cyan-600/30",
  iconColor: "text-cyan-400",
  filter: "toys"
}];
const ShopByCategory = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch products from database
  const {
    data: allProducts,
    isLoading
  } = useQuery({
    queryKey: ['shop-by-category-products'],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from('products').select('*').eq('in_stock', true).eq('published', true).order('created_at', {
        ascending: false
      });
      if (error) throw error;
      return data;
    }
  });

  // Get products for display based on category selection
  const getDisplayProducts = () => {
    if (!allProducts) return [];
    if (!selectedCategory) {
      // Show all products by default (16 total: 8 static + 8 carousel)
      return allProducts.slice(0, 16);
    }

    // Filter products based on selected category
    const filteredProducts = allProducts.filter(p => {
      const title = p.title.toLowerCase();
      const category = p.category?.toLowerCase() || '';
      if (selectedCategory === "care") {
        return title.includes("food") || title.includes("litter") || category.includes("food") || category.includes("litter");
      }
      if (selectedCategory === "accessories") {
        return title.includes("toy") || title.includes("collar") || title.includes("bed") || category.includes("accessories") || category.includes("toy");
      }
      if (selectedCategory === "sale") {
        return p.original_price && Number(p.price) < p.original_price;
      }
      if (selectedCategory === "toys") {
        return title.includes("toy") || title.includes("play") || category.includes("toy");
      }
      return false;
    });
    return filteredProducts.slice(0, 16);
  };
  const handleCategoryClick = (categoryFilter: string) => {
    setSelectedCategory(selectedCategory === categoryFilter ? null : categoryFilter);
  };
  const displayProducts = getDisplayProducts();
  const staticProducts = displayProducts.slice(0, 8); // First 2 rows (4 each)
  const carouselProducts = displayProducts.slice(8); // Remaining for carousel

  if (isLoading) {
    return <section id="shop-by-category" className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-luxury-purple mb-2">
              Shop by Category
            </h2>
            <p className="text-muted-foreground text-sm">Explore our wide range of premium cat products</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />)}
          </div>
        </div>
      </section>;
  }
  return <section id="shop-by-category" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-luxury-purple mb-2">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-sm">
            Explore our wide range of premium cat products
          </p>
        </div>

        {/* Category Grid - Always visible */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {categories.map((category, index) => {
          // Reorder for mobile: On Sale (index 2) should be first, Cat Care (index 0) should be second
          const mobileOrder = index === 2 ? 0 : index === 0 ? 1 : index === 1 ? 2 : 3;
          const isSelected = selectedCategory === category.filter;
          return <Card key={index} className={cn("group cursor-pointer transition-all duration-300 hover:scale-105 bg-gray-900/50 border-gray-800", isSelected ? "shadow-[0_0_20px_hsl(var(--primary)/0.5)] border-primary/50 ring-2 ring-primary/30" : "hover:shadow-glow hover:border-primary/30")} onClick={() => handleCategoryClick(category.filter)} style={{
            order: `${mobileOrder}`
          }}>
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className={cn("w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center bg-gradient-to-br transition-all duration-300 group-hover:scale-110", category.color)}>
                    <category.icon className={cn("h-6 w-6 sm:h-8 sm:w-8", category.iconColor)} />
                  </div>
                  <h3 className={cn("font-semibold text-xs sm:text-sm transition-colors duration-300 mb-1", isSelected ? "text-primary" : "text-white group-hover:text-primary")}>
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-400">{category.count}</p>
                </CardContent>
              </Card>;
        })}
        </div>

        {/* Products Display */}
        {displayProducts.length > 0 && <div className="space-y-12">
            {/* First Two Rows (Static Grid) */}
            {staticProducts.length > 0 && <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {staticProducts.map(product => <StandardProductCard key={product.id} product={{
            id: product.id,
            name: product.title,
            price: Number(product.price),
            originalPrice: product.original_price,
            image: Array.isArray(product.images) && product.images.length > 0 ? String(product.images[0]) : '/placeholder.jpg',
            inStock: product.in_stock,
            category: product.category
          }} />)}
              </div>}

            {/* Third Row (Product Carousel) */}
            {carouselProducts.length > 0 && (
              <div className="mt-8">
                <ProductCarousel
                  products={carouselProducts.map(product => ({
                    id: product.id,
                    name: product.title,
                    price: Number(product.price),
                    originalPrice: product.original_price,
                    image: Array.isArray(product.images) && product.images.length > 0 ? String(product.images[0]) : '/placeholder.jpg',
                    inStock: product.in_stock,
                    category: product.category
                  }))}
                  showSaveAmount={false}
                />
              </div>
            )}
          </div>}
      </div>
    </section>;
};
export default ShopByCategory;