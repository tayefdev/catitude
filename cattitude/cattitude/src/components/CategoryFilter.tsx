import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cat, Dog, Bird, Fish, Rabbit, Zap } from "lucide-react";
import ThreeRowProductSection from "./ThreeRowProductSection";
import { sampleProducts } from "@/data/products";

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  filter: string;
  color: string;
}

const categories: Category[] = [
  {
    id: "cat-care",
    name: "Cat Care",
    icon: <Cat className="h-6 w-6" />,
    filter: "cat",
    color: "from-pink-500 to-purple-600"
  },
  {
    id: "dog-care",
    name: "Dog Care", 
    icon: <Dog className="h-6 w-6" />,
    filter: "dog",
    color: "from-blue-500 to-cyan-600"
  },
  {
    id: "bird-care",
    name: "Bird Care",
    icon: <Bird className="h-6 w-6" />,
    filter: "bird", 
    color: "from-green-500 to-emerald-600"
  },
  {
    id: "fish-care",
    name: "Fish Care",
    icon: <Fish className="h-6 w-6" />,
    filter: "fish",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "small-pets",
    name: "Small Pets",
    icon: <Rabbit className="h-6 w-6" />,
    filter: "small-pets",
    color: "from-orange-500 to-red-600"
  },
  {
    id: "all",
    name: "All Products",
    icon: <Zap className="h-6 w-6" />,
    filter: "all",
    color: "from-purple-500 to-pink-600"
  }
];

const CategoryFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = selectedCategory === "all" 
    ? sampleProducts 
    : sampleProducts.filter(product => product.category === selectedCategory);

  // Import demo images and update first 6 products
  const productsWithImages = filteredProducts.map((product, index) => {
    if (index < 6) {
      return {
        ...product,
        image: `/src/assets/product-cat-food-${(index % 6) + 1}.jpg`
      };
    }
    return product;
  });

  const selectedCategoryName = categories.find(cat => cat.filter === selectedCategory)?.name || "All Products";

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-luxury">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-luxury mb-6 font-heading">
            Shop by Category
          </h2>
          
          {/* Category Filter Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
            {categories.map((category) => (
              <Card
                key={category.id}
                className={`cursor-pointer transition-all duration-300 p-3 sm:p-4 text-center hover:shadow-elegant ${
                  selectedCategory === category.filter
                    ? 'border-primary shadow-luxury bg-primary/10'
                    : 'border-border/50 hover:border-primary/30'
                }`}
                onClick={() => setSelectedCategory(category.filter)}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-white`}>
                  {category.icon}
                </div>
                <h3 className="font-semibold text-xs sm:text-sm font-body">
                  {category.name}
                </h3>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {category.filter === "all" ? sampleProducts.length : filteredProducts.length}
                </Badge>
              </Card>
            ))}
          </div>
        </div>

        {/* Three Row Product Display */}
        <ThreeRowProductSection
          products={productsWithImages.slice(0, 16)}
          title={`${selectedCategoryName} Collection`}
          gradient="luxury"
          showSaveAmount={true}
        />
      </div>
    </section>
  );
};

export default CategoryFilter;