/**
 * Frontend Logger Utility
 * Provides structured logging for client-side application
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: any;
  correlationId?: string;
}

class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private maxLogs = 100;
  private correlationId: string | null = null;

  private constructor() {
    // Generate correlation ID for session
    this.correlationId = this.generateCorrelationId();
  }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private generateCorrelationId(): string {
    return `client-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  private formatMessage(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      correlationId: this.correlationId || undefined,
    };
  }

  private shouldLog(level: LogLevel): boolean {
    const envLogLevel = process.env.NEXT_PUBLIC_APP_ENV === 'production' ? 'warn' : 'debug';
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    return levels.indexOf(level) >= levels.indexOf(envLogLevel);
  }

  private storeLog(entry: LogEntry): void {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }
  }

  debug(message: string, data?: any): void {
    if (!this.shouldLog('debug')) return;
    
    const entry = this.formatMessage('debug', message, data);
    this.storeLog(entry);
    console.debug(`[DEBUG] ${message}`, data || '');
  }

  info(message: string, data?: any): void {
    if (!this.shouldLog('info')) return;
    
    const entry = this.formatMessage('info', message, data);
    this.storeLog(entry);
    console.info(`[INFO] ${message}`, data || '');
  }

  warn(message: string, data?: any): void {
    if (!this.shouldLog('warn')) return;
    
    const entry = this.formatMessage('warn', message, data);
    this.storeLog(entry);
    console.warn(`[WARN] ${message}`, data || '');
  }

  error(message: string, error?: any): void {
    if (!this.shouldLog('error')) return;
    
    const entry = this.formatMessage('error', message, error);
    this.storeLog(entry);
    console.error(`[ERROR] ${message}`, error || '');
    
    // In production, you could send errors to monitoring service
    if (process.env.NEXT_PUBLIC_APP_ENV === 'production') {
      this.sendToMonitoring(entry);
    }
  }

  private sendToMonitoring(entry: LogEntry): void {
    // Placeholder for sending to Sentry, CloudWatch, etc.
    // Example: Sentry.captureException(entry);
    if (process.env.NEXT_PUBLIC_ENABLE_ERROR_TRACKING === 'true') {
      console.log('Sending error to monitoring service:', entry);
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }

  getCorrelationId(): string | null {
    return this.correlationId;
  }
}

// Export singleton instance
export const logger = Logger.getInstance();

// API call logger wrapper
export const logApiCall = {
  request: (method: string, url: string, data?: any) => {
    logger.debug(`API Request: ${method} ${url}`, { url, method, data });
  },
  
  success: (method: string, url: string, duration: number, statusCode: number) => {
    logger.info(`API Success: ${method} ${url}`, { 
      url, 
      method, 
      duration: `${duration}ms`,
      statusCode 
    });
  },
  
  error: (method: string, url: string, error: any, duration: number) => {
    logger.error(`API Error: ${method} ${url}`, { 
      url, 
      method, 
      error: error.message || error,
      duration: `${duration}ms`
    });
  },
};
