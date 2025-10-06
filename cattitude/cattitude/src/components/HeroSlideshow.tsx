import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
interface Banner {
  id: string;
  title: string;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  banner_type: 'top' | 'bottom';
}
const HeroSlideshow = () => {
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
      console.error('Error fetching hero banners:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAutoPlaying || banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, banners.length]);
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % banners.length);
    setIsAutoPlaying(false);
  };
  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length);
    setIsAutoPlaying(false);
  };
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const handleBannerClick = (link_url: string | null) => {
    if (link_url) {
      window.open(link_url, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="relative h-48 sm:h-64 md:h-80 bg-gradient-hero rounded-xl overflow-hidden shadow-elegant animate-pulse">
        <div className="h-full bg-muted" />
      </div>
    );
  }

  if (banners.length === 0) {
    return null; // Don't render anything if no banners
  }
  return <div className="relative h-48 sm:h-64 md:h-80 bg-gradient-hero rounded-xl overflow-hidden shadow-elegant group">
      {/* Slides */}
      <div className="relative h-full">
        {banners.map((banner, index) => <div key={banner.id} className={cn("absolute inset-0 transition-opacity duration-700 ease-in-out cursor-pointer", index === currentSlide ? "opacity-100" : "opacity-0")} onClick={() => handleBannerClick(banner.link_url)}>
            <div className="h-full bg-cover bg-center bg-no-repeat relative" style={{
          backgroundImage: `url(${banner.image_url})`
        }}>
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-4 sm:px-8">
                  {banner.title && (
                    <div className="text-white">
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                        {banner.title}
                      </h2>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>)}
      </div>

      {/* Navigation Arrows */}
      <Button variant="ghost" size="sm" onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="sm" onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ChevronRight className="h-5 w-5" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => <button key={index} onClick={() => goToSlide(index)} className={cn("w-3 h-3 rounded-full transition-all duration-300", index === currentSlide ? "bg-primary scale-110" : "bg-white/40 hover:bg-white/60")} />)}
      </div>
    </div>;
};
export default HeroSlideshow;