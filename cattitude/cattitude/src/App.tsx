import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { CartProvider } from "./contexts/CartContext";
import CartDrawer from "./components/CartDrawer";
import ErrorBoundary from "./components/ErrorBoundary";
import { Suspense, lazy } from "react";

// Lazy load all pages for better performance
const Index = lazy(() => import("./pages/Index"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Trending = lazy(() => import("./pages/Trending"));
const Treats = lazy(() => import("./pages/Treats"));
const Litter = lazy(() => import("./pages/Litter"));
const DryFood = lazy(() => import("./pages/DryFood"));
const WetFood = lazy(() => import("./pages/WetFood"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AllProducts = lazy(() => import("./pages/AllProducts"));
const NewAdminPanel = lazy(() => import("./pages/NewAdminPanel"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminPasswordReset = lazy(() => import("./pages/AdminPasswordReset"));
const CatAccessories = lazy(() => import("./pages/CatAccessories"));
const CatToys = lazy(() => import("./pages/CatToys"));
const CatCare = lazy(() => import("./pages/CatCare"));
const BusinessPolicy = lazy(() => import("./pages/BusinessPolicy"));

// Loading component for better UX
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/checkout" element={<Checkout />} />
                
                {/* Category Pages */}
                <Route path="/all-products" element={<AllProducts />} />
                <Route path="/trending" element={<Trending />} />
                <Route path="/on-sale" element={<CategoryPage />} />
                <Route path="/cat-treats" element={<Treats />} />
                <Route path="/cat-litter" element={<Litter />} />
                <Route path="/cat-dry-food" element={<DryFood />} />
                <Route path="/cat-wet-food" element={<WetFood />} />
                <Route path="/cat-accessories" element={<CatAccessories />} />
                <Route path="/cat-toys" element={<CatToys />} />
                <Route path="/cat-care" element={<CatCare />} />
                
                {/* Policy Pages */}
                <Route path="/business-policy" element={<BusinessPolicy />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/reset" element={<AdminPasswordReset />} />
                <Route path="/admin" element={<NewAdminPanel />} />
                
                {/* Product Routes - Must be after all specific routes */}
                {/* Legacy product route for backward compatibility */}
                <Route path="/product/:id" element={<ProductDetails />} />
                {/* New URL Structure: /:category/:productSlug - Must be last */}
                <Route path="/:category/:productSlug" element={<ProductDetails />} />
                
                {/* Catch-all route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <CartDrawer>
              <div />
            </CartDrawer>
          </BrowserRouter>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;