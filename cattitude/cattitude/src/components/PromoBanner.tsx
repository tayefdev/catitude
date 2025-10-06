import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PromoBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      title: "Flash Sale",
      subtitle: "Up to 50% Off",
      description: "Premium cat food and accessories at unbeatable prices",
      cta: "Shop Now",
      background: "from-red-600/20 to-orange-600/20",
      textColor: "text-red-100"
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Latest Collection",
      description: "Discover the newest additions to our premium cat care line",
      cta: "Explore",
      background: "from-blue-600/20 to-purple-600/20",
      textColor: "text-blue-100"
    },
    {
      id: 3,
      title: "Free Delivery",
      subtitle: "On Orders Over Tk1500",
      description: "Get your favorite cat products delivered right to your door",
      cta: "Learn More",
      background: "from-green-600/20 to-teal-600/20",
      textColor: "text-green-100"
    },
    {
      id: 4,
      title: "Weekend Special",
      subtitle: "Buy 2 Get 1 Free",
      description: "Stock up on your cat's favorite treats and save big",
      cta: "Shop Deals",
      background: "from-purple-600/20 to-pink-600/20",
      textColor: "text-purple-100"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative h-48 sm:h-80 overflow-hidden rounded-xl">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.background} backdrop-blur-sm`} />
          <div className="relative h-full flex items-center justify-center px-4 sm:px-8">
            <div className="text-center max-w-4xl">
              <h2 className={`text-2xl sm:text-5xl font-bold mb-2 sm:mb-4 ${slide.textColor} animate-fade-in`}>
                {slide.title}
              </h2>
              <p className={`text-lg sm:text-2xl font-semibold mb-2 sm:mb-4 ${slide.textColor} animate-fade-in`}>
                {slide.subtitle}
              </p>
              <p className={`text-sm sm:text-lg mb-4 sm:mb-8 ${slide.textColor} opacity-90 animate-fade-in`}>
                {slide.description}
              </p>
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-lg animate-scale-in"
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-12 sm:w-12 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-12 sm:w-12 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={nextSlide}
      >
        <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-primary scale-125' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;