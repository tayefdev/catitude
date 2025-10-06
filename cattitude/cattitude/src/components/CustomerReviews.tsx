import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import ReviewsCarousel from "./ReviewsCarousel";

interface Review {
  id: string;
  customer_name: string;
  review_text: string;
  rating: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

const CustomerReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="customer-reviews" className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Customer Reviews
            </h2>
            <p className="text-gray-400">Loading customer feedback...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section id="customer-reviews" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-500" />
            <h2 className="text-3xl font-bold text-luxury-purple">
              Customer Reviews
            </h2>
            <Star className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-500" />
          </div>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            See what our happy customers have to say about our products
          </p>
        </div>
        
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
};

export default CustomerReviews;
