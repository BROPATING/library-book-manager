import { Routes } from "@angular/router";
import { BookDetail } from "./book-detail/book-detail";
import { BookList } from "./book-list/book-list";
import { BookCart } from "./book-cart/book-cart";
import { UserProfile } from "../Librarian/user-profile/user-profile";

export const bookRoutes : Routes = [
    {path: 'books', component:BookList},
    {path: 'books/:id', component:BookDetail},
    {path: 'cart', component:BookCart},
    {path: 'users/:id', component:UserProfile}
]