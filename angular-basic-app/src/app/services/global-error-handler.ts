import { ErrorHandler, Injectable, isDevMode } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    const originalError: any = (error as any)?.ngOriginalError ?? error;
    const message: string = this.extractMessage(originalError);

    if (message.includes('ExpressionChangedAfterItHasBeenCheckedError')) {
      // Suppress noisy dev-only ExpressionChangedAfterItHasBeenCheckedError from appearing in the browser
      if (!isDevMode()) {
        // In prod you might send this to monitoring instead of suppressing
        // noop here by design
      }
      return;
    }

    // Fallback to default console logging for all other errors
    // You can integrate with error reporting services here
    // eslint-disable-next-line no-console
    console.error(error);
  }

  private extractMessage(err: any): string {
    if (!err) return '';
    if (typeof err === 'string') return err;
    if (err?.message) return err.message as string;
    try {
      return String(err);
    } catch {
      return '';
    }
  }
} 