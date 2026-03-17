import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../Services/user-service';
import { User } from '../../Models/user-model';
import { AsyncPipe, DatePipe } from '@angular/common';
import { map, Observable, switchMap, tap } from 'rxjs';

/**
 * @component UserProfile
 * @description Provides a detailed view of a specific user's information. 
 * This component reactively tracks route parameter changes to fetch and 
 * display the corresponding user data from the system directory.
 */
@Component({
  selector: 'app-user-profile',
  imports: [DatePipe, AsyncPipe],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private router = inject(Router);

  user$!: Observable<User | undefined>;
  loading = true;

  ngOnInit(): void {
    this.user$ = this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),       // Transform the any to number
      tap(() => this.loading = true), 
      switchMap(id => 
        this.userService.getAllUsers().pipe(
          map(users => users.find(u => u.id === id))
        )
      ),
      tap(() => this.loading = false) // Stop loading state
    );
  }

  goBack() {
    this.router.navigate(['/librarian/userManagement']);
  }
}
