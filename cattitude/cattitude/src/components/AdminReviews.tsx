import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Star, Edit, Trash2, MessageSquare } from "lucide-react";

interface Review {
  id: string;
  customer_name: string;
  review_text: string;
  rating: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

export const AdminReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const { toast } = useToast();

  // Review form state
  const [newReview, setNewReview] = useState({
    customer_name: '',
    review_text: '',
    rating: 5,
    is_featured: false,
    is_active: true
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast({
        title: "Error",
        description: "Failed to fetch reviews",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const addReview = async () => {
    if (!newReview.customer_name || !newReview.review_text || newReview.rating < 1 || newReview.rating > 5) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and select a valid rating",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('reviews')
        .insert([newReview]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Review added successfully"
      });

      setNewReview({
        customer_name: '',
        review_text: '',
        rating: 5,
        is_featured: false,
        is_active: true
      });

      fetchReviews();
    } catch (error) {
      console.error('Error adding review:', error);
      toast({
        title: "Error",
        description: "Failed to add review",
        variant: "destructive"
      });
    }
  };

  const updateReview = async () => {
    if (!editingReview) return;

    try {
      const { error } = await supabase
        .from('reviews')
        .update(editingReview)
        .eq('id', editingReview.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Review updated successfully"
      });

      setEditingReview(null);
      fetchReviews();
    } catch (error) {
      console.error('Error updating review:', error);
      toast({
        title: "Error",
        description: "Failed to update review",
        variant: "destructive"
      });
    }
  };

  const deleteReview = async (id: string) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Review deleted successfully"
      });

      fetchReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive"
      });
    }
  };

  const toggleReviewActive = async (id: string, active: boolean) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_active: active })
        .eq('id', id);

      if (error) throw error;

      setReviews(prev => prev.map(r => 
        r.id === id ? { ...r, is_active: active } : r
      ));

      toast({
        title: "Success",
        description: `Review ${active ? 'activated' : 'deactivated'}`
      });
    } catch (error) {
      console.error('Error updating review:', error);
      toast({
        title: "Error",
        description: "Failed to update review",
        variant: "destructive"
      });
    }
  };

  const toggleReviewFeatured = async (id: string, featured: boolean) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_featured: featured })
        .eq('id', id);

      if (error) throw error;

      setReviews(prev => prev.map(r => 
        r.id === id ? { ...r, is_featured: featured } : r
      ));

      toast({
        title: "Success",
        description: `Review ${featured ? 'featured' : 'unfeatured'}`
      });
    } catch (error) {
      console.error('Error updating review:', error);
      toast({
        title: "Error",
        description: "Failed to update review",
        variant: "destructive"
      });
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-purple"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Add Review Form */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Plus className="h-5 w-5 text-luxury-purple" />
            </div>
            Add New Review
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Add customer reviews to display on your website
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customer-name">Customer Name *</Label>
              <Input
                id="customer-name"
                value={newReview.customer_name}
                onChange={(e) => setNewReview(prev => ({ ...prev, customer_name: e.target.value }))}
                placeholder="Enter customer name"
              />
            </div>
            <div>
              <Label htmlFor="rating">Rating *</Label>
              <div className="flex items-center gap-2 mt-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setNewReview(prev => ({ ...prev, rating: index + 1 }))}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        index < newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 hover:text-yellow-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {newReview.rating} star{newReview.rating !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="review-text">Review Text *</Label>
            <Textarea
              id="review-text"
              value={newReview.review_text}
              onChange={(e) => setNewReview(prev => ({ ...prev, review_text: e.target.value }))}
              placeholder="Enter the customer's review..."
              rows={4}
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center space-x-2">
              <Switch
                checked={newReview.is_featured}
                onCheckedChange={(checked) => setNewReview(prev => ({ ...prev, is_featured: checked }))}
              />
              <Label>Featured</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                checked={newReview.is_active}
                onCheckedChange={(checked) => setNewReview(prev => ({ ...prev, is_active: checked }))}
              />
              <Label>Active</Label>
            </div>
          </div>

          <Button onClick={addReview}>
            <Plus className="w-4 h-4 mr-2" />
            Add Review
          </Button>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <MessageSquare className="h-5 w-5 text-luxury-purple" />
            </div>
            Customer Reviews ({reviews.length})
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Manage customer reviews displayed on your website
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{review.customer_name}</h3>
                        <div className="flex items-center gap-1">
                          {renderStars(review.rating)}
                        </div>
                        <div className="flex gap-2">
                          {review.is_featured && (
                            <Badge variant="default">Featured</Badge>
                          )}
                          <Badge variant={review.is_active ? "default" : "secondary"}>
                            {review.is_active ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-3 leading-relaxed">
                        "{review.review_text}"
                      </p>
                      
                      <p className="text-xs text-muted-foreground">
                        Added: {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={review.is_featured}
                            onCheckedChange={(checked) => toggleReviewFeatured(review.id, checked)}
                          />
                          <span className="text-xs">Featured</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={review.is_active}
                            onCheckedChange={(checked) => toggleReviewActive(review.id, checked)}
                          />
                          <span className="text-xs">Active</span>
                        </div>
                      </div>
                      
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingReview(review)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => deleteReview(review.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {reviews.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No reviews found. Add your first review above.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Review Dialog */}
      {editingReview && (
        <Dialog open={!!editingReview} onOpenChange={() => setEditingReview(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-customer-name">Customer Name</Label>
                <Input
                  id="edit-customer-name"
                  value={editingReview.customer_name}
                  onChange={(e) => setEditingReview(prev => prev ? ({ ...prev, customer_name: e.target.value }) : null)}
                />
              </div>
              
              <div>
                <Label htmlFor="edit-rating">Rating</Label>
                <div className="flex items-center gap-2 mt-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setEditingReview(prev => prev ? ({ ...prev, rating: index + 1 }) : null)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          index < editingReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 hover:text-yellow-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="edit-review-text">Review Text</Label>
                <Textarea
                  id="edit-review-text"
                  value={editingReview.review_text}
                  onChange={(e) => setEditingReview(prev => prev ? ({ ...prev, review_text: e.target.value }) : null)}
                  rows={4}
                />
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={editingReview.is_featured}
                    onCheckedChange={(checked) => setEditingReview(prev => prev ? ({ ...prev, is_featured: checked }) : null)}
                  />
                  <Label>Featured</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={editingReview.is_active}
                    onCheckedChange={(checked) => setEditingReview(prev => prev ? ({ ...prev, is_active: checked }) : null)}
                  />
                  <Label>Active</Label>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={updateReview}>
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditingReview(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
