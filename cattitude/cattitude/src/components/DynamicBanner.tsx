import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Banner {
  id: string;
  title: string;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  banner_type: 'top' | 'bottom';
}

const DynamicBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const { data, error } = await supabase
        .from('banners')
        .select('*')
        .eq('is_active', true)
        .eq('banner_type', 'top')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBanners(data || []);
    } catch (error) {
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAutoPlaying || banners.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, banners.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  const handleBannerClick = (link_url: string | null) => {
    if (link_url) {
      window.open(link_url, '_blank');
    }
  };

  if (loading) {
    return (
      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative h-48 sm:h-80 overflow-hidden rounded-xl bg-muted animate-pulse" />
        </div>
      </section>
    );
  }

  if (banners.length === 0) {
    return null; // Don't render anything if no banners
  }

  return (
    <section className="py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative h-48 sm:h-64 md:h-80 overflow-hidden rounded-xl group">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-1000 cursor-pointer ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={() => handleBannerClick(banner.link_url)}
            >
              <img 
                src={banner.image_url} 
                alt={banner.title || "Banner"}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              {banner.title && (
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-sm sm:text-xl md:text-2xl font-bold mb-2 drop-shadow-lg">
                    {banner.title}
                  </h3>
                </div>
              )}
            </div>
          ))}

          {banners.length > 1 && (
            <>
              {/* Navigation Arrows */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-10 w-10 sm:h-12 sm:w-12 bg-black/30 hover:bg-black/50 text-white border-0 opacity-70 group-hover:opacity-100 transition-all duration-300 rounded-full touch-manipulation"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-10 w-10 sm:h-12 sm:w-12 bg-black/30 hover:bg-black/50 text-white border-0 opacity-70 group-hover:opacity-100 transition-all duration-300 rounded-full touch-manipulation"
                onClick={nextSlide}
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>

              {/* Slide Indicators */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {banners.map((_, index) => (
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
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default DynamicBanner;