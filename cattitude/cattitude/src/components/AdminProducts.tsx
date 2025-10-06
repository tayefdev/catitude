import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import StandardProductCard from "@/components/StandardProductCard";
import { Plus, Eye, Trash2, Edit, Save, X, AlertTriangle } from "lucide-react";
import { uploadToCloudinary } from "@/config/cloudinary";
import { sanitizeInput, sanitizeHtml } from "@/utils/validation";

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  in_stock: boolean;
  trending: boolean;
  featured: boolean;
  published: boolean;
  sold_units: number;
  category: string | null;
}

const categoryOptions = [
  { value: "dry-food", label: "Dry Food" },
  { value: "wet-food", label: "Wet Food" },
  { value: "treats", label: "Treats" },
  { value: "cat-accessories", label: "Cat Accessories" },
  { value: "cat-litter", label: "Cat Litter" },
];

export const AdminProducts = () => {
  const queryClient = useQueryClient();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editUploading, setEditUploading] = useState(false);
  const { toast } = useToast();

  // Product form state
  const [newProduct, setNewProduct] = useState({
    title: '',
    price: 0,
    description: '',
    images: [] as string[],
    in_stock: true,
    trending: false,
    featured: false,
    published: true,
    category: '',
    sold_units: 0
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform the data to ensure images is an array
      const transformedData = (data || []).map(product => ({
        ...product,
        images: Array.isArray(product.images) ? product.images : 
                typeof product.images === 'string' ? [product.images] : 
                product.images ? [String(product.images)] : []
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

  // Using shared Cloudinary upload function

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const files = e.target.files;
    if (!files) return;

    if (isEdit) {
      setEditUploading(true);
    } else {
      setUploading(true);
    }

    try {
      const uploadPromises = Array.from(files).map(file => uploadToCloudinary(file));
      const imageUrls = await Promise.all(uploadPromises);
      
      if (isEdit && editingProduct) {
        setEditingProduct(prev => prev ? ({
          ...prev,
          images: [...prev.images, ...imageUrls]
        }) : null);
      } else {
        setNewProduct(prev => ({
          ...prev,
          images: [...prev.images, ...imageUrls]
        }));
      }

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
      if (isEdit) {
        setEditUploading(false);
      } else {
        setUploading(false);
      }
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
      // SECURITY: Sanitize all text inputs before database insertion
      const sanitizedProduct = {
        ...newProduct,
        title: sanitizeInput(newProduct.title),
        description: sanitizeHtml(newProduct.description),
        category: sanitizeInput(newProduct.category),
        images: newProduct.images
      };

      const { error } = await supabase
        .from('products')
        .insert([sanitizedProduct]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product added successfully"
      });

      // Invalidate queries if the new product is featured or trending
      if (newProduct.featured) {
        queryClient.invalidateQueries({ queryKey: ['featured-products'] });
      }
      if (newProduct.trending) {
        queryClient.invalidateQueries({ queryKey: ['trending-products'] });
      }

      setNewProduct({
        title: '',
        price: 0,
        description: '',
        images: [],
        in_stock: true,
        trending: false,
        featured: false,
        published: true,
        category: '',
        sold_units: 0
      });

      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add product. Please check your permissions.",
        variant: "destructive"
      });
    }
  };

  const clearAllProducts = async () => {
    try {
      // First delete all product_tags relationships
      const { error: tagsError } = await supabase
        .from('product_tags')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all records

      if (tagsError) {
        console.error('Error deleting product_tags:', tagsError);
      }

      // Then delete all products
      const { error: productsError } = await supabase
        .from('products')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all records

      if (productsError) throw productsError;

      toast({
        title: "Success",
        description: "All products cleared successfully"
      });

      // Clear local state
      setProducts([]);
      
      // Invalidate all product-related queries
      queryClient.invalidateQueries({ queryKey: ['featured-products'] });
      queryClient.invalidateQueries({ queryKey: ['trending-products'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });

    } catch (error) {
      console.error('Error clearing all products:', error);
      toast({
        title: "Error",
        description: "Failed to clear all products",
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

      // Invalidate featured products query if featured status changed
      if (field === 'featured') {
        queryClient.invalidateQueries({ queryKey: ['featured-products'] });
      }
      // Invalidate trending products query if trending status changed
      if (field === 'trending') {
        queryClient.invalidateQueries({ queryKey: ['trending-products'] });
      }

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

  const startEditProduct = (product: Product) => {
    setEditingProduct({ ...product });
  };

  const cancelEdit = () => {
    setEditingProduct(null);
  };

  const updateProduct = async () => {
    if (!editingProduct || !editingProduct.title || editingProduct.price <= 0) {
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
        .update({
          title: editingProduct.title,
          price: editingProduct.price,
          description: editingProduct.description,
          images: editingProduct.images,
          in_stock: editingProduct.in_stock,
          trending: editingProduct.trending,
          featured: editingProduct.featured,
          published: editingProduct.published,
          category: editingProduct.category,
          sold_units: editingProduct.sold_units
        })
        .eq('id', editingProduct.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product updated successfully"
      });

      // Invalidate queries if featured or trending status changed
      if (editingProduct.featured) {
        queryClient.invalidateQueries({ queryKey: ['featured-products'] });
      }
      if (editingProduct.trending) {
        queryClient.invalidateQueries({ queryKey: ['trending-products'] });
      }

      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
      toast({
        title: "Error",
        description: "Failed to update product",
        variant: "destructive"
      });
    }
  };

  const removeImageFromEdit = (index: number) => {
    if (editingProduct) {
      setEditingProduct(prev => prev ? ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }) : null);
    }
  };

  const removeImageFromNew = (index: number) => {
    setNewProduct(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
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
      {/* Add Product Form */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Plus className="h-5 w-5 text-luxury-purple" />
            </div>
            Add New Product
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Create a new product for your catalog with multiple images and detailed information
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Product Title *</Label>
              <Input
                id="title"
                value={newProduct.title}
                onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter product title"
              />
            </div>
            <div>
              <Label htmlFor="price">Price (Tk) *</Label>
              <Input
                id="price"
                type="number"
                value={newProduct.price || ''}
                onChange={(e) => setNewProduct(prev => ({ ...prev, price: Number(e.target.value) || 0 }))}
                placeholder="Enter price"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
                  <Select 
                    value={newProduct.category} 
                    onValueChange={(value) => setNewProduct(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                <SelectContent position="item-aligned" sideOffset={4} align="start">
                  {categoryOptions.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="sold_units">Sold Units</Label>
              <Input
                id="sold_units"
                type="number"
                value={newProduct.sold_units || ''}
                onChange={(e) => setNewProduct(prev => ({ ...prev, sold_units: Number(e.target.value) || 0 }))}
                placeholder="Number of units sold"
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
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">
                  First image will be the display image. Drag to reorder.
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {newProduct.images.map((url, index) => (
                    <div key={index} className="relative">
                      <img src={url} alt={`Preview ${index + 1}`} className="w-full h-20 object-cover rounded" />
                      {index === 0 && (
                        <div className="absolute top-1 left-1 bg-primary text-primary-foreground text-xs px-1 rounded">
                          Main
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        className="absolute top-1 right-1 h-6 w-6 p-0"
                        onClick={() => removeImageFromNew(index)}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6">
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
            <div className="flex items-center space-x-2">
              <Switch
                checked={newProduct.published}
                onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, published: checked }))}
              />
              <Label>Published</Label>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={addProduct} disabled={uploading}>
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
            
            {newProduct.title && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Product Preview</DialogTitle>
                  </DialogHeader>
                  <div className="p-4">
                    <StandardProductCard 
                      product={{
                        id: 'preview',
                        name: newProduct.title,
                        price: newProduct.price,
                        image: newProduct.images[0] || '/placeholder.svg',
                        inStock: newProduct.in_stock,
                        sold: newProduct.sold_units
                      }}
                    />
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Product Form */}
      {editingProduct && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Edit Product: {editingProduct.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-title">Product Title *</Label>
                <Input
                  id="edit-title"
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct(prev => prev ? ({ ...prev, title: e.target.value }) : null)}
                  placeholder="Enter product title"
                />
              </div>
              <div>
                <Label htmlFor="edit-price">Price (Tk) *</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={editingProduct.price || ''}
                  onChange={(e) => setEditingProduct(prev => prev ? ({ ...prev, price: Number(e.target.value) || 0 }) : null)}
                  placeholder="Enter price"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-category">Category</Label>
                    <Select 
                      value={editingProduct.category || ''} 
                      onValueChange={(value) => setEditingProduct(prev => prev ? ({ ...prev, category: value }) : null)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                  <SelectContent position="item-aligned" sideOffset={4} align="start">
                    {categoryOptions.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-sold_units">Sold Units</Label>
                <Input
                  id="edit-sold_units"
                  type="number"
                  value={editingProduct.sold_units || ''}
                  onChange={(e) => setEditingProduct(prev => prev ? ({ ...prev, sold_units: Number(e.target.value) || 0 }) : null)}
                  placeholder="Number of units sold"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={editingProduct.description}
                onChange={(e) => setEditingProduct(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                placeholder="Enter product description"
              />
            </div>

            <div>
              <Label htmlFor="edit-images">Upload Additional Images</Label>
              <Input
                id="edit-images"
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleImageUpload(e, true)}
                disabled={editUploading}
              />
              {editUploading && <p className="text-sm text-muted-foreground mt-2">Uploading...</p>}
              
              {editingProduct.images.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground mb-2">
                    First image is the display image. Drag to reorder.
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {editingProduct.images.map((url, index) => (
                      <div key={index} className="relative">
                        <img src={url} alt={`Preview ${index + 1}`} className="w-full h-20 object-cover rounded" />
                        {index === 0 && (
                          <div className="absolute top-1 left-1 bg-primary text-primary-foreground text-xs px-1 rounded">
                            Main
                          </div>
                        )}
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute top-1 right-1 h-6 w-6 p-0"
                          onClick={() => removeImageFromEdit(index)}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingProduct.in_stock}
                  onCheckedChange={(checked) => setEditingProduct(prev => prev ? ({ ...prev, in_stock: checked }) : null)}
                />
                <Label>In Stock</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingProduct.trending}
                  onCheckedChange={(checked) => setEditingProduct(prev => prev ? ({ ...prev, trending: checked }) : null)}
                />
                <Label>Trending</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingProduct.featured}
                  onCheckedChange={(checked) => setEditingProduct(prev => prev ? ({ ...prev, featured: checked }) : null)}
                />
                <Label>Featured</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingProduct.published}
                  onCheckedChange={(checked) => setEditingProduct(prev => prev ? ({ ...prev, published: checked }) : null)}
                />
                <Label>Published</Label>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={updateProduct} disabled={editUploading}>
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

      {/* Products List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Products ({products.length})</CardTitle>
            {products.length > 0 && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Clear All Products
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      Clear All Products
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      This action will permanently delete ALL products from the database. 
                      This cannot be undone.
                    </p>
                    <p className="text-sm font-medium">
                      Are you sure you want to delete all {products.length} products?
                    </p>
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" onClick={() => {}}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={clearAllProducts}>
                        Yes, Delete All Products
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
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
                  <h3 className="font-poppins font-medium text-sm mb-2 line-clamp-2">{product.title}</h3>
                  <p className="text-lg font-poppins font-normal text-luxury-purple mb-2">Tk {product.price}</p>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.in_stock && <Badge variant="secondary">In Stock</Badge>}
                    {product.trending && <Badge variant="default">Trending</Badge>}
                    {product.featured && <Badge variant="outline">Featured</Badge>}
                    {product.published && <Badge variant="default" className="bg-green-500">Published</Badge>}
                    {!product.published && <Badge variant="destructive">Unpublished</Badge>}
                    {product.category && (
                      <Badge variant="outline">
                        {categoryOptions.find(c => c.value === product.category)?.label || product.category}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs mb-3">
                    <span>Sold: {product.sold_units}</span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={product.in_stock}
                          onCheckedChange={(checked) => updateProductToggle(product.id, 'in_stock', checked)}
                        />
                        <span className="text-xs">Stock</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={product.trending}
                          onCheckedChange={(checked) => updateProductToggle(product.id, 'trending', checked)}
                        />
                        <span className="text-xs">Trend</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={product.featured}
                          onCheckedChange={(checked) => updateProductToggle(product.id, 'featured', checked)}
                        />
                        <span className="text-xs">Feature</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={product.published}
                          onCheckedChange={(checked) => updateProductToggle(product.id, 'published', checked)}
                        />
                        <span className="text-xs">Published</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => startEditProduct(product)}
                        className="flex-1"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="w-3 h-3 mr-1" />
                            Preview
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Product Preview</DialogTitle>
                          </DialogHeader>
                          <div className="p-4">
                            <StandardProductCard 
                              product={{
                                id: product.id,
                                name: product.title,
                                price: product.price,
                                image: product.images[0] || '/placeholder.svg',
                                inStock: product.in_stock,
                                sold: product.sold_units
                              }}
                            />
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button 
                        size="sm" 
                        variant="destructive" 
                        onClick={() => deleteProduct(product.id)}
                        className="px-2"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};