import { useState } from "react";
import Header from "@/components/Header";
import CategoryDrawer from "@/components/CategoryDrawer";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Card, CardContent } from "@/components/ui/card";

const BusinessPolicy = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={toggleSidebar} />
      <Navigation />
      <CategoryDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="transition-all duration-300">
        {/* Page Header */}
        <section className="py-16 px-4 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-luxury-purple mb-2">
              Business Policy
            </h1>
            <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
              Catitude Bangladesh – Terms, Privacy & Return Policy
            </p>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <Card className="bg-gradient-to-br from-card/50 to-background/50 border-border/50 shadow-lg">
              <CardContent className="p-8 md:p-12">
                <div className="prose prose-lg max-w-none">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-luxury-purple mb-4">
                      Catitude Bangladesh – Business Policy
                    </h2>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      At Catitude Bangladesh, we are committed to providing high-quality cat products 
                      with reliable service to ensure both cats and cat parents are happy. This Business 
                      Policy outlines our standards, responsibilities, and customer guidelines.
                    </p>
                  </div>

                  <div className="space-y-8">
                    {/* Section 1: Orders */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">1. Orders</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          All orders must be confirmed through our official Facebook/Instagram page or via phone/WhatsApp.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Orders are processed on a first-come, first-served basis.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Customers are requested to double-check product details before confirming.
                        </li>
                      </ul>
                    </div>

                    {/* Section 2: Pricing & Payment */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">2. Pricing & Payment</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          All prices are listed in Bangladeshi Taka (BDT).
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Prices are subject to change without prior notice, based on supplier costs and market conditions.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          <span>Payment methods:</span>
                        </li>
                        <li className="ml-6 flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Cash on Delivery (COD) (within service areas)
                        </li>
                        <li className="ml-6 flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          bKash/Bank Transfer (prepaid option)
                        </li>
                      </ul>
                    </div>

                    {/* Section 3: Delivery & Shipping */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">3. Delivery & Shipping</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          We deliver across Dhaka and selected locations in Bangladesh.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Delivery charges vary depending on location and courier service.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Standard delivery time: 1–3 days inside Dhaka and 3–5 days outside Dhaka.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Customers must provide accurate delivery details. Catitude Bangladesh is not responsible for delays caused by incorrect information or courier service issues.
                        </li>
                      </ul>
                    </div>

                    {/* Section 4: Return & Replacement */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">4. Return & Replacement</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          <span>Returns or replacements are only accepted for:</span>
                        </li>
                        <li className="ml-6 flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Damaged or defective products upon delivery
                        </li>
                        <li className="ml-6 flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Wrong product received
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          To be eligible, customers must inform us within 24 hours of receiving the product with proof (photo/video).
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Opened or used products cannot be returned due to hygiene and safety reasons.
                        </li>
                      </ul>
                    </div>

                    {/* Section 5: Product Authenticity */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">5. Product Authenticity</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Some products are sourced from trusted local suppliers and imported from authorized international sources.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Catitude Bangladesh does not sell counterfeit or expired products.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Expiry dates are always checked before dispatch.
                        </li>
                      </ul>
                    </div>

                    {/* Section 6: Customer Service */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">6. Customer Service</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Our team is available to assist via inbox, WhatsApp, or phone.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Response time is usually within 2–6 hours (may vary during peak times).
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          We are committed to handling complaints professionally and fairly.
                        </li>
                      </ul>
                    </div>

                    {/* Section 7: Privacy & Data Protection */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">7. Privacy & Data Protection</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Customer information (name, phone, address) is kept confidential and only used for order processing.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          We do not share or sell customer data to third parties.
                        </li>
                      </ul>
                    </div>

                    {/* Section 8: Policy Updates */}
                    <div className="border-l-4 border-luxury-purple/30 pl-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">8. Policy Updates</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Catitude Bangladesh reserves the right to update or modify this policy at any time.
                        </li>
                        <li className="flex items-start">
                          <span className="text-luxury-purple mr-2">•</span>
                          Customers will be notified of significant changes through our official page.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mt-12 p-6 bg-gradient-to-r from-luxury-purple/10 to-pink-500/10 rounded-lg border border-luxury-purple/20">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Contact Us</h3>
                    <p className="text-muted-foreground text-sm">
                      For any questions about this policy or our services, please contact us through our 
                      official Facebook/Instagram page or WhatsApp.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
        <ScrollToTop />
      </main>
    </div>
  );
};

export default BusinessPolicy;
