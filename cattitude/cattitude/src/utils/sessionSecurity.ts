// Session security utilities
import { supabase } from '@/integrations/supabase/client';

// Session timeout configuration (30 minutes)
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes in milliseconds
const SESSION_CHECK_INTERVAL = 5 * 60 * 1000; // Check every 5 minutes

class SessionManager {
  private lastActivity: number = Date.now();
  private sessionCheckInterval: NodeJS.Timeout | null = null;
  private isActive: boolean = true;

  constructor() {
    this.setupActivityTracking();
    this.startSessionMonitoring();
  }

  // Track user activity
  private setupActivityTracking() {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, () => {
        this.updateLastActivity();
      }, true);
    });
  }

  // Update last activity timestamp
  private updateLastActivity() {
    this.lastActivity = Date.now();
  }

  // Start monitoring session timeout
  private startSessionMonitoring() {
    this.sessionCheckInterval = setInterval(() => {
      this.checkSessionTimeout();
    }, SESSION_CHECK_INTERVAL);
  }

  // Check if session has timed out
  private checkSessionTimeout() {
    const now = Date.now();
    const timeSinceLastActivity = now - this.lastActivity;

    if (timeSinceLastActivity > SESSION_TIMEOUT && this.isActive) {
      this.handleSessionTimeout();
    }
  }

  // Handle session timeout
  private async handleSessionTimeout() {
    this.isActive = false;
    
    // Clear the monitoring interval
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval);
      this.sessionCheckInterval = null;
    }

    // Sign out the user
    try {
      await supabase.auth.signOut();
      
      // Show timeout notification
      if (typeof window !== 'undefined') {
        alert('Your session has expired due to inactivity. Please log in again.');
        window.location.href = '/admin/login';
      }
    } catch (error) {
      console.error('Error during session timeout:', error);
    }
  }

  // Manually refresh session
  public async refreshSession() {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) throw error;
      
      this.updateLastActivity();
      this.isActive = true;
      return true;
    } catch (error) {
      console.error('Error refreshing session:', error);
      return false;
    }
  }

  // Get session status
  public getSessionStatus() {
    return {
      isActive: this.isActive,
      lastActivity: this.lastActivity,
      timeUntilTimeout: SESSION_TIMEOUT - (Date.now() - this.lastActivity)
    };
  }

  // Cleanup
  public destroy() {
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval);
      this.sessionCheckInterval = null;
    }
  }
}

// Create singleton instance
export const sessionManager = new SessionManager();

// Session security hooks
export const useSessionSecurity = () => {
  const checkSession = async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session) {
      return false;
    }

    // Check if session is expired
    const now = Date.now();
    const sessionExpiry = new Date(session.expires_at!).getTime();
    
    if (now >= sessionExpiry) {
      await supabase.auth.signOut();
      return false;
    }

    return true;
  };

  const refreshSessionIfNeeded = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
      const now = Date.now();
      const sessionExpiry = new Date(session.expires_at!).getTime();
      const timeUntilExpiry = sessionExpiry - now;
      
      // Refresh if session expires in less than 5 minutes
      if (timeUntilExpiry < 5 * 60 * 1000) {
        return await sessionManager.refreshSession();
      }
    }
    
    return true;
  };

  return {
    checkSession,
    refreshSessionIfNeeded,
    sessionManager
  };
};

// Auto-cleanup on page unload
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    sessionManager.destroy();
  });
}
