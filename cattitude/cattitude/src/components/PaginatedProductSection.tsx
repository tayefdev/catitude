import { useState } from "react";
import StandardProductCard from "./StandardProductCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  original_price?: number;
  image: string;
  images?: string[] | any[];
  inStock: boolean;
  in_stock?: boolean;
  sold?: number;
  category?: string;
  sale_price?: number;
}

interface PaginatedProductSectionProps {
  products: Product[];
  title?: string;
  showSaveAmount?: boolean;
}

const PRODUCTS_PER_PAGE = 24;

const PaginatedProductSection = ({ 
  products, 
  title,
  showSaveAmount = false 
}: PaginatedProductSectionProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Add first page and ellipsis if needed
    if (startPage > 1) {
      pages.push(
        <Button
          key={1}
          variant={1 === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => goToPage(1)}
          className={1 === currentPage ? "bg-luxury-purple text-white" : ""}
        >
          1
        </Button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="px-2 text-muted-foreground">
            ...
          </span>
        );
      }
    }

    // Add visible page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => goToPage(i)}
          className={i === currentPage ? "bg-luxury-purple text-white" : ""}
        >
          {i}
        </Button>
      );
    }

    // Add last page and ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis2" className="px-2 text-muted-foreground">
            ...
          </span>
        );
      }
      pages.push(
        <Button
          key={totalPages}
          variant={totalPages === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => goToPage(totalPages)}
          className={totalPages === currentPage ? "bg-luxury-purple text-white" : ""}
        >
          {totalPages}
        </Button>
      );
    }

    return pages;
  };

  return (
    <section className="py-8">
      {/* Proper container with max-width and margins for desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-luxury-purple mb-2">
              {title}
            </h2>
          </div>
        )}

        {/* Products Grid - 24 products per page */}
        <div className="space-y-6 mb-8">
          {/* Display products in rows of 4 (desktop) or 2 (mobile) */}
          {Array.from({ length: Math.ceil(currentProducts.length / 4) }).map((_, rowIndex) => {
            const startProductIndex = rowIndex * 4;
            const rowProducts = currentProducts.slice(startProductIndex, startProductIndex + 4);
            
            return (
              <div key={rowIndex} className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {rowProducts.map((product) => (
                  <div key={product.id} className="w-full">
                    <StandardProductCard
                      product={product}
                      showSaveAmount={showSaveAmount}
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center space-y-4">
            {/* Page Info */}
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1}-{Math.min(endIndex, products.length)} of {products.length} products
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center space-x-2">
              {/* Previous Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevious}
                disabled={currentPage === 1}
                className="flex items-center"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>

              {/* Page Numbers */}
              <div className="hidden sm:flex items-center space-x-1">
                {renderPageNumbers()}
              </div>

              {/* Mobile: Simple page indicator */}
              <div className="sm:hidden px-4 py-2 text-sm bg-muted rounded">
                {currentPage} / {totalPages}
              </div>

              {/* Next Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={goToNext}
                disabled={currentPage === totalPages}
                className="flex items-center"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            {/* Mobile Page Navigation */}
            <div className="sm:hidden flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(1)}
                disabled={currentPage === 1}
              >
                First
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(totalPages)}
                disabled={currentPage === totalPages}
              >
                Last
              </Button>
            </div>
          </div>
        )}

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PaginatedProductSection;
