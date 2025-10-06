import { useState, useEffect, useRef } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import StandardProductCard from "./StandardProductCard";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { ProductInput } from "@/types/product";

interface ProductCarouselProps {
  products: ProductInput[];
  showSaveAmount?: boolean;
  className?: string;
}

const ProductCarousel = ({ 
  products, 
  showSaveAmount = false,
  className 
}: ProductCarouselProps) => {
  const [isHovered, setIsHovered] = useState(false);
      const autoplayRef = useRef(Autoplay({ delay: 6000, stopOnInteraction: false }));
  const [carouselApi, setCarouselApi] = useState<any>(null);

  // Handle hover pause/resume
  useEffect(() => {
    if (!carouselApi) return;

    if (isHovered) {
      carouselApi.plugins().autoplay?.stop();
    } else {
      carouselApi.plugins().autoplay?.play();
    }
  }, [isHovered, carouselApi]);

  // Group products into slides - 4 for desktop, 2 for mobile
  const getSlides = () => {
    const slides = [];
    
    // Group by 4 products per slide (desktop), but mobile will show only 2 per slide
    for (let i = 0; i < products.length; i += 4) {
      slides.push(products.slice(i, i + 4));
    }
    
    return slides;
  };

  const slides = getSlides();

  if (products.length === 0) {
    return null;
  }

  return (
    <div 
      className={cn("relative", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Carousel
        plugins={[autoplayRef.current]}
        opts={{
          align: "start",
          loop: true,
        }}
        setApi={setCarouselApi}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {slides.map((slide, slideIndex) => (
            <CarouselItem key={slideIndex} className="pl-2 md:pl-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {slide.map((product, index) => (
                  <div key={product.id} className={`w-full ${index >= 2 ? 'hidden md:block' : ''}`}>
                    <StandardProductCard
                      product={product}
                      showSaveAmount={showSaveAmount}
                    />
                  </div>
                ))}
                {/* Fill empty slots if needed */}
                {slide.length < 4 && (
                  Array.from({ length: 4 - slide.length }).map((_, index) => (
                    <div key={`empty-${index}`} className={`w-full ${index >= 2 ? 'hidden md:block' : ''}`} />
                  ))
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation Arrows */}
        <CarouselPrevious 
          className="left-2 md:left-4 bg-background/80 hover:bg-background border-border/50 shadow-lg"
        />
        <CarouselNext 
          className="right-2 md:right-4 bg-background/80 hover:bg-background border-border/50 shadow-lg"
        />
      </Carousel>
    </div>
  );
};

export default ProductCarousel;