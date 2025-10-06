import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Package, Utensils, Sparkles, Tag, Grid3X3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CategoryList = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'cat-care',
      name: 'Cat Care',
      icon: Package,
      color: 'from-blue-500 to-purple-500',
      count: '45+ Products'
    },
    {
      id: 'cat-accessories',
      name: 'Cat Accessories',
      icon: Sparkles,
      color: 'from-pink-500 to-rose-500',
      count: '85+ Products'
    },
    {
      id: 'on-sale',
      name: 'On Sale',
      icon: Tag,
      color: 'from-red-500 to-pink-500',
      count: '25+ Products'
    },
    {
      id: 'cat-toys',
      name: 'Cat Toys',
      icon: Grid3X3,
      color: 'from-purple-500 to-indigo-500',
      count: '60+ Products'
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/category/${categoryId}`);
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-background/80 via-background to-background/90">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-luxury mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our wide range of premium cat products
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.id}
                className="group cursor-pointer hover-scale bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-elegant"
                onClick={() => handleCategoryClick(category.id)}
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {category.count}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryList;