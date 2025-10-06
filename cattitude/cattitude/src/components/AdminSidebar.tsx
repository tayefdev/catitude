import { Package, Image as ImageIcon, Settings, LogOut, Home, Shield, Tag, MessageSquare, ShoppingCart } from "lucide-react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
  const menuItems = [{
    title: "Products",
    icon: Package,
    section: "products",
    description: "Manage product catalog",
    color: "text-blue-500"
  }, {
    title: "Banners",
    icon: ImageIcon,
    section: "banners",
    description: "Manage promotional banners",
    color: "text-green-500"
  }, {
    title: "Sales",
    icon: Tag,
    section: "sales",
    description: "Manage discounts and sales",
    color: "text-red-500"
  }, {
    title: "Reviews",
    icon: MessageSquare,
    section: "reviews",
    description: "Manage customer reviews",
    color: "text-yellow-500"
  }, {
    title: "Orders",
    icon: ShoppingCart,
    section: "orders",
    description: "View customer orders",
    color: "text-indigo-500"
  }, {
    title: "Featured Products Settings",
    icon: Settings,
    section: "settings",
    description: "Configure section titles",
    color: "text-purple-500"
  }];
interface AdminSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}
export function AdminSidebar({
  activeSection,
  onSectionChange
}: AdminSidebarProps) {
  const {
    open
  } = useSidebar();
  const collapsed = !open;
  const {
    toast
  } = useToast();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Logged out",
        description: "You have been successfully logged out."
      });
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      toast({
        title: "Error",
        description: "Failed to log out",
        variant: "destructive"
      });
    }
  };
  return <Sidebar className={`${collapsed ? "w-16" : "w-72"} bg-gradient-to-b from-background to-muted/20 border-r border-border/50 flex-shrink-0`}>
      <SidebarHeader className="border-b border-border/50 bg-gradient-to-r from-luxury-purple/5 to-background">
        <div className="flex items-center justify-between p-4">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-luxury-purple/10 rounded-lg">
                <Shield className="h-6 w-6 text-luxury-purple" />
              </div>
              <div>
                <h1 className="text-xl font-poppins font-bold text-luxury-purple">
                  Admin Panel
                </h1>
                <p className="text-sm text-muted-foreground">
                  Catitude Bangladesh
                </p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="flex justify-center w-full">
              <div className="p-2 bg-luxury-purple/10 rounded-lg">
                <Shield className="h-6 w-6 text-luxury-purple" />
              </div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="flex-1 p-2">
        {/* Home Button */}
        <div className="mb-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')} 
            className={`w-full justify-start ${collapsed ? "px-2" : "px-3"} hover:bg-luxury-purple/10 hover:text-luxury-purple transition-colors`}
          >
            <Home className="h-5 w-5" />
            {!collapsed && <span className="ml-3 font-medium">Back to Store</span>}
          </Button>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className={`${collapsed ? "sr-only" : ""} text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2`}>
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map(item => (
                <SidebarMenuItem key={item.section}>
                  <SidebarMenuButton 
                    onClick={() => onSectionChange(item.section)} 
                    className={`w-full justify-start transition-all duration-200 ${
                      activeSection === item.section 
                        ? "bg-luxury-purple/15 text-luxury-purple border-r-2 border-luxury-purple shadow-sm" 
                        : "hover:bg-muted/50 hover:shadow-sm"
                    }`}
                  >
                    <item.icon className={`h-5 w-5 ${activeSection === item.section ? item.color : "text-muted-foreground"}`} />
                    {!collapsed && (
                      <div className="flex-1 text-left ml-3">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.description}
                        </div>
                      </div>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 bg-gradient-to-r from-muted/20 to-background">
        <div className="p-4">
          <Button 
            variant="outline" 
            onClick={handleLogout} 
            className={`w-full transition-all duration-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 ${collapsed ? "px-2" : ""}`}
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span className="ml-2 font-medium">Logout</span>}
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>;
}