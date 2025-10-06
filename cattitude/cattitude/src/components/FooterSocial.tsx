import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FooterSocialProps {
  size?: "default" | "large";
  className?: string;
}

const FooterSocial = ({ size = "default", className }: FooterSocialProps) => {
  const iconSize = size === "large" ? "w-6 h-6" : "w-5 h-5";
  const buttonSize = size === "large" ? "h-12 w-12" : "h-10 w-10";

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          buttonSize, 
          "bg-muted/50 hover:bg-[#1877F2] text-muted-foreground hover:text-white transition-all duration-300 rounded-lg border border-transparent hover:border-[#1877F2]"
        )}
      >
        <Facebook className={iconSize} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          buttonSize, 
          "bg-muted/50 hover:bg-gradient-to-br hover:from-[#E4405F] hover:via-[#F56040] hover:to-[#FFDC80] text-muted-foreground hover:text-white transition-all duration-300 rounded-lg border border-transparent hover:border-[#E4405F]"
        )}
      >
        <Instagram className={iconSize} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          buttonSize, 
          "bg-muted/50 hover:bg-[#25D366] text-muted-foreground hover:text-white transition-all duration-300 rounded-lg border border-transparent hover:border-[#25D366]"
        )}
      >
        <MessageCircle className={iconSize} />
      </Button>
    </div>
  );
};

export default FooterSocial;