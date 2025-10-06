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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Percent, DollarSign, Tag, Package, Trash2, Edit } from "lucide-react";

interface Product {
  id: string;
  title: string;
  price: number;
  original_price?: number;
  category: string;
  in_stock: boolean;
}

interface Sale {
  id: string;
  type: 'product' | 'category';
  target_id: string;
  discount_type: 'percentage' | 'amount';
  discount_value: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

const categoryOptions = [
  { value: "dry-food", label: "Dry Food" },
  { value: "wet-food", label: "Wet Food" },
  { value: "treats", label: "Treats" },
  { value: "cat-accessories", label: "Cat Accessories" },
  { value: "cat-litter", label: "Cat Litter" },
  { value: "cat-care", label: "Cat Care" },
  { value: "cat-toys", label: "Cat Toys" },
];

export const AdminSales = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSale, setEditingSale] = useState<Sale | null>(null);
  const { toast } = useToast();

  // Sale form state
  const [newSale, setNewSale] = useState({
    type: 'product' as 'product' | 'category',
    target_id: '',
    discount_type: 'percentage' as 'percentage' | 'amount',
    discount_value: 0,
    start_date: '',
    end_date: '',
    is_active: true
  });

  useEffect(() => {
    fetchProducts();
    fetchSales();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, title, price, original_price, category, in_stock')
        .order('title');

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: "Error",
        description: "Failed to fetch products",
        variant: "destructive"
      });
    }
  };

  const fetchSales = async () => {
    try {
      const { data, error } = await supabase
        .from('sales')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSales(data || []);
    } catch (error) {
      console.error('Error fetching sales:', error);
      toast({
        title: "Error",
        description: "Failed to fetch sales",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const addSale = async () => {
    if (!newSale.target_id || newSale.discount_value <= 0) {
      toast({
        title: "Error",
        description: "Please select a target and enter a discount value",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('sales')
        .insert([newSale]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Sale created successfully"
      });

      setNewSale({
        type: 'product',
        target_id: '',
        discount_type: 'percentage',
        discount_value: 0,
        start_date: '',
        end_date: '',
        is_active: true
      });

      fetchSales();
    } catch (error) {
      console.error('Error adding sale:', error);
      toast({
        title: "Error",
        description: "Failed to create sale",
        variant: "destructive"
      });
    }
  };

  const updateSale = async () => {
    if (!editingSale) return;

    try {
      const { error } = await supabase
        .from('sales')
        .update(editingSale)
        .eq('id', editingSale.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Sale updated successfully"
      });

      setEditingSale(null);
      fetchSales();
    } catch (error) {
      console.error('Error updating sale:', error);
      toast({
        title: "Error",
        description: "Failed to update sale",
        variant: "destructive"
      });
    }
  };

  const deleteSale = async (id: string) => {
    try {
      const { error } = await supabase
        .from('sales')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Sale deleted successfully"
      });

      fetchSales();
    } catch (error) {
      console.error('Error deleting sale:', error);
      toast({
        title: "Error",
        description: "Failed to delete sale",
        variant: "destructive"
      });
    }
  };

  const toggleSaleActive = async (id: string, active: boolean) => {
    try {
      const { error } = await supabase
        .from('sales')
        .update({ is_active: active })
        .eq('id', id);

      if (error) throw error;

      setSales(prev => prev.map(s => 
        s.id === id ? { ...s, is_active: active } : s
      ));

      toast({
        title: "Success",
        description: `Sale ${active ? 'activated' : 'deactivated'}`
      });
    } catch (error) {
      console.error('Error updating sale:', error);
      toast({
        title: "Error",
        description: "Failed to update sale",
        variant: "destructive"
      });
    }
  };

  const getTargetName = (sale: Sale) => {
    if (sale.type === 'product') {
      const product = products.find(p => p.id === sale.target_id);
      return product?.title || 'Unknown Product';
    } else {
      const category = categoryOptions.find(c => c.value === sale.target_id);
      return category?.label || 'Unknown Category';
    }
  };

  const calculateSalePrice = (product: Product, sale: Sale) => {
    if (sale.discount_type === 'percentage') {
      return product.price * (1 - sale.discount_value / 100);
    } else {
      return Math.max(0, product.price - sale.discount_value);
    }
  };

  // Calculate preview price for the current form
  const getPreviewPrice = () => {
    if (!newSale.target_id || !newSale.discount_value) return null;
    
    if (newSale.type === 'product') {
      const product = products.find(p => p.id === newSale.target_id);
      if (!product) return null;
      
      const salePrice = newSale.discount_type === 'percentage' 
        ? product.price * (1 - newSale.discount_value / 100)
        : Math.max(0, product.price - newSale.discount_value);
      
      return {
        originalPrice: product.price,
        salePrice: Math.round(salePrice * 100) / 100,
        savings: product.price - salePrice
      };
    }
    return null;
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
      {/* Add Sale Form */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Tag className="h-5 w-5 text-luxury-purple" />
            </div>
            Create New Sale
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Create discounts for individual products or entire categories
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sale-type">Sale Type *</Label>
              <Select 
                value={newSale.type} 
                onValueChange={(value: 'product' | 'category') => setNewSale(prev => ({ ...prev, type: value, target_id: '' }))}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select sale type" />
                </SelectTrigger>
                <SelectContent className="min-w-[280px]" position="item-aligned" sideOffset={4} align="start">
                  <SelectItem value="product">
                    <div className="flex items-center gap-3">
                      <Package className="h-4 w-4 text-blue-500" />
                      <div>
                        <div className="font-medium">Individual Product</div>
                        <div className="text-xs text-muted-foreground">Apply to specific product</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="category">
                    <div className="flex items-center gap-3">
                      <Tag className="h-4 w-4 text-green-500" />
                      <div>
                        <div className="font-medium">Entire Category</div>
                        <div className="text-xs text-muted-foreground">Apply to all products in category</div>
                      </div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target">
                {newSale.type === 'product' ? 'Select Product *' : 'Select Category *'}
              </Label>
              <Select 
                value={newSale.target_id} 
                onValueChange={(value) => setNewSale(prev => ({ ...prev, target_id: value }))}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder={`Select ${newSale.type === 'product' ? 'product' : 'category'}`} />
                </SelectTrigger>
                <SelectContent className="max-h-60" position="item-aligned" sideOffset={4} align="start">
                  {newSale.type === 'product' ? (
                    products.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        <div className="flex items-center justify-between w-full">
                          <div className="font-medium">{product.title}</div>
                          <div className="text-xs text-muted-foreground ml-2">Tk {product.price}</div>
                        </div>
                      </SelectItem>
                    ))
                  ) : (
                    categoryOptions.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        <div className="font-medium">{category.label}</div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="discount-type">Discount Type *</Label>
              <Select 
                value={newSale.discount_type} 
                onValueChange={(value: 'percentage' | 'amount') => setNewSale(prev => ({ ...prev, discount_type: value }))}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select discount type" />
                </SelectTrigger>
                <SelectContent className="min-w-[200px]" position="item-aligned" sideOffset={4} align="start">
                  <SelectItem value="percentage">
                    <div className="flex items-center gap-3">
                      <Percent className="h-4 w-4 text-purple-500" />
                      <div>
                        <div className="font-medium">Percentage</div>
                        <div className="text-xs text-muted-foreground">e.g., 20% off</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="amount">
                    <div className="flex items-center gap-3">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <div>
                        <div className="font-medium">Fixed Amount</div>
                        <div className="text-xs text-muted-foreground">e.g., Tk 50 off</div>
                      </div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="discount-value">
                Discount Value * ({newSale.discount_type === 'percentage' ? '%' : 'Tk'})
              </Label>
              <Input
                id="discount-value"
                type="number"
                value={newSale.discount_value || ''}
                onChange={(e) => setNewSale(prev => ({ ...prev, discount_value: Number(e.target.value) || 0 }))}
                placeholder={newSale.discount_type === 'percentage' ? '20' : '50'}
                min="0"
                max={newSale.discount_type === 'percentage' ? '100' : undefined}
              />
            </div>
          </div>

          {/* Price Preview */}
          {getPreviewPrice() && (
            <div className="bg-muted/50 p-4 rounded-lg border">
              <h4 className="font-semibold text-sm mb-2">Price Preview</h4>
              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <span className="text-muted-foreground">Current Price:</span>
                  <span className="ml-2 font-medium">Tk {getPreviewPrice()?.originalPrice}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Sale Price:</span>
                  <span className="ml-2 font-medium text-red-600">Tk {getPreviewPrice()?.salePrice}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">You Save:</span>
                  <span className="ml-2 font-medium text-green-600">Tk {getPreviewPrice()?.savings.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="datetime-local"
                value={newSale.start_date}
                onChange={(e) => setNewSale(prev => ({ ...prev, start_date: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="datetime-local"
                value={newSale.end_date}
                onChange={(e) => setNewSale(prev => ({ ...prev, end_date: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              checked={newSale.is_active}
              onCheckedChange={(checked) => setNewSale(prev => ({ ...prev, is_active: checked }))}
            />
            <Label>Active</Label>
          </div>

          <Button onClick={addSale}>
            <Plus className="w-4 h-4 mr-2" />
            Create Sale
          </Button>
        </CardContent>
      </Card>

      {/* Sales List */}
      <Card className="bg-gradient-to-r from-card/50 to-background/50 border-border/50 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-luxury-purple/5 to-transparent border-b border-border/50">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-luxury-purple/10 rounded-lg">
              <Tag className="h-5 w-5 text-luxury-purple" />
            </div>
            Active Sales ({sales.length})
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Manage your current sales and discounts
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sales.map((sale) => (
              <Card key={sale.id} className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{getTargetName(sale)}</h3>
                      <Badge variant={sale.is_active ? "default" : "secondary"}>
                        {sale.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {sale.type}
                      </Badge>
                    </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Type:</span>
                          <p className="font-medium capitalize">{sale.type}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Discount:</span>
                          <p className="font-medium">
                            {sale.discount_type === 'percentage' 
                              ? `${sale.discount_value}% off` 
                              : `Tk ${sale.discount_value} off`
                            }
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <p className="font-medium">
                            {sale.start_date && sale.end_date 
                              ? `${new Date(sale.start_date).toLocaleDateString()} - ${new Date(sale.end_date).toLocaleDateString()}`
                              : 'No end date'
                            }
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Switch
                        checked={sale.is_active}
                        onCheckedChange={(checked) => toggleSaleActive(sale.id, checked)}
                      />
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingSale(sale)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => deleteSale(sale.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {sales.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Tag className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No sales found. Create your first sale above.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Sale Dialog */}
      {editingSale && (
        <Dialog open={!!editingSale} onOpenChange={() => setEditingSale(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Sale</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-discount-type">Discount Type</Label>
                  <Select 
                    value={editingSale.discount_type} 
                    onValueChange={(value: 'percentage' | 'amount') => setEditingSale(prev => prev ? ({ ...prev, discount_type: value }) : null)}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent position="item-aligned" sideOffset={4} align="start">
                      <SelectItem value="percentage">Percentage</SelectItem>
                      <SelectItem value="amount">Fixed Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-discount-value">
                    Discount Value ({editingSale.discount_type === 'percentage' ? '%' : 'Tk'})
                  </Label>
                  <Input
                    id="edit-discount-value"
                    type="number"
                    value={editingSale.discount_value || ''}
                    onChange={(e) => setEditingSale(prev => prev ? ({ ...prev, discount_value: Number(e.target.value) || 0 }) : null)}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingSale.is_active}
                  onCheckedChange={(checked) => setEditingSale(prev => prev ? ({ ...prev, is_active: checked }) : null)}
                />
                <Label>Active</Label>
              </div>

              <div className="flex gap-2">
                <Button onClick={updateSale}>
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditingSale(null)}>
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
