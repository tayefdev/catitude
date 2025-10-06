import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Award, Shield, Heart } from "lucide-react";

const BrandHighlightsBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      type: "review",
      title: "Customer Reviews",
      content: "Amazing quality! My cat absolutely loves the food. Fast delivery too!",
      author: "Sarah Ahmed",
      rating: 5,
      icon: <Star className="h-8 w-8 text-yellow-400" />,
      background: "from-yellow-600/20 to-orange-600/20"
    },
    {
      id: 2,
      type: "brand",
      title: "Trusted Brands",
      content: "We partner with premium brands like Whiskas, Royal Canin, and Purina",
      author: "Quality Guarantee",
      icon: <Award className="h-8 w-8 text-blue-400" />,
      background: "from-blue-600/20 to-cyan-600/20"
    },
    {
      id: 3,
      type: "review",
      title: "Customer Reviews",
      content: "Excellent service and genuine products. My Persian cat is healthier than ever!",
      author: "Rahman Khan",
      rating: 5,
      icon: <Heart className="h-8 w-8 text-pink-400" />,
      background: "from-pink-600/20 to-purple-600/20"
    },
    {
      id: 4,
      type: "offer",
      title: "Quality Promise",
      content: "100% authentic products with money-back guarantee. Your cat's health is our priority.",
      author: "Catitude Promise",
      icon: <Shield className="h-8 w-8 text-green-400" />,
      background: "from-green-600/20 to-teal-600/20"
    },
    {
      id: 5,
      type: "review",
      title: "Customer Reviews",
      content: "Been ordering for 2 years. Consistent quality and my cats love every meal!",
      author: "Fatima Begum",
      rating: 5,
      icon: <Star className="h-8 w-8 text-yellow-400" />,
      background: "from-yellow-600/20 to-amber-600/20"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);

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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`} 
      />
    ));
  };

  return (
    <section className="relative h-72 overflow-hidden bg-gradient-to-r from-background via-background/90 to-background rounded-xl mx-6 mb-16 group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.background} backdrop-blur-sm`} />
          <div className="relative h-full flex items-center justify-center px-8">
            <div className="text-center max-w-4xl">
              <div className="flex justify-center mb-4 animate-fade-in">
                {slide.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-foreground animate-fade-in">
                {slide.title}
              </h3>
              
              <blockquote className="text-xl italic mb-6 text-muted-foreground leading-relaxed animate-fade-in">
                "{slide.content}"
              </blockquote>
              
              <div className="flex flex-col items-center gap-2 animate-scale-in">
                {slide.rating && (
                  <div className="flex gap-1 mb-2">
                    {renderStars(slide.rating)}
                  </div>
                )}
                <p className="text-lg font-semibold text-foreground">
                  - {slide.author}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-primary scale-150' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default BrandHighlightsBanner;