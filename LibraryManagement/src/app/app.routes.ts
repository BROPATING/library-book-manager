import { Routes } from '@angular/router';
import { authGuard } from './Auth/Guards/auth-guard';
import { librarianGuard } from './Auth/Guards/librarian-guard';

export const routes: Routes = [
    {
        path: "explore", // Allow users to see books without logging in
        loadChildren: () => import('./Books/bookRoutes').then(m => m.bookRoutes)
    },
    {
        path:"user",
        canActivate: [authGuard],
        loadChildren: () => import('./Books/bookRoutes').then(m => m.bookRoutes)
    },
    {
        path:'librarian',
        canActivate: [authGuard],
        canMatch: [librarianGuard],
        loadChildren: () => import('./Librarian/librarian-routes').then(m => m.librarianRoutes)
    },
    {
        path:'auth',
        loadChildren: () => import('./Auth/auth-routes').then(m => m.routes)
    },
    {path:"", redirectTo:'/user/books', pathMatch:'full'},
    { path: "**", redirectTo: '/explore' }
    // {path:"login", component:Login, canMatch:[librarianGuard], canActivate:[authGuard]},
    // {path:"book-list", component:BookList},
];