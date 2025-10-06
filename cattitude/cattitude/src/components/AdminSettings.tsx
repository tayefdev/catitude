import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Save, RotateCcw } from "lucide-react";

interface Setting {
  key: string;
  value: string;
}

export const AdminSettings = () => {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    featured_products_title: '',
    featured_products_subtitle: '',
    trending_products_title: '',
    shop_by_category_title: ''
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('key, value')
        .in('key', ['featured_products_title', 'featured_products_subtitle', 'trending_products_title', 'shop_by_category_title']);

      if (error) throw error;

      const settingsData = data || [];
      setSettings(settingsData);

      // Populate form with current values
      const formData = {
        featured_products_title: settingsData.find(s => s.key === 'featured_products_title')?.value || 'Featured Products',
        featured_products_subtitle: settingsData.find(s => s.key === 'featured_products_subtitle')?.value || 'Discover our premium selection of cat products',
        trending_products_title: settingsData.find(s => s.key === 'trending_products_title')?.value || 'Trending Products',
        shop_by_category_title: settingsData.find(s => s.key === 'shop_by_category_title')?.value || 'Shop by Category'
      };

      setSettingsForm(formData);
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast({
        title: "Error",
        description: "Failed to fetch settings",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const settingsToUpdate = [
        { key: 'featured_products_title', value: settingsForm.featured_products_title },
        { key: 'featured_products_subtitle', value: settingsForm.featured_products_subtitle },
        { key: 'trending_products_title', value: settingsForm.trending_products_title },
        { key: 'shop_by_category_title', value: settingsForm.shop_by_category_title }
      ];

      for (const setting of settingsToUpdate) {
        const { error } = await supabase
          .from('settings')
          .upsert([setting], { onConflict: 'key' });

        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "Settings saved successfully"
      });

      fetchSettings(); // Refresh the data
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save settings. Please check your permissions.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const resetToDefaults = () => {
    setSettingsForm({
      featured_products_title: 'Featured Products',
      featured_products_subtitle: 'Discover our premium selection of cat products',
      trending_products_title: 'Trending Products',
      shop_by_category_title: 'Shop by Category'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-purple"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Section Title Settings</CardTitle>
          <p className="text-sm text-muted-foreground">
            Customize the titles that appear in different sections of your website.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="featured-title">Featured Products Section Title</Label>
              <Input
                id="featured-title"
                value={settingsForm.featured_products_title}
                onChange={(e) => setSettingsForm(prev => ({ 
                  ...prev, 
                  featured_products_title: e.target.value 
                }))}
                placeholder="Featured Products"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This title will appear above the featured products section on your homepage.
              </p>
            </div>

            <div>
              <Label htmlFor="featured-subtitle">Featured Products Section Subtitle</Label>
              <Input
                id="featured-subtitle"
                value={settingsForm.featured_products_subtitle}
                onChange={(e) => setSettingsForm(prev => ({ 
                  ...prev, 
                  featured_products_subtitle: e.target.value 
                }))}
                placeholder="Discover our premium selection of cat products"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This subtitle will appear below the main title in the featured products section.
              </p>
            </div>

            <div>
              <Label htmlFor="trending-title">Trending Products Section Title</Label>
              <Input
                id="trending-title"
                value={settingsForm.trending_products_title}
                onChange={(e) => setSettingsForm(prev => ({ 
                  ...prev, 
                  trending_products_title: e.target.value 
                }))}
                placeholder="Trending Products"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This title will appear above the trending products section.
              </p>
            </div>

            <div>
              <Label htmlFor="category-title">Shop by Category Section Title</Label>
              <Input
                id="category-title"
                value={settingsForm.shop_by_category_title}
                onChange={(e) => setSettingsForm(prev => ({ 
                  ...prev, 
                  shop_by_category_title: e.target.value 
                }))}
                placeholder="Shop by Category"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This title will appear above the category selection section.
              </p>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={saveSettings} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
            
            <Button variant="outline" onClick={resetToDefaults}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Preview Section */}
      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <p className="text-sm text-muted-foreground">
            See how your titles will appear on the website.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4 bg-muted/50">
            <h2 className="text-2xl font-poppins font-bold text-luxury-purple mb-2">
              {settingsForm.featured_products_title}
            </h2>
            <p className="text-muted-foreground text-sm mb-4">{settingsForm.featured_products_subtitle}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-card h-20 rounded border flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Product {i}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-muted/50">
            <h2 className="text-2xl font-poppins font-bold text-luxury-purple mb-2">
              {settingsForm.trending_products_title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-card h-20 rounded border flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Product {i}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-muted/50">
            <h2 className="text-2xl font-poppins font-bold text-luxury-purple mb-2">
              {settingsForm.shop_by_category_title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {['Dry Food', 'Wet Food', 'Treats'].map((category) => (
                <div key={category} className="bg-card h-16 rounded border flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">{category}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};