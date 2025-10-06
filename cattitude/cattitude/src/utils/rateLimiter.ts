// Rate limiting utility for admin login attempts
interface RateLimitEntry {
  attempts: number;
  lastAttempt: number;
  blockedUntil?: number;
}

class RateLimiter {
  private attempts: Map<string, RateLimitEntry> = new Map();
  private readonly maxAttempts: number;
  private readonly windowMs: number;
  private readonly blockDurationMs: number;

  constructor(
    maxAttempts: number = 5,
    windowMs: number = 15 * 60 * 1000, // 15 minutes
    blockDurationMs: number = 30 * 60 * 1000 // 30 minutes
  ) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
    this.blockDurationMs = blockDurationMs;
  }

  isBlocked(identifier: string): boolean {
    const entry = this.attempts.get(identifier);
    if (!entry) return false;

    const now = Date.now();

    // Check if still blocked
    if (entry.blockedUntil && now < entry.blockedUntil) {
      return true;
    }

    // Reset if block period has passed
    if (entry.blockedUntil && now >= entry.blockedUntil) {
      this.attempts.delete(identifier);
      return false;
    }

    // Check if attempts are within the time window
    if (now - entry.lastAttempt > this.windowMs) {
      this.attempts.delete(identifier);
      return false;
    }

    return entry.attempts >= this.maxAttempts;
  }

  recordAttempt(identifier: string): { allowed: boolean; remainingAttempts: number; blockedUntil?: number } {
    const now = Date.now();
    const entry = this.attempts.get(identifier) || { attempts: 0, lastAttempt: 0 };

    // Reset if outside time window
    if (now - entry.lastAttempt > this.windowMs) {
      entry.attempts = 0;
    }

    entry.attempts++;
    entry.lastAttempt = now;

    if (entry.attempts >= this.maxAttempts) {
      entry.blockedUntil = now + this.blockDurationMs;
    }

    this.attempts.set(identifier, entry);

    return {
      allowed: entry.attempts <= this.maxAttempts,
      remainingAttempts: Math.max(0, this.maxAttempts - entry.attempts),
      blockedUntil: entry.blockedUntil
    };
  }

  resetAttempts(identifier: string): void {
    this.attempts.delete(identifier);
  }

  getRemainingTime(identifier: string): number {
    const entry = this.attempts.get(identifier);
    if (!entry || !entry.blockedUntil) return 0;
    
    const now = Date.now();
    return Math.max(0, entry.blockedUntil - now);
  }
}

// Create a singleton instance for admin login rate limiting
export const adminLoginRateLimiter = new RateLimiter(
  5, // Max 5 attempts
  15 * 60 * 1000, // Within 15 minutes
  30 * 60 * 1000 // Block for 30 minutes
);

export default RateLimiter;
