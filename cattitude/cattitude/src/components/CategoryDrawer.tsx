import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import FooterSocial from "./FooterSocial";

interface CategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  { name: "Cat Treats", slug: "cat-treats", path: "/cat-treats" },
  { name: "Cat Litter", slug: "cat-litter", path: "/cat-litter" },
  { name: "Dry Food", slug: "cat-dry-food", path: "/cat-dry-food" },
  { name: "Wet Food", slug: "cat-wet-food", path: "/cat-wet-food" },
];

const CategoryDrawer = ({ isOpen, onClose }: CategoryDrawerProps) => {
  const navigate = useNavigate();

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleCategoryClick = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen w-80 bg-background border-r border-border transition-transform duration-300 z-50 overflow-y-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-foreground">Categories</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Categories */}
          <nav className="space-y-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.slug}
                variant="ghost"
                className="w-full justify-start text-left p-4 h-auto font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                onClick={() => handleCategoryClick(category.path)}
              >
                {category.name}
              </Button>
            ))}
          </nav>

          {/* Social Media Section */}
          <div className="mt-auto pt-6 border-t border-border">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">Follow Us</h3>
            <FooterSocial size="large" className="justify-start" />
          </div>
        </div>
      </aside>
    </>
  );
};

export default CategoryDrawer;