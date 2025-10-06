import { useState, useEffect, useRef } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  customer_name: string;
  review_text: string;
  rating: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

interface ReviewsCarouselProps {
  reviews: Review[];
  className?: string;
}

const ReviewsCarousel = ({ reviews, className }: ReviewsCarouselProps) => {
  const [isHovered, setIsHovered] = useState(false);
      const autoplayRef = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));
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

  // Group reviews into slides - 4 for desktop, 1 for mobile
  const getSlides = () => {
    const slides = [];
    
    // Group by 4 reviews per slide (desktop), but mobile will show only 1 per slide
    for (let i = 0; i < reviews.length; i += 4) {
      slides.push(reviews.slice(i, i + 4));
    }
    
    return slides;
  };

  const slides = getSlides();

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={cn(
          "h-4 w-4",
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        )}
      />
    ));
  };

  if (reviews.length === 0) {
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
                {slide.map((review, index) => (
                  <div key={review.id} className={`w-full ${index >= 2 ? 'hidden md:block' : ''}`}>
                    <Card className="h-full bg-gradient-to-br from-card/50 to-background/50 border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 group">
                      <CardContent className="p-4 md:p-6 h-full flex flex-col">
                        {/* Stars */}
                        <div className="flex items-center gap-1 mb-3">
                          {renderStars(review.rating)}
                        </div>
                        
                        {/* Review Text */}
                        <p className="text-xs md:text-sm text-muted-foreground mb-3 flex-grow leading-relaxed line-clamp-4">
                          "{review.review_text}"
                        </p>
                        
                        {/* Customer Name */}
                        <div className="mt-auto">
                          <p className="font-semibold text-foreground text-xs md:text-sm">
                            {review.customer_name}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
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

export default ReviewsCarousel;
