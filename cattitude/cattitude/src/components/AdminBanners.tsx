import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Upload, Trash2, ExternalLink, ArrowUp, ArrowDown, Edit, Save, X } from "lucide-react";
import { uploadToCloudinary } from "@/config/cloudinary";

interface Banner {
  id: string;
  title: string;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  banner_type: 'top' | 'bottom';
  created_at: string;
}

export const AdminBanners = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [editUploading, setEditUploading] = useState(false);
  const { toast } = useToast();

  // Banner form state
  const [newBanner, setNewBanner] = useState({
    title: '',
    image_url: '',
    link_url: '',
    is_active: true,
    banner_type: 'top' as 'top' | 'bottom'
  });

  const bannerTypeOptions = [
    { value: 'top', label: 'Top Banner', description: 'Banner under navbar, above Featured Categories', icon: ArrowUp },
    { value: 'bottom', label: 'Bottom Banner', description: 'Banner under Trending Products, above Shop by Category', icon: ArrowDown }
  ];

  useEffect(() => {
    fetchBanners();
    testDatabaseConnection();
  }, []);

  const testDatabaseConnection = async () => {
    try {
      const { error } = await supabase
        .from('banners')
        .select('count')
        .limit(1);
      
      if (error) {
        console.error('Database connection test failed:', error);
      }
    } catch (err) {
      console.error('Database connection test error:', err);
    }
  };

  const fetchBanners = async () => {
    try {
      const { data, error } = await supabase
        .from('banners')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      setBanners(data || []);
    } catch (err) {
      console.error('Error fetching banners:', err);
      toast({
        title: "Error",
        description: "Failed to fetch banners",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Using shared Cloudinary upload function

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isEdit) {
      setEditUploading(true);
    } else {
      setUploading(true);
    }

    try {
      const imageUrl = await uploadToCloudinary(file);
      
      if (isEdit && editingBanner) {
        setEditingBanner(prev => prev ? { ...prev, image_url: imageUrl } : null);
      } else {
        setNewBanner(prev => ({ ...prev, image_url: imageUrl }));
      }

      toast({
        title: "Success",
        description: "Image uploaded successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive"
      });
    } finally {
      if (isEdit) {
        setEditUploading(false);
      } else {
        setUploading(false);
      }
    }
  };

  const addBanner = async () => {
    if (!newBanner.image_url) {
      toast({
        title: "Error",
        description: "Please upload an image",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('banners')
        .insert([newBanner]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Banner added successfully"
      });

      setNewBanner({
        title: '',
        image_url: '',
        link_url: '',
        is_active: true,
        banner_type: 'top'
      });

      fetchBanners();
    } catch (error) {
      console.error('Error adding banner:', error);
      console.error('Banner data being inserted:', newBanner);
      
      // More detailed error message
      let errorMessage = "Failed to add banner. Please check your permissions.";
      if (error instanceof Error) {
        errorMessage = error.message;
        console.error('Error details:', {
          message: error.message,
          name: error.name,
          stack: error.stack
        });
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const deleteBanner = async (id: string) => {
    try {
      const { error } = await supabase
        .from('banners')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Banner deleted successfully"
      });

      fetchBanners();
    } catch (error) {
      console.error('Error deleting banner:', error);
      toast({
        title: "Error",
        description: "Failed to delete banner",
        variant: "destructive"
      });
    }
  };

  const toggleBannerActive = async (id: string, active: boolean) => {
    try {
      const { error } = await supabase
        .from('banners')
        .update({ is_active: active })
        .eq('id', id);

      if (error) throw error;

      setBanners(prev => prev.map(b => 
        b.id === id ? { ...b, is_active: active } : b
      ));

      toast({
        title: "Success",
        description: `Banner ${active ? 'activated' : 'deactivated'}`
      });
    } catch (error) {
      console.error('Error updating banner:', error);
      toast({
        title: "Error",
        description: "Failed to update banner",
        variant: "destructive"
      });
    }
  };

  const startEditBanner = (banner: Banner) => {
    setEditingBanner({ ...banner });
  };

  const cancelEdit = () => {
    setEditingBanner(null);
  };

  const updateBanner = async () => {
    if (!editingBanner || !editingBanner.image_url) {
      toast({
        title: "Error",
        description: "Please upload an image",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('banners')
        .update({
          title: editingBanner.title,
          image_url: editingBanner.image_url,
          link_url: editingBanner.link_url,
          is_active: editingBanner.is_active,
          banner_type: editingBanner.banner_type
        })
        .eq('id', editingBanner.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Banner updated successfully"
      });

      setEditingBanner(null);
      fetchBanners();
    } catch (error) {
      console.error('Error updating banner:', error);
      toast({
        title: "Error",
        description: "Failed to update banner",
        variant: "destructive"
      });
    }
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
      {/* Add Banner Form */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50 pb-4">
          <CardTitle className="flex items-center gap-3 text-xl font-poppins font-semibold text-foreground">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Plus className="h-5 w-5 text-luxury-purple" />
            </div>
            Add New Banner
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Create promotional banners for your main page - choose between top or bottom placement
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="banner-title">Banner Title (optional)</Label>
              <Input
                id="banner-title"
                value={newBanner.title}
                onChange={(e) => setNewBanner(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter banner title (optional)"
              />
            </div>
            <div>
              <Label htmlFor="banner-type">Banner Type *</Label>
                  <Select 
                    value={newBanner.banner_type} 
                    onValueChange={(value: 'top' | 'bottom') => setNewBanner(prev => ({ ...prev, banner_type: value }))}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select banner type" />
                    </SelectTrigger>
                <SelectContent position="item-aligned" sideOffset={4} align="start">
                  {bannerTypeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex items-center gap-2">
                        <option.icon className="h-4 w-4" />
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-xs text-muted-foreground">{option.description}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="link-url">Link URL (optional)</Label>
            <Input
              id="link-url"
              value={newBanner.link_url}
              onChange={(e) => setNewBanner(prev => ({ ...prev, link_url: e.target.value }))}
              placeholder="https://example.com"
            />
          </div>

          <div>
            <Label htmlFor="banner-image">Upload Banner Image *</Label>
            <Input
              id="banner-image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploading}
            />
            {uploading && <p className="text-sm text-muted-foreground mt-2">Uploading...</p>}
            
            {newBanner.image_url && (
              <div className="mt-4">
                <img 
                  src={newBanner.image_url} 
                  alt="Banner preview" 
                  className="w-full max-w-md h-32 object-cover rounded border"
                />
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              checked={newBanner.is_active}
              onCheckedChange={(checked) => setNewBanner(prev => ({ ...prev, is_active: checked }))}
            />
            <Label>Active</Label>
          </div>

          <Button onClick={addBanner} disabled={uploading}>
            <Plus className="w-4 h-4 mr-2" />
            Add Banner
          </Button>
        </CardContent>
      </Card>

      {/* Edit Banner Form */}
      {editingBanner && (
        <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50 pb-4">
            <CardTitle className="flex items-center gap-3 text-xl font-poppins font-semibold text-foreground">
              <div className="p-2 bg-luxury-purple/10 rounded-lg">
                <Edit className="h-5 w-5 text-luxury-purple" />
              </div>
              Edit Banner
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Update the banner details and settings
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-banner-title">Banner Title (optional)</Label>
                <Input
                  id="edit-banner-title"
                  value={editingBanner.title}
                  onChange={(e) => setEditingBanner(prev => prev ? { ...prev, title: e.target.value } : null)}
                  placeholder="Enter banner title (optional)"
                />
              </div>
              <div>
                <Label htmlFor="edit-banner-type">Banner Type *</Label>
                <Select 
                  value={editingBanner.banner_type} 
                  onValueChange={(value: 'top' | 'bottom') => setEditingBanner(prev => prev ? { ...prev, banner_type: value } : null)}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select banner type" />
                  </SelectTrigger>
                  <SelectContent position="item-aligned" sideOffset={4} align="start">
                    {bannerTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="h-4 w-4" />
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-xs text-muted-foreground">{option.description}</div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="edit-link-url">Link URL (optional)</Label>
              <Input
                id="edit-link-url"
                value={editingBanner.link_url || ''}
                onChange={(e) => setEditingBanner(prev => prev ? { ...prev, link_url: e.target.value } : null)}
                placeholder="https://example.com"
              />
            </div>

            <div>
              <Label htmlFor="edit-banner-image">Update Banner Image</Label>
              <Input
                id="edit-banner-image"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, true)}
                disabled={editUploading}
              />
              {editUploading && <p className="text-sm text-muted-foreground mt-2">Uploading...</p>}
              
              {editingBanner.image_url && (
                <div className="mt-4">
                  <img 
                    src={editingBanner.image_url} 
                    alt="Banner preview" 
                    className="w-full max-w-md h-32 object-cover rounded border"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={editingBanner.is_active}
                onCheckedChange={(checked) => setEditingBanner(prev => prev ? { ...prev, is_active: checked } : null)}
              />
              <Label>Active</Label>
            </div>

            <div className="flex gap-3">
              <Button onClick={updateBanner} disabled={editUploading}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={cancelEdit}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Banners List */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50 pb-4">
          <CardTitle className="flex items-center gap-3 text-xl font-poppins font-semibold text-foreground">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Upload className="h-5 w-5 text-luxury-purple" />
            </div>
            Banners ({banners.length})
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Manage your promotional banners and their placement on the main page
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map((banner) => (
              <Card key={banner.id} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-4 space-y-3">
                  <img 
                    src={banner.image_url} 
                    alt={banner.title || "Banner"}
                    className="w-full h-32 object-cover rounded border"
                  />
                  
                  <div className="space-y-3">
                    {banner.title && (
                      <h3 className="font-poppins font-medium text-sm">{banner.title}</h3>
                    )}
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={banner.is_active ? "default" : "secondary"}>
                        {banner.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant={banner.banner_type === 'top' ? "default" : "secondary"} className="capitalize">
                        {banner.banner_type === 'top' ? (
                          <div className="flex items-center gap-1">
                            <ArrowUp className="w-3 h-3" />
                            Top
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <ArrowDown className="w-3 h-3" />
                            Bottom
                          </div>
                        )}
                      </Badge>
                    </div>

                    {banner.link_url && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <ExternalLink className="w-3 h-3" />
                        <span className="truncate">{banner.link_url}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={banner.is_active}
                          onCheckedChange={(checked) => toggleBannerActive(banner.id, checked)}
                        />
                        <span className="text-xs text-muted-foreground">Active</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => startEditBanner(banner)}
                          className="px-3 py-1 h-8"
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive" 
                          onClick={() => deleteBanner(banner.id)}
                          className="px-3 py-1 h-8"
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {banners.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No banners found. Add your first banner above.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};