import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import FooterSocial from "@/components/FooterSocial";
const logoImage = "https://res.cloudinary.com/driuvo77j/image/upload/v1758750642/cattitude_image_rdx03h.png";
const Footer = () => {
  const quickLinks = [{
    name: "Home",
    href: "/"
  }, {
    name: "Trending",
    href: "/trending"
  }, {
    name: "Treats",
    href: "/treats"
  }, {
    name: "Litter",
    href: "/litter"
  }, {
    name: "Dry Food",
    href: "/dry-food"
  }, {
    name: "Wet Food",
    href: "/wet-food"
  }];
  const categories = [{
    name: "On Sale",
    href: "/sale"
  }, {
    name: "Cat Litter & Boxes",
    href: "/cat-litter"
  }, {
    name: "Dry Cat Food",
    href: "/dry-food"
  }, {
    name: "Wet Cat Food",
    href: "/wet-food"
  }, {
    name: "Cat Accessories",
    href: "/accessories"
  }, {
    name: "Cat Medicine",
    href: "/medicine"
  }];
  return <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logoImage} alt="Catitude Logo" className="h-32 w-auto object-contain" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium pet care products for your beloved feline companions. Quality nutrition, 
              comfortable accessories, and everything your cat needs for a happy, healthy life.
            </p>
            
            {/* Social Links - Desktop only */}
            <FooterSocial />
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center group">
                    <ExternalLink className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Categories</h4>
            <ul className="space-y-2">
              {categories.map(category => <li key={category.name}>
                  <a href={category.href} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center group">
                    <ExternalLink className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {category.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Contact Us</h4>
            <div className="space-y-3">
              
              {/* Office Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Office Address</p>
                  <p className="text-sm text-muted-foreground">
                    Boro Katara, Chalkbazar<br />
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              {/* Warehouses */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Warehouse 1</p>
                  <p className="text-sm text-muted-foreground">
                    Lalbagh Mor<br />
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Warehouse 2</p>
                  <p className="text-sm text-muted-foreground">
                    Nekrojbagh Highway<br />
                    Keranigonj, Dhaka
                  </p>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <a href="tel:01311627626" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                    01311-627626
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href="mailto:catitudebangladesh@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                    catitudebangladesh@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-8">
          
          {/* Logo and Description - No social links */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logoImage} alt="Catitude Logo" className="h-32 w-auto object-contain" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium pet care products for your beloved feline companions. Quality nutrition, 
              comfortable accessories, and everything your cat needs for a happy, healthy life.
            </p>
          </div>

          {/* Quick Links and Categories side by side */}
          <div className="grid grid-cols-2 gap-8">
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map(link => <li key={link.name}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center group">
                      <ExternalLink className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      {link.name}
                    </a>
                  </li>)}
              </ul>
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Categories</h4>
              <ul className="space-y-2">
                {categories.map(category => <li key={category.name}>
                    <a href={category.href} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm flex items-center group">
                      <ExternalLink className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      {category.name}
                    </a>
                  </li>)}
              </ul>
            </div>
          </div>

          {/* Contact and Social Links side by side */}
          <div className="grid grid-cols-2 gap-8">
            {/* Contact Information under Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Contact Us</h4>
              <div className="space-y-3">
                
                {/* Office Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Office Address</p>
                    <p className="text-sm text-muted-foreground">
                      Boro Katara, Chalkbazar<br />
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>

                {/* Warehouses */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Warehouse 1</p>
                    <p className="text-sm text-muted-foreground">
                      Lalbagh Mor<br />
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Warehouse 2</p>
                    <p className="text-sm text-muted-foreground">
                      Nekrojbagh Highway<br />
                      Keranigonj, Dhaka
                    </p>
                  </div>
                </div>

                {/* Contact Methods */}
                <div className="pt-2 space-y-2">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-primary" />
                    <a href="tel:01311627626" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                      01311-627626
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-primary" />
                    <a href="mailto:catitudebangladesh@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                      catitudebangladesh@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links under Categories */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Follow Us</h4>
              <FooterSocial />
              
              {/* Policy Links - Mobile Only */}
              <div className="pt-4 space-y-2">
                <a href="/business-policy" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="/business-policy" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="/business-policy" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Return Policy
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-sm text-muted-foreground">© 2025 Catitude Bangladesh. All rights reserved. Developed by The IT Club.</p>
            {/* Policy Links - Desktop Only */}
            <div className="hidden md:flex space-x-6 text-sm">
              <a href="/business-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/business-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                Terms of Service
              </a>
              <a href="/business-policy" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                Return Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;