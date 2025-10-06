import { Search, User, ShoppingCart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
const logoImage = "https://res.cloudinary.com/driuvo77j/image/upload/v1758750642/cattitude_image_rdx03h.png";
import { useNavigate } from "react-router-dom";
import CategoryDrawerNew from "./CategoryDrawerNew";
import { useCart } from "@/contexts/CartContext";
interface HeaderProps {
  onMenuToggle: () => void;
}
const Header = ({
  onMenuToggle
}: HeaderProps) => {
  const navigate = useNavigate();
  const { getCartItemCount, setIsCartOpen } = useCart();
  return <header className="bg-card border-b border-border shadow-elegant">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Menu Button */}
          <div className="flex items-center">
            <CategoryDrawerNew>
              <Button variant="ghost" size="sm" className="text-foreground hover:bg-accent p-2">
                <Menu className="h-5 w-5" />
              </Button>
            </CategoryDrawerNew>
          </div>

          {/* Centered Logo */}
          <div className="flex-1 flex justify-center">
            <img 
              src={logoImage} 
              alt="Catitude Bangladesh Logo" 
              className="h-12 sm:h-16 w-auto object-contain cursor-pointer" 
              onClick={() => navigate('/')}
            />
          </div>

          {/* User Actions */}
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-foreground hover:bg-accent relative p-2"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5 sm:mr-2" />
              <span className="hidden sm:inline">Cart</span>
              {getCartItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                  {getCartItemCount()}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>;
};
export default Header;