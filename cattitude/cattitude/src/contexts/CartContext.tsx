import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';
import { ProductInput, normalizeProduct, getProductImage } from '@/types/product';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  image?: string;
  category?: string;
  quantity: number;
  in_stock?: boolean;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: ProductInput | Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage with debouncing to prevent excessive writes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }, 300); // Debounce by 300ms

    return () => clearTimeout(timeoutId);
  }, [cartItems]);

  const addToCart = useCallback((product: ProductInput | Omit<CartItem, 'quantity'>, quantity = 1) => {
    // Normalize the product data if it's a ProductInput
    const normalizedProduct = 'title' in product 
      ? product as Omit<CartItem, 'quantity'>
      : {
          id: normalizeProduct(product as ProductInput).id,
          title: normalizeProduct(product as ProductInput).title,
          price: normalizeProduct(product as ProductInput).price,
          image: getProductImage(product as ProductInput),
          category: normalizeProduct(product as ProductInput).category,
          in_stock: normalizeProduct(product as ProductInput).in_stock
        };

    if (!normalizedProduct.in_stock) {
      toast({
        title: "Out of Stock",
        description: "This product is currently out of stock",
        variant: "destructive",
      });
      return;
    }

    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === normalizedProduct.id);
      
      if (existingItem) {
        const updatedItems = prev.map(item =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        
        toast({
          title: "Cart Updated",
          description: `${normalizedProduct.title} quantity updated`,
        });
        
        return updatedItems;
      } else {
        const newItem: CartItem = { ...normalizedProduct, quantity };
        
        toast({
          title: "Added to Cart",
          description: `${normalizedProduct.title} has been added to your cart`,
        });
        
        return [...prev, newItem];
      }
    });
  }, []);

  const removeFromCart = (productId: string) => {
    setCartItems(prev => {
      const item = prev.find(item => item.id === productId);
      const updatedItems = prev.filter(item => item.id !== productId);
      
      if (item) {
        toast({
          title: "Removed from Cart",
          description: `${item.title} has been removed from your cart`,
        });
      }
      
      return updatedItems;
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    toast({
      title: "Cart Cleared",
      description: "All items have been removed from your cart",
    });
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
    isCartOpen,
    setIsCartOpen,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};