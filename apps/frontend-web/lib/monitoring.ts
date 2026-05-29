/**
 * Frontend Monitoring & Performance Tracking
 * Tracks Web Vitals and application metrics
 */

export interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: string;
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetric[] = [];

  private constructor() {}

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  /**
   * Get rating based on Web Vitals thresholds
   */
  private getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
    const thresholds: Record<string, [number, number]> = {
      'FCP': [1800, 3000],  // First Contentful Paint
      'LCP': [2500, 4000],  // Largest Contentful Paint
      'FID': [100, 300],    // First Input Delay
      'CLS': [0.1, 0.25],   // Cumulative Layout Shift
      'TTFB': [800, 1800],  // Time to First Byte
    };

    const [good, needsImprovement] = thresholds[name] || [1000, 3000];

    if (value <= good) return 'good';
    if (value <= needsImprovement) return 'needs-improvement';
    return 'poor';
  }

  /**
   * Record a performance metric
   */
  recordMetric(name: string, value: number): void {
    const metric: PerformanceMetric = {
      name,
      value,
      rating: this.getRating(name, value),
      timestamp: new Date().toISOString(),
    };

    this.metrics.push(metric);

    // Log in development
    if (process.env.NEXT_PUBLIC_APP_ENV !== 'production') {
      console.log(`[Performance] ${name}: ${value}ms (${metric.rating})`);
    }

    // Send to analytics in production
    if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true') {
      this.sendToAnalytics(metric);
    }
  }

  /**
   * Send metric to analytics service
   */
  private sendToAnalytics(metric: PerformanceMetric): void {
    // Placeholder for sending to Google Analytics, CloudWatch, etc.
    // Example: gtag('event', 'performance', { metric_name: metric.name, value: metric.value });
    console.log('[Analytics] Sending metric:', metric);
  }

  /**
   * Get all recorded metrics
   */
  getMetrics(): PerformanceMetric[] {
    return [...this.metrics];
  }

  /**
   * Get metrics by rating
   */
  getMetricsByRating(rating: 'good' | 'needs-improvement' | 'poor'): PerformanceMetric[] {
    return this.metrics.filter(m => m.rating === rating);
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics = [];
  }
}

// Export singleton
export const performanceMonitor = PerformanceMonitor.getInstance();

/**
 * Web Vitals reporter function
 * Use this in _app.tsx or layout.tsx
 */
export function reportWebVitals(metric: any) {
  const { name, value } = metric;
  performanceMonitor.recordMetric(name, value);
}

/**
 * Track custom timing
 */
export function trackTiming(label: string, fn: () => void) {
  const start = performance.now();
  fn();
  const duration = performance.now() - start;
  performanceMonitor.recordMetric(label, duration);
}

/**
 * Async timing tracker
 */
export async function trackTimingAsync<T>(label: string, fn: () => Promise<T>): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  performanceMonitor.recordMetric(label, duration);
  return result;
}
