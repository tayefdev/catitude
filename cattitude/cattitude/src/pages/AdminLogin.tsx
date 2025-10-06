import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import MathCaptcha from "@/components/MathCaptcha";
import { adminLoginRateLimiter } from "@/utils/rateLimiter";
const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mathCaptchaVerified, setMathCaptchaVerified] = useState(false);
  const navigate = useNavigate();
  const {
    toast
  } = useToast();

  // SEO: set page title
  useEffect(() => {
    document.title = "Admin Login | Cattitude Bangladesh";
  }, []);
  const isValidEmail = (val: string) => /[^@\s]+@[^@\s]+\.[^@\s]+/.test(val);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!email.trim() || !password.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    // Email format validation
    if (!isValidEmail(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    // BYPASS: Skip rate limiting
    console.log('Skipping rate limiting');

    // BYPASS: Skip Math CAPTCHA verification
    console.log('Skipping Math CAPTCHA verification');

    setLoading(true);
    try {
      // Directly sign in with Supabase Auth (email/password)
      const {
        data,
        error
      } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });
      if (error) {
        console.log('Login error:', error.message);
        throw new Error(error.message || "Authentication failed");
      }
      if (data.session) {
        console.log('Login successful, session:', data.session.user.email);
        console.log('Session data:', data.session);
        
        // Import admin config to check email
        const { isAdminEmail, ALLOWED_ADMIN_EMAILS } = await import('@/config/admin');
        console.log('Allowed admin emails:', ALLOWED_ADMIN_EMAILS);
        console.log('Is admin email:', isAdminEmail(data.session.user.email));
        
        toast({
          title: "Login Successful",
          description: "Welcome to the admin panel!"
        });
        
        // Navigate immediately without delay
        console.log('Navigating to admin panel...');
        navigate('/admin');
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials",
        variant: "destructive"
      });
      // BYPASS: Don't reset Math CAPTCHA
      console.log('Login failed, but keeping CAPTCHA verified');
    } finally {
      setLoading(false);
    }
  };

  const handleMathCaptchaVerify = (isValid: boolean) => {
    setMathCaptchaVerified(isValid);
    if (isValid) {
      toast({
        title: "Verification Complete",
        description: "You can now proceed with login",
        variant: "default"
      });
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-purple/20 to-pearl-white flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-poppins font-bold text-luxury-purple">
              Admin Login
            </CardTitle>
            <p className="text-muted-foreground">
              Sign in to access the admin panel
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="Enter email" 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  placeholder="Enter password" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* BYPASS: MathCaptcha removed for testing */}
      </div>
    </div>
  );
};
export default AdminLogin;