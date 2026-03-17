import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

export class errorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let msg = "";
        if (error.status === 0) {
          msg = "Network Error";
        }
        else if (error.status === 404) {
          msg = "not found";
        }
        else if (error.status === 500) {
          msg = "Server error";
        }
        console.error(msg, error);
 
        return throwError(() => error);
      })
    )
  }
};
