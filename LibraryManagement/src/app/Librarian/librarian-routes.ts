import { Routes } from "@angular/router";
import { Dashboard } from "./dashboard/dashboard";
import { BookList } from "./manage-books/book-list/book-list";
import { BookForm } from "./manage-books/book-form/book-form";
import { UserManagement } from "./user-management/user-management";

export const librarianRoutes : Routes = [
    {path: 'dashboard', component: Dashboard},
    {path: 'add', component:BookForm},
    {path: 'booklist', component: BookList},
    {path: 'userManagement', component: UserManagement}
]