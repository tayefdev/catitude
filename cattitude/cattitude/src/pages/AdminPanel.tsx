import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Plus, Upload, Eye, EyeOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  in_stock: boolean;
  trending: boolean;
  featured: boolean;
  sold_units: number;
  category: string | null;
}

interface Tag {
  id: string;
  name: string;
  slug: string;
  display_order: number;
}

const AdminPanel = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  // Product form state
  const [newProduct, setNewProduct] = useState({
    title: '',
    price: 0,
    description: '',
    images: [] as string[],
    in_stock: true,
    trending: false,
    featured: false
  });

  // Tag form state
  const [newTag, setNewTag] = useState({
    name: '',
    slug: '',
    display_order: 0
  });

  useEffect(() => {
    fetchProducts();
    fetchTags();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      // Transform the data to ensure images is an array and types match
      const transformedData = (data || []).map(product => ({
        ...product,
        images: Array.isArray(product.images) ? product.images : 
                typeof product.images === 'string' ? [product.images] : 
                product.images ? (typeof product.images === 'object' ? 
                  Array.isArray(product.images) ? product.images : [String(product.images)] 
                  : [String(product.images)]) : []
      })) as Product[];
      setProducts(transformedData);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: "Error",
        description: "Failed to fetch products",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const { data, error } = await supabase
        .from('tags')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setTags(data || []);
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  };

  const uploadToCloudinary = async (file: File): Promise<string> => {
    // SECURITY: Validate file before upload
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Invalid file type. Only JPEG, PNG, and WebP images are allowed.');
    }
    
    if (file.size > maxSize) {
      throw new Error('File too large. Maximum size is 5MB.');
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default');
    formData.append('cloud_name', import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'driuvo77j');

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'driuvo77j'}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) throw new Error('Upload failed');
      
      const data = await response.json();
      return data.secure_url;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw error;
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      const uploadPromises = Array.from(files).map(file => uploadToCloudinary(file));
      const imageUrls = await Promise.all(uploadPromises);
      
      setNewProduct(prev => ({
        ...prev,
        images: [...prev.images, ...imageUrls]
      }));

      toast({
        title: "Success",
        description: `${imageUrls.length} image(s) uploaded successfully`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload images",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  const addProduct = async () => {
    if (!newProduct.title || newProduct.price <= 0) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('products')
        .insert([{
          ...newProduct,
          images: newProduct.images
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product added successfully"
      });

      setNewProduct({
        title: '',
        price: 0,
        description: '',
        images: [],
        in_stock: true,
        trending: false,
        featured: false
      });

      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
      toast({
        title: "Error",
        description: "Failed to add product",
        variant: "destructive"
      });
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product deleted successfully"
      });

      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive"
      });
    }
  };

  const updateProductToggle = async (id: string, field: string, value: boolean) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ [field]: value })
        .eq('id', id);

      if (error) throw error;

      setProducts(prev => prev.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      ));

      toast({
        title: "Success",
        description: `Product ${field} updated`
      });
    } catch (error) {
      console.error('Error updating product:', error);
      toast({
        title: "Error",
        description: "Failed to update product",
        variant: "destructive"
      });
    }
  };

  const addTag = async () => {
    if (!newTag.name || !newTag.slug) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('tags')
        .insert([newTag]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Category added successfully"
      });

      setNewTag({ name: '', slug: '', display_order: 0 });
      fetchTags();
    } catch (error) {
      console.error('Error adding tag:', error);
      toast({
        title: "Error",
        description: "Failed to add category",
        variant: "destructive"
      });
    }
  };

  const deleteTag = async (id: string) => {
    try {
      const { error } = await supabase
        .from('tags')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Category deleted successfully"
      });

      fetchTags();
    } catch (error) {
      console.error('Error deleting tag:', error);
      toast({
        title: "Error",
        description: "Failed to delete category",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading Admin Panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground mt-2">Manage your store products and categories</p>
        </div>

        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            {/* Add Product Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Product</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Product Title</Label>
                    <Input
                      id="title"
                      value={newProduct.title}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter product title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price">Price (৳)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, price: Number(e.target.value) }))}
                      placeholder="Enter price"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter product description"
                  />
                </div>

                <div>
                  <Label htmlFor="images">Upload Images</Label>
                  <Input
                    id="images"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                  {uploading && <p className="text-sm text-muted-foreground mt-2">Uploading...</p>}
                  
                  {newProduct.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {newProduct.images.map((url, index) => (
                        <div key={index} className="relative">
                          <img src={url} alt={`Preview ${index + 1}`} className="w-full h-20 object-cover rounded" />
                          <Button
                            size="sm"
                            variant="destructive"
                            className="absolute top-1 right-1 h-6 w-6 p-0"
                            onClick={() => setNewProduct(prev => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== index)
                            }))}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newProduct.in_stock}
                      onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, in_stock: checked }))}
                    />
                    <Label>In Stock</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newProduct.trending}
                      onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, trending: checked }))}
                    />
                    <Label>Trending</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newProduct.featured}
                      onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, featured: checked }))}
                    />
                    <Label>Featured</Label>
                  </div>
                </div>

                <Button onClick={addProduct} disabled={uploading}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </CardContent>
            </Card>

            {/* Products List */}
            <Card>
              <CardHeader>
                <CardTitle>Products ({products.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <Card key={product.id} className="relative">
                      <CardContent className="p-4">
                        {product.images.length > 0 && (
                          <img 
                            src={product.images[0]} 
                            alt={product.title}
                            className="w-full h-32 object-cover rounded mb-2"
                          />
                        )}
                        <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
                        <p className="text-lg font-bold text-primary mb-2">৳{product.price}</p>
                        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {product.in_stock && <Badge variant="secondary">In Stock</Badge>}
                          {product.trending && <Badge variant="default">Trending</Badge>}
                          {product.featured && <Badge variant="outline">Featured</Badge>}
                        </div>

                        <div className="flex items-center justify-between text-xs mb-3">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Switch
                                checked={product.in_stock}
                                onCheckedChange={(checked) => updateProductToggle(product.id, 'in_stock', checked)}
                              />
                              <span>Stock</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Switch
                                checked={product.trending}
                                onCheckedChange={(checked) => updateProductToggle(product.id, 'trending', checked)}
                              />
                              <span>Trend</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Switch
                                checked={product.featured}
                                onCheckedChange={(checked) => updateProductToggle(product.id, 'featured', checked)}
                              />
                              <span>Feature</span>
                            </div>
                          </div>
                        </div>

                        <Button
                          size="sm"
                          variant="destructive"
                          className="w-full"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
                          Delete
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            {/* Add Category Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Category</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="categoryName">Category Name</Label>
                    <Input
                      id="categoryName"
                      value={newTag.name}
                      onChange={(e) => setNewTag(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter category name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="categorySlug">Slug</Label>
                    <Input
                      id="categorySlug"
                      value={newTag.slug}
                      onChange={(e) => setNewTag(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="category-slug"
                    />
                  </div>
                  <div>
                    <Label htmlFor="displayOrder">Display Order</Label>
                    <Input
                      id="displayOrder"
                      type="number"
                      value={newTag.display_order}
                      onChange={(e) => setNewTag(prev => ({ ...prev, display_order: Number(e.target.value) }))}
                      placeholder="0"
                    />
                  </div>
                </div>

                <Button onClick={addTag}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              </CardContent>
            </Card>

            {/* Categories List */}
            <Card>
              <CardHeader>
                <CardTitle>Categories ({tags.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tags.map((tag) => (
                    <Card key={tag.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{tag.name}</h3>
                            <p className="text-sm text-muted-foreground">/{tag.slug}</p>
                            <p className="text-xs text-muted-foreground">Order: {tag.display_order}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteTag(tag.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;