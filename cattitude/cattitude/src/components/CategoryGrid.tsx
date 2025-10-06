import { Package, Heart, Scissors, PawPrint, Tag, Grid3X3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categories = [
  {
    name: "Cat Litter",
    icon: PawPrint,
    color: "from-green-500/20 to-green-600/30",
    iconColor: "text-green-400"
  },
  {
    name: "Cat Dry Food",
    icon: Package,
    color: "from-purple-500/20 to-purple-600/30",
    iconColor: "text-purple-400"
  },
  {
    name: "Cat Wet Food",
    icon: Package,
    color: "from-blue-500/20 to-blue-600/30",
    iconColor: "text-blue-400"
  },
  {
    name: "Cat Accessories",
    icon: Scissors,
    color: "from-orange-500/20 to-orange-600/30",
    iconColor: "text-orange-400"
  },
  {
    name: "Cat Treats",
    icon: Tag,
    color: "from-pink-500/20 to-pink-600/30",
    iconColor: "text-pink-400"
  },
  {
    name: "All Products",
    icon: Grid3X3,
    color: "from-cyan-500/20 to-cyan-600/30",
    iconColor: "text-cyan-400"
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Featured Categories</h2>
          <p className="text-muted-foreground">Discover our premium pet care collections</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-glow bg-gradient-card border-border/50 hover:border-primary/30"
            >
              <CardContent className="p-6 text-center">
                <div className={cn(
                  "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-gradient-to-br transition-all duration-300 group-hover:scale-110",
                  category.color
                )}>
                  <category.icon className={cn("h-8 w-8", category.iconColor)} />
                </div>
                <h3 className="font-semibold text-card-foreground text-sm group-hover:text-primary transition-colors duration-300">
                  {category.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;