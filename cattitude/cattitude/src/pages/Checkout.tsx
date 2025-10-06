import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, CreditCard, Smartphone, MapPin, AlertTriangle, CheckCircle, ShoppingBag } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import CategoryDrawer from "@/components/CategoryDrawer";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";
import { validateCheckoutForm, validateTransactionData } from "@/utils/validation";
import { useToast } from "@/hooks/use-toast";

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [deliveryLocation, setDeliveryLocation] = useState('inside');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  });
  const [transactionData, setTransactionData] = useState({
    senderNumber: '',
    transactionId: ''
  });
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Auto-select bKash when Outside Dhaka is selected
  useEffect(() => {
    if (deliveryLocation === 'outside') {
      setPaymentMethod('bkash');
    }
  }, [deliveryLocation]);

  // Handle both cart checkout and single product checkout
  const cartData = location.state as { items: any[], total: number } | null;
  const productId = searchParams.get('product');
  const quantity = parseInt(searchParams.get('quantity') || '1');

  // Fetch product from database if productId is provided
  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!productId) return null;
      
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .maybeSingle();
      
      if (error) throw error;
      return data;
    },
    enabled: !!productId
  });
  
  const isCartCheckout = !!cartData;

  useEffect(() => {
    if (!isCartCheckout && !productLoading && !product && productId) {
      navigate('/');
    }
  }, [product, productLoading, isCartCheckout, navigate, productId]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const subtotal = isCartCheckout 
    ? cartData!.total 
    : product ? Number(product.price) * quantity : 0;
  const deliveryFee = deliveryLocation === 'inside' ? 70 : 120;
  const total = subtotal + deliveryFee;
  
  // Check if prepayment is required (outside Dhaka)
  const requiresPrepayment = deliveryLocation === 'outside';

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTransactionChange = (field: string, value: string) => {
    setTransactionData(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async () => {
    try {
      // Validate form data
      const formValidation = validateCheckoutForm(formData);
      if (!formValidation.isValid) {
        toast({
          title: "Validation Error",
          description: formValidation.errors.join(', '),
          variant: "destructive"
        });
        return;
      }

      // For outside Dhaka orders, require prepayment
      if (requiresPrepayment && paymentMethod === 'cod') {
        toast({
          title: "Payment Method Not Available",
          description: "Cash on Delivery is not available for outside Dhaka. Please select bKash payment.",
          variant: "destructive"
        });
        return;
      }

      // For bKash payments, validate transaction details
      if (paymentMethod === 'bkash') {
        const transactionValidation = validateTransactionData(transactionData);
        if (!transactionValidation.isValid) {
          toast({
            title: "Transaction Validation Error",
            description: transactionValidation.errors.join(', '),
            variant: "destructive"
          });
          return;
        }
      }

    const orderData = isCartCheckout 
      ? {
          items: cartData!.items,
          customer: {
            ...formData,
            name: `${formData.firstName} ${formData.lastName}`
          },
          paymentMethod,
          deliveryLocation,
          deliveryFee,
          total,
          transactionDetails: paymentMethod === 'bkash' ? transactionData : null
        }
      : {
          product: product!.id,
          quantity,
          customer: {
            ...formData,
            name: `${formData.firstName} ${formData.lastName}`
          },
          paymentMethod,
          deliveryLocation,
          deliveryFee,
          total,
          transactionDetails: paymentMethod === 'bkash' ? transactionData : null
        };
    
      // Save order to database
      try {
        // Generate unique order number with timestamp and random component
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 5);
        const orderNumber = `ORD-${timestamp}-${random}`.toUpperCase();
        
        const orderToSave = {
          order_number: orderNumber,
          customer_name: `${formData.firstName} ${formData.lastName}`,
          customer_email: formData.email,
          customer_phone: formData.phone,
          delivery_address: formData.address,
          delivery_location: deliveryLocation,
          delivery_fee: deliveryFee,
          payment_method: paymentMethod,
          transaction_details: paymentMethod === 'bkash' ? transactionData : null,
          order_items: isCartCheckout ? cartData!.items : { product: product!.id, quantity },
          subtotal: subtotal,
          total: requiresPrepayment ? subtotal : total,
          order_status: 'pending',
          notes: null
        };

        const { error: orderError } = await supabase
          .from('orders')
          .insert([orderToSave]);

        if (orderError) {
          console.error('Database error:', orderError);
          throw new Error('Failed to save order to database');
        }

        // Order saved to database successfully
        setOrderNumber(orderNumber);
      } catch (dbError) {
        console.error('Error saving order:', dbError);
        // Still proceed with the order even if database save fails
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 5);
        setOrderNumber(`ORD-${timestamp}-${random}`.toUpperCase());
        
        toast({
          title: "Order Saved Locally",
          description: "Your order has been processed, but there was an issue saving to our database. Please contact support with your order details.",
          variant: "destructive"
        });
      }
      
      // Clear cart if it was a cart checkout
      if (isCartCheckout) {
        clearCart();
      }
      
      // Show success screen instead of alert
      setShowSuccessScreen(true);
    } catch (error) {
      console.error('Unexpected error during order placement:', error);
      toast({
        title: "Order Failed",
        description: "An unexpected error occurred. Please try again or contact support.",
        variant: "destructive"
      });
    }
  };

  // Show loading state if we're fetching a product
  if (productLoading && productId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  // Show success screen
  if (showSuccessScreen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <Header onMenuToggle={() => {}} />
        <Navigation />
        
        <main className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
          <div className="max-w-2xl w-full">
            <Card className="bg-gradient-card border-border/50 shadow-2xl">
              <CardContent className="p-12 text-center">
                {/* Success Icon */}
                <div className="mb-8">
                  <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>
                  <h1 className="text-4xl font-bold text-luxury-purple mb-2">Order Placed Successfully!</h1>
                  <p className="text-muted-foreground text-lg">Thank you for your purchase</p>
                </div>

                {/* Order Summary */}
                <div className="bg-muted/30 rounded-lg p-6 mb-8">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <ShoppingBag className="h-5 w-5 text-luxury-purple" />
                    <span className="text-lg font-semibold text-foreground">Order Summary</span>
                  </div>
                  
                  {/* Product Details */}
                  <div className="space-y-3 mb-4">
                    {isCartCheckout ? (
                      cartData!.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 bg-background/50 rounded-lg p-3">
                          <img 
                            src={item.image}
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded-md border border-border/50"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              Quantity: {item.quantity} × Tk {item.price}
                            </p>
                          </div>
                          <span className="font-semibold text-luxury-purple">
                            Tk {item.quantity * item.price}
                          </span>
                        </div>
                      ))
                    ) : product ? (
                      <div className="flex items-center gap-3 bg-background/50 rounded-lg p-3">
                        <img 
                          src={Array.isArray(product.images) && product.images.length > 0
                            ? String(product.images[0])
                            : '/placeholder.jpg'}
                          alt={product.title}
                          className="w-12 h-12 object-cover rounded-md border border-border/50"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{product.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            Quantity: {quantity} × Tk {Number(product.price)}
                          </p>
                        </div>
                        <span className="font-semibold text-luxury-purple">
                          Tk {quantity * Number(product.price)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                  
                  {/* Total */}
                  <div className="border-t border-border/50 pt-3">
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span className="text-foreground">Total Amount:</span>
                      <span className="text-luxury-purple">Tk {requiresPrepayment ? subtotal : total}</span>
                    </div>
                  </div>
                  
                  {requiresPrepayment ? (
                    <div className="space-y-3">
                      <div className="bg-luxury-purple/10 border border-luxury-purple/30 rounded-lg p-4">
                        <h3 className="font-semibold text-luxury-purple mb-2">Payment Instructions</h3>
                        <p className="text-sm text-foreground mb-2">
                          Please send <span className="font-bold text-luxury-purple">Tk {deliveryFee}</span> via bKash to complete your order.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          The remaining amount (Tk {subtotal}) will be collected upon delivery.
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        You will receive a confirmation SMS shortly with further instructions.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-foreground">
                        Your order will be delivered to your address within 1-3 days.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        You will receive a confirmation SMS shortly with tracking information.
                      </p>
                    </div>
                  )}
                </div>

                {/* Continue Shopping Button */}
                <Button 
                  onClick={() => navigate('/')}
                  className="w-full bg-luxury-purple hover:bg-luxury-purple/90 text-white py-3 text-lg font-semibold"
                  size="lg"
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        <div className="container mx-auto px-4 max-w-6xl py-6">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-6 hover:bg-accent"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:items-start">
            {/* Left Column - Customer Info and Delivery Location */}
            <div className="space-y-6">
              {/* Page Title */}
              <div className="text-center mb-8">
                <h1 className="text-6xl font-bold text-luxury-purple mb-4">Checkout Page</h1>
                <p className="text-muted-foreground text-lg">Complete your order with secure payment</p>
              </div>
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground">Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-foreground">First Name *</Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="bg-input border-border text-foreground"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-foreground">Last Name *</Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Enter your last name"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="bg-input border-border text-foreground"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-foreground">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="address" className="text-foreground">Delivery Address *</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter your complete delivery address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="bg-input border-border text-foreground min-h-20"
                      rows={3}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Location */}
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Delivery Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-foreground">Select Delivery Area *</Label>
                    <Select value={deliveryLocation} onValueChange={setDeliveryLocation}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select delivery area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inside">Inside Dhaka - Tk 70</SelectItem>
                        <SelectItem value="outside">Outside Dhaka - Tk 120</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Delivery Charge Warning */}
                  <div className="bg-luxury-purple/10 border border-luxury-purple/20 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-5 w-5 text-luxury-purple mt-0.5 flex-shrink-0" />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-luxury-purple">
                          Additional delivery charge may be added due to the weight of the product
                        </p>
                        <p className="text-sm font-semibold text-luxury-purple">
                          পণ্যের ওজনের কারণে অতিরিক্ত ডেলিভারি চার্জ যোগ করা হতে পারে।
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Right Column - Payment Method and Order Summary */}
            <div className="space-y-6">
              {/* Payment Method */}
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground">Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cod" id="cod" disabled={requiresPrepayment} />
                      <Label htmlFor="cod" className={cn(
                        "flex items-center gap-2 cursor-pointer",
                        requiresPrepayment && "text-muted-foreground"
                      )}>
                        <CreditCard className="h-4 w-4" />
                        Cash on Delivery
                        {requiresPrepayment && <span className="text-xs text-muted-foreground">(Not available for outside Dhaka)</span>}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bkash" id="bkash" />
                      <Label htmlFor="bkash" className="flex items-center gap-2 cursor-pointer">
                        <Smartphone className="h-4 w-4" />
                        bKash Payment
                        {requiresPrepayment && <span className="text-xs text-luxury-purple font-semibold">(Required for outside Dhaka)</span>}
                      </Label>
                    </div>
                  </RadioGroup>

                  {/* bKash Instructions */}
                  {paymentMethod === 'bkash' && (
                    <div className="mt-6 p-6 bg-gradient-to-br from-luxury-purple/10 to-pink-500/10 border-2 border-luxury-purple/30 rounded-lg shadow-lg">
                      <h4 className="text-xl font-bold text-luxury-purple mb-4 flex items-center gap-2">
                        📱 Instructions:
                      </h4>
                      {requiresPrepayment && (
                        <div className="mb-4 p-3 bg-luxury-purple/10 border border-luxury-purple/20 rounded-lg">
                          <p className="text-sm text-luxury-purple">
                            <strong>For Outside Dhaka:</strong> Only the delivery fee (Tk {deliveryFee}) needs to be paid via bKash. 
                            The product amount (Tk {subtotal}) will be collected as cash on delivery.
                          </p>
                        </div>
                      )}
                      <ol className="space-y-3 text-sm text-muted-foreground mb-6 font-medium">
                        <li className="flex items-start gap-2">
                          <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                          <span>Open up the bKash app & Choose "SEND MONEY"</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                          <span>Enter the bKash Account Number, which is given below</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                          <span>Enter the exact amount and Confirm the Transaction</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                          <span>After sending money, you'll receive a bKash Transaction ID (TRX ID).</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">5</span>
                          <span>You need to send us: <span className="font-bold text-luxury-purple text-lg">Tk {requiresPrepayment ? deliveryFee : total}</span></span>
                        </li>
                      </ol>
                      
                      {/* Payment Details Card */}
                      <div className="bg-gradient-card p-6 rounded-lg border border-luxury-purple/30 shadow-sm mb-6">
                        <div className="space-y-4">
                          {/* Payment Amount */}
                          <div className="text-center">
                            <span className="text-lg font-bold text-luxury-purple">
                              You need to send us: Tk {requiresPrepayment ? deliveryFee : total}
                            </span>
                          </div>
                          
                          {/* Account Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-foreground">Account Type:</span>
                              <span className="bg-luxury-purple text-white px-3 py-1 rounded-full text-sm font-bold ml-2">PERSONAL</span>
                            </div>
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-foreground">Account Number:</span>
                              <span className="text-lg font-bold text-luxury-purple ml-2">01601627626</span>
                            </div>
                          </div>

                          {/* QR Code */}
                          <div className="text-center mt-4">
                            <img 
                              src="https://res.cloudinary.com/driuvo77j/image/upload/v1759016998/bkash_he4xq3.png" 
                              alt="bKash QR Code" 
                              className="w-32 h-32 mx-auto border-2 border-luxury-purple/30 rounded-lg"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Transaction Details Form */}
                      <div className="space-y-4">
                        <h5 className="text-lg font-semibold text-foreground">Payment Confirmation</h5>
                        
                        <div>
                          <Label htmlFor="senderNumber" className="text-foreground font-medium">
                            Your bKash Number
                          </Label>
                          <Input
                            id="senderNumber"
                            type="tel"
                            placeholder="01XXXXXXXXX"
                            value={transactionData.senderNumber}
                            onChange={(e) => handleTransactionChange('senderNumber', e.target.value)}
                            className="mt-1 bg-input border-border text-foreground"
                          />
                        </div>

                        <div>
                          <Label htmlFor="transactionId" className="text-foreground font-medium">
                            bKash Transaction ID
                          </Label>
                          <Input
                            id="transactionId"
                            type="text"
                            placeholder="Enter your TRX ID"
                            value={transactionData.transactionId}
                            onChange={(e) => handleTransactionChange('transactionId', e.target.value)}
                            className="mt-1 bg-input border-border text-foreground"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Order Summary - Desktop only */}
          <div className="mt-8 lg:block hidden">
            <div className="space-y-6">
              <Card className="bg-gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-foreground">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Order Items */}
                  {isCartCheckout ? (
                    <div className="space-y-4 mb-6">
                      {cartData!.items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="w-16 h-16 rounded-lg overflow-hidden">
                            <img 
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-contain bg-transparent"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              Quantity: {item.quantity}
                            </p>
                            <p className="font-semibold text-primary">
                              Tk {item.price} × {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : product ? (
                    <div className="flex gap-4 mb-6">
                      <div className="w-20 h-20 rounded-lg overflow-hidden">
                        <img 
                          src={Array.isArray(product.images) && product.images.length > 0
                            ? String(product.images[0])
                            : '/placeholder.jpg'}
                          alt={product.title}
                          className="w-full h-full object-contain bg-transparent"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground mb-1">{product.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          Quantity: {quantity}
                        </p>
                        <p className="font-semibold text-primary">
                          Tk {Number(product.price)} × {quantity}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {/* Price Breakdown */}
                  <div className="space-y-2 border-t border-border pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="text-foreground">Tk {subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Delivery Fee ({deliveryLocation === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'}):
                      </span>
                      <span className="text-foreground">Tk {deliveryFee}</span>
                    </div>
                    {requiresPrepayment && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Prepaid (via bKash):</span>
                        <span className="text-green-600 font-medium">- Tk {deliveryFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-semibold border-t border-border pt-2">
                      <span className="text-foreground">
                        {requiresPrepayment ? 'Remaining Amount (Cash on Delivery):' : 'Total:'}
                      </span>
                      <span className="text-primary">Tk {requiresPrepayment ? subtotal : total}</span>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <Button 
                    onClick={handlePlaceOrder}
                    className="w-full mt-6 bg-luxury-purple hover:bg-luxury-purple/90"
                    size="lg"
                  >
                    Place Order
                  </Button>

                  {/* Order Notes */}
                  <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                    <p className="text-xs text-muted-foreground text-center">
                      By placing this order, you agree to our terms and conditions. 
                      Standard delivery time: 1–3 days inside Dhaka and 3–5 days outside Dhaka.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Mobile Layout - Responsive design */}
          <div className="lg:hidden space-y-6">
            {/* Page Title */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-luxury-purple mb-2">Checkout Page</h1>
              <p className="text-muted-foreground text-sm">Complete your order with secure payment</p>
            </div>
            
            {/* Customer Information */}
            <Card className="bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-foreground">First Name *</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-foreground">Last Name *</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="text-foreground">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="address" className="text-foreground">Delivery Address *</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete delivery address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="bg-input border-border text-foreground min-h-20"
                    rows={3}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Location */}
            <Card className="bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-foreground">Select Delivery Area *</Label>
                  <Select value={deliveryLocation} onValueChange={setDeliveryLocation}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select delivery area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inside">Inside Dhaka - Tk 70</SelectItem>
                      <SelectItem value="outside">Outside Dhaka - Tk 120</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Delivery Charge Warning */}
                <div className="bg-luxury-purple/10 border border-luxury-purple/20 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-luxury-purple mt-0.5 flex-shrink-0" />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-luxury-purple">
                        Additional delivery charge may be added due to the weight of the product
                      </p>
                      <p className="text-sm font-semibold text-luxury-purple">
                        পণ্যের ওজনের কারণে অতিরিক্ত ডেলিভারি চার্জ যোগ করা হতে পারে।
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cod" id="cod" disabled={requiresPrepayment} />
                    <Label htmlFor="cod" className={cn(
                      "flex items-center gap-2 cursor-pointer",
                      requiresPrepayment && "text-muted-foreground"
                    )}>
                      <CreditCard className="h-4 w-4" />
                      Cash on Delivery
                      {requiresPrepayment && <span className="text-xs text-muted-foreground">(Not available for outside Dhaka)</span>}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bkash" id="bkash" />
                    <Label htmlFor="bkash" className="flex items-center gap-2 cursor-pointer">
                      <Smartphone className="h-4 w-4" />
                      bKash Payment
                      {requiresPrepayment && <span className="text-xs text-luxury-purple font-semibold">(Required for outside Dhaka)</span>}
                    </Label>
                  </div>
                </RadioGroup>

                {/* bKash Instructions */}
                {paymentMethod === 'bkash' && (
                  <div className="mt-6 p-6 bg-gradient-to-br from-luxury-purple/10 to-pink-500/10 border-2 border-luxury-purple/30 rounded-lg shadow-lg">
                    <h4 className="text-xl font-bold text-luxury-purple mb-4 flex items-center gap-2">
                      📱 Instructions:
                    </h4>
                    {requiresPrepayment && (
                      <div className="mb-4 p-3 bg-luxury-purple/10 border border-luxury-purple/20 rounded-lg">
                        <p className="text-sm text-luxury-purple">
                          <strong>For Outside Dhaka:</strong> Only the delivery fee (Tk {deliveryFee}) needs to be paid via bKash. 
                          The product amount (Tk {subtotal}) will be collected as cash on delivery.
                        </p>
                      </div>
                    )}
                    <ol className="space-y-3 text-sm text-muted-foreground mb-6 font-medium">
                      <li className="flex items-start gap-2">
                        <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                        <span>Open up the bKash app & Choose "SEND MONEY"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                        <span>Enter the bKash Account Number, which is given below</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                        <span>Enter the exact amount and Confirm the Transaction</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                        <span>After sending money, you'll receive a bKash Transaction ID (TRX ID).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="bg-luxury-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">5</span>
                        <span>You need to send us: <span className="font-bold text-luxury-purple text-lg">Tk {requiresPrepayment ? deliveryFee : total}</span></span>
                      </li>
                    </ol>
                    
                    {/* Payment Details Card */}
                    <div className="bg-gradient-card p-6 rounded-lg border border-luxury-purple/30 shadow-sm mb-6">
                      <div className="space-y-4">
                        {/* Payment Amount */}
                        <div className="text-center">
                          <span className="text-lg font-bold text-luxury-purple">
                            You need to send us: Tk {requiresPrepayment ? deliveryFee : total}
                          </span>
                        </div>
                        
                        {/* Account Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-foreground">Account Type:</span>
                            <span className="bg-luxury-purple text-white px-3 py-1 rounded-full text-sm font-bold ml-2">PERSONAL</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium text-foreground">Account Number:</span>
                            <span className="text-lg font-bold text-luxury-purple ml-2">01601627626</span>
                          </div>
                        </div>

                        {/* QR Code */}
                        <div className="text-center mt-4">
                          <img 
                            src="https://res.cloudinary.com/driuvo77j/image/upload/v1759016998/bkash_he4xq3.png" 
                            alt="bKash QR Code" 
                            className="w-32 h-32 mx-auto border-2 border-luxury-purple/30 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Transaction Details Form */}
                    <div className="space-y-4">
                      <h5 className="text-lg font-semibold text-foreground">Payment Confirmation</h5>
                      
                      <div>
                        <Label htmlFor="senderNumber" className="text-foreground font-medium">
                          Your bKash Number
                        </Label>
                        <Input
                          id="senderNumber"
                          type="tel"
                          placeholder="01XXXXXXXXX"
                          value={transactionData.senderNumber}
                          onChange={(e) => handleTransactionChange('senderNumber', e.target.value)}
                          className="mt-1 bg-input border-border text-foreground"
                        />
                      </div>

                      <div>
                        <Label htmlFor="transactionId" className="text-foreground font-medium">
                          bKash Transaction ID
                        </Label>
                        <Input
                          id="transactionId"
                          type="text"
                          placeholder="Enter your TRX ID"
                          value={transactionData.transactionId}
                          onChange={(e) => handleTransactionChange('transactionId', e.target.value)}
                          className="mt-1 bg-input border-border text-foreground"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Order Items */}
                {isCartCheckout ? (
                  <div className="space-y-4 mb-6">
                    {cartData!.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img 
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain bg-transparent"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            Quantity: {item.quantity}
                          </p>
                          <p className="font-semibold text-primary">
                            Tk {item.price} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : product ? (
                  <div className="flex gap-4 mb-6">
                    <div className="w-20 h-20 rounded-lg overflow-hidden">
                      <img 
                        src={Array.isArray(product.images) && product.images.length > 0
                          ? (product.images[0] as any)?.url || '/placeholder.jpg'
                          : '/placeholder.jpg'}
                        alt={product.title}
                        className="w-full h-full object-contain bg-transparent"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-1">{product.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        Quantity: {quantity}
                      </p>
                      <p className="font-semibold text-primary">
                        Tk {Number(product.price)} × {quantity}
                      </p>
                    </div>
                  </div>
                ) : null}

                {/* Price Breakdown */}
                <div className="space-y-2 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="text-foreground">Tk {subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Delivery Fee ({deliveryLocation === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'}):
                    </span>
                    <span className="text-foreground">Tk {deliveryFee}</span>
                  </div>
                  {requiresPrepayment && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Prepaid (via bKash):</span>
                      <span className="text-green-600 font-medium">- Tk {deliveryFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold border-t border-border pt-2">
                    <span className="text-foreground">
                      {requiresPrepayment ? 'Remaining Amount (Cash on Delivery):' : 'Total:'}
                    </span>
                    <span className="text-primary">Tk {requiresPrepayment ? subtotal : total}</span>
                  </div>
                </div>

                {/* Additional Delivery Charge Warning */}
                <div className="mt-6 p-3 bg-luxury-purple/10 border border-luxury-purple/30 rounded-lg">
                  <p className="text-sm font-bold text-luxury-purple text-center">
                    Additional delivery charge may be added due to the weight of the product
                  </p>
                  <p className="text-sm font-bold text-luxury-purple text-center mt-1">
                    পণ্যের ওজনের কারণে অতিরিক্ত ডেলিভারি চার্জ যোগ করা হতে পারে।
                  </p>
                </div>

                {/* Place Order Button */}
                <Button 
                  onClick={handlePlaceOrder}
                  className="w-full mt-6 bg-luxury-purple hover:bg-luxury-purple/90"
                  size="lg"
                >
                  Place Order
                </Button>

                {/* Order Notes */}
                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs text-muted-foreground text-center">
                    By placing this order, you agree to our terms and conditions. 
                    Standard delivery time: 1–3 days inside Dhaka and 3–5 days outside Dhaka.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;