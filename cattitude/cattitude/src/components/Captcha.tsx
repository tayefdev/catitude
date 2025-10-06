import React, { useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Shield } from 'lucide-react';

interface CaptchaProps {
  onVerify: (token: string | null) => void;
  onExpire?: () => void;
  onError?: () => void;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify, onExpire, onError }) => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = (token: string | null) => {
    setIsVerified(!!token);
    onVerify(token);
  };

  const handleExpire = () => {
    setIsVerified(false);
    onExpire?.();
  };

  const handleError = () => {
    setIsVerified(false);
    onError?.();
  };

  const handleRefresh = () => {
    setIsLoading(true);
    recaptchaRef.current?.reset();
    setIsVerified(false);
    setTimeout(() => setIsLoading(false), 1000);
  };

  // Use test site key for development, replace with real key for production
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-lg">Security Verification</CardTitle>
        <p className="text-sm text-muted-foreground">
          Please complete the security check to continue
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={siteKey}
            onChange={handleVerify}
            onExpired={handleExpire}
            onErrored={handleError}
            theme="light"
            size="normal"
          />
        </div>
        
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {isVerified && (
          <div className="text-center">
            <p className="text-sm text-green-600 font-medium">
              ✓ Verification completed successfully
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Captcha;
