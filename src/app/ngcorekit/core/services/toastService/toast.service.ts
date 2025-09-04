import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// toast.interface.ts
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning' | 'custom';
  title?: string;
  message: string;
  duration?: number;
  closable?: boolean;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  actions?: ToastAction[];
}

export interface ToastAction {
  label: string;
  callback: () => void;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  public toasts$: Observable<Toast[]> = this.toastsSubject.asObservable();

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  private addToast(toast: Omit<Toast, 'id'>): void {
    const newToast: Toast = {
      id: this.generateId(),
      duration: 5000,
      closable: true,
      ...toast
    };

    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next([...currentToasts, newToast]);

    // Auto remove toast after duration
    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        this.removeToast(newToast.id);
      }, newToast.duration);
    }
  }

  success(message: string, title?: string, duration: number = 3500): void {
    this.addToast({
      type: 'success',
      message,
      title,
      duration
    });
  }

  error(message: string, title?: string, duration: number = 3500): void {
    this.addToast({
      type: 'error',
      message,
      title,
      duration: duration || 0 // Error toasts don't auto-dismiss by default
    });
  }

  info(message: string, title?: string, duration: number = 3500): void {
    this.addToast({
      type: 'info',
      message,
      title,
      duration
    });
  }

  warning(message: string, title?: string, duration: number = 3500): void {
    this.addToast({
      type: 'warning',
      message,
      title,
      duration
    });
  }

  // Generic method for custom toast
  show(toast: Omit<Toast, 'id'>): void {
    this.addToast(toast);
  }

  removeToast(id: string): void {
    const currentToasts = this.toastsSubject.value;
    const updatedToasts = currentToasts.filter(toast => toast.id !== id);
    this.toastsSubject.next(updatedToasts);
  }

  clear(): void {
    this.toastsSubject.next([]);
  }
}
