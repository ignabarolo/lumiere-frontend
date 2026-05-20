import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { map, catchError, throwError } from 'rxjs';

export const API_URL = 'http://localhost:5000/api';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('/identity')) {
    return next(req);
  }

  const token = getTokenFromStorage();

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(cloned);
  }

  return next(req);
};

export const snakeCaseInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    map((event) => {
      if (event instanceof HttpResponse) {
        const camelCasedBody = convertToCamelCase(event.body);
        return event.clone({ body: camelCasedBody });
      }
      return event;
    }),
  );
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      let errorMessage = 'An unknown error occurred';

      if (err.status === 401) {
        errorMessage = 'Unauthorized - please login again';
      } else if (err.status === 403) {
        errorMessage = 'Forbidden - you do not have permission';
      } else if (err.status === 404) {
        errorMessage = 'Resource not found';
      } else if (err.status >= 500) {
        errorMessage = 'Server error - please try again later';
      }

      return throwError(() => new Error(errorMessage));
    }),
  );
};

function getTokenFromStorage(): string | null {
  return localStorage.getItem('auth_token');
}

function convertToCamelCase(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    return obj.map(convertToCamelCase);
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj as Record<string, unknown>).reduce(
      (acc: Record<string, unknown>, key: string) => {
        const camelKey = toCamelCase(key);
        acc[camelKey] = convertToCamelCase(
          (obj as Record<string, unknown>)[key],
        );
        return acc;
      },
      {},
    );
  }
  return obj;
}

function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (_, char: string) => char.toUpperCase());
}
