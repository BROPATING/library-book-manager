import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../Services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
 
  if (authService.isLoggedIn()) {       // Check the credential
    return true;  
  } else {
    router.navigate(['/auth/login']);  // Redirect to login if not logged in
    return false;  // Prevent route activation
  }
};
