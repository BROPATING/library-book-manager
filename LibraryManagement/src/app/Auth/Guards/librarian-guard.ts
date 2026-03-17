import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../Services/auth-service';

export const librarianGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if(authService.isLoggedIn() && localStorage.getItem('role') === 'librarian'){
    return true;
  } else{
    router.navigate(['/auth/login']);
    return false;
  }
};
