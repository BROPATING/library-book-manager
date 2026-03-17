import { ChangeDetectorRef, Component, HostBinding, HostListener, inject, Input, OnInit, signal, TemplateRef, ViewContainerRef } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './Services/auth-service';
import { TitleCasePipe } from '@angular/common';
import { RoleDir } from './Shared/Directives/role-dir';
import { LoadingSpinner } from "./Shared/OtherComponent/loading-spinner/loading-spinner";
import { delay } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TitleCasePipe, RouterLink, RouterLinkActive, RoleDir, LoadingSpinner],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('LibraryManagement');
  authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  router = inject(Router);
  isLoading = false;
  user: any = null;

  @Input() appHighlight = '#00d2ff33';

  // ngOnInit(): void {
  //   this.authService.crrUser$.subscribe(u => {
  //     this.user = u;  // Stores the User: {usrName: username, Role: role}
  //   })
  //   // this.cdr.detectChanges();
  // }
  ngOnInit(): void {
    this.authService.crrUser$
      .pipe(delay(0)) // 2. Add this pipe
      .subscribe(u => {
        this.user = u;
        // No need for cdr.detectChanges() here anymore
      });
  }

  logout(): void {
    this.isLoading = true;
    // Handle logout logic here
    this.authService.logout();  // Call the logout method in your AuthService
    // this.router.navigate(['/auth/login']);  // Redirect to login page after logout
    setTimeout(() => {
      this.isLoading = false;
      this.router.navigate(['/auth/login']);
    }, 800);
  }
}
