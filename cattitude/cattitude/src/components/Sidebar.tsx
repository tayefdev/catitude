import { ChevronRight, Package, Gamepad2, Scissors, Heart, ShirtIcon, PawPrint, Rabbit, Bird } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
}

const categories = [
  { name: "On Sale", icon: Package, hasSubmenu: true },
  { name: "Cat Litter & Boxes", icon: PawPrint, hasSubmenu: true },
  { name: "Dry Cat Food", icon: Package, hasSubmenu: true },
  { name: "Wet Cat Food", icon: Heart, hasSubmenu: true },
  { name: "Cat Accessories", icon: Scissors, hasSubmenu: true },
  { name: "Cat Medicine", icon: Heart, hasSubmenu: true },
];

const Sidebar = ({ isOpen }: SidebarProps) => {
  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-sidebar border-r border-sidebar-border transition-transform duration-300 z-40 overflow-y-auto",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "w-80"
      )}
    >
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-6">
          <Package className="h-5 w-5 text-sidebar-primary" />
          <h2 className="text-lg font-semibold text-sidebar-foreground">Categories</h2>
        </div>
        
        <nav className="space-y-2">
          {categories.map((category, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-between text-left p-3 h-auto text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <category.icon className="h-4 w-4 text-sidebar-primary" />
                <span className="text-sm">{category.name}</span>
              </div>
              {category.hasSubmenu && (
                <ChevronRight className="h-4 w-4 text-sidebar-foreground/60" />
              )}
            </Button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;