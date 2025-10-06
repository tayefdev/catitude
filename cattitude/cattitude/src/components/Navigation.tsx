import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { smoothScrollTo, smoothScrollToTop } from "@/utils/smoothScroll";
import { useState, useEffect } from "react";

const navItems = [
  { name: "Home", action: "scroll-top" },
  { name: "Trending", action: "scroll-trending" },
  { name: "Featured", action: "scroll-featured" },
  { name: "Sale", action: "scroll-sale" }
];

const Navigation = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        // Always show when at the top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px - hide navbar
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.action === "scroll-top") {
      // Navigate to home if not already there, then scroll to top
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => smoothScrollToTop(), 100);
      } else {
        smoothScrollToTop();
      }
    } else if (item.action === "scroll-trending") {
      // First navigate to home page if not already there
      if (window.location.pathname !== '/') {
        navigate('/');
        // Wait for navigation and then scroll
        setTimeout(() => smoothScrollTo("trending", 64), 100);
      } else {
        // Already on home page, just scroll
        smoothScrollTo("trending", 64);
      }
    } else if (item.action === "scroll-featured") {
      // Navigate to home if not already there, then scroll to featured products
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => smoothScrollTo("featured-products", 64), 100);
      } else {
        smoothScrollTo("featured-products", 64);
      }
    } else if (item.action === "scroll-sale") {
      // Navigate to home if not already there, then scroll to shop by category
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => smoothScrollTo("shop-by-category", 64), 100);
      } else {
        smoothScrollTo("shop-by-category", 64);
      }
    }
  };

  return (
    <nav className={`bg-card border-b border-border/50 transition-transform duration-300 ease-in-out ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-center gap-1 sm:gap-2 py-2 sm:py-3 overflow-x-auto scrollbar-hide">
          {navItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="text-foreground hover:bg-accent hover:text-accent-foreground px-3 sm:px-6 py-2 text-xs sm:text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
              onClick={() => handleNavClick(item)}
            >
              {item.name}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;