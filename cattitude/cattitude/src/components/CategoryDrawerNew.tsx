import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChevronRight, Package, Heart, PawPrint, Scissors, ShirtIcon, Gamepad2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FooterSocial from "./FooterSocial";
const logoImage = "https://res.cloudinary.com/driuvo77j/image/upload/v1758750642/cattitude_image_rdx03h.png";

interface CategoryDrawerNewProps {
  children: React.ReactNode;
}

const categories = [
  { name: "All Products", slug: "all-products", icon: Package },
  { name: "On Sale", slug: "on-sale", icon: Package },
  { name: "Cat Litter", slug: "cat-litter", icon: PawPrint },
  { name: "Dry Cat Food", slug: "cat-dry-food", icon: Package },
  { name: "Wet Cat Food", slug: "cat-wet-food", icon: Heart },
  { name: "Cat Treats", slug: "cat-treats", icon: Heart },
  { name: "Cat Accessories", slug: "cat-accessories", icon: Scissors },
  { name: "Cat Toys", slug: "cat-toys", icon: Gamepad2 },
  { name: "Cat Care", slug: "cat-care", icon: Heart },
];

const CategoryDrawerNew = ({ children }: CategoryDrawerNewProps) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleCategoryClick = (slug: string) => {
    navigate(`/${slug}`);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side="left" className="w-80 bg-card border-r border-border p-0">
        <div className="flex flex-col h-full">
          {/* Header with Logo */}
          <div className="flex items-center justify-center p-6 border-b border-border">
            <img 
              src={logoImage} 
              alt="Catitude Bangladesh" 
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Categories */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Package className="h-5 w-5 text-primary mr-2" />
                Categories
              </h2>
              <nav className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category.slug}
                    variant="ghost"
                    className="w-full justify-between text-left p-3 h-auto text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 rounded-lg"
                    onClick={() => handleCategoryClick(category.slug)}
                  >
                    <div className="flex items-center space-x-3">
                      <category.icon className="h-4 w-4 text-primary" />
                      <span className="text-sm">{category.name}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Button>
                ))}
              </nav>
            </div>
          </div>

          {/* Footer with Social Links */}
          <div className="p-4 border-t border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">Follow us on social media</p>
              <FooterSocial className="justify-center" />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CategoryDrawerNew;