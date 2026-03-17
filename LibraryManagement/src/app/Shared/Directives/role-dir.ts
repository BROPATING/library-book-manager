import { Directive, inject, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from '../../Services/auth-service';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appRole]',
  standalone: true
})
// export class RoleDir implements OnInit {
//   private authService = inject(AuthService);
//   private templateRef = inject(TemplateRef<any>);
//   private viewContainer = inject(ViewContainerRef);

//   @Input('appRole') targetRole!: string;

//   ngOnInit() {
//     this.checkAccess();
//   }

//   private checkAccess() {
//     const user = this.authService.getUser();
//     // Verify your property name! Is it user.role or user.Role?
//     const currentRole = user?.role || user?.role || 'user';

//     this.viewContainer.clear();

//     if (currentRole === this.targetRole) {
//       this.viewContainer.createEmbeddedView(this.templateRef);
//     }
//   }
// }
export class RoleDir implements OnDestroy {
  private authService = inject(AuthService);
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);
  private sub?: Subscription;
  private targetRole!: string;

  @Input('appRole') set appRole(role: string) {
    this.targetRole = role;
    this.initSubscription();
  }

  private initSubscription() {
    // Stop any old listeners
    this.sub?.unsubscribe();

    // Listen to the user stream. This is why @if works—now the directive does it too!
    this.sub = this.authService.crrUser$.subscribe(user => {
      const currentRole = user?.role || user?.role || 'user';
      
      this.viewContainer.clear();

      if (currentRole === this.targetRole) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}

