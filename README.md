# 📚 Angular Library Book Manager

> **Angular Practical - 2** | Difficulty: Intermediate | ⏱ Estimated Time: 4–6 hours

A Library Book Management system built with Angular that allows users to browse books, manage their reading list, and perform authenticated CRUD operations. This project demonstrates HTTP requests, RxJS operators, route guards, and HTTP interceptors.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Features](#-features)
- [Routing](#-routing)
- [Services](#-services)
- [Data Models](#-data-models)
- [RxJS Operators](#-rxjs-operators)
- [Authentication](#-authentication)
- [Route Guards](#-route-guards)
- [HTTP Interceptor](#-http-interceptor)
- [Error Handling](#-error-handling)
- [API Reference](#-api-reference)
- [Testing Checklist](#-testing-checklist)
- [General Guidelines](#-general-guidelines)
- [Submission Instructions](#-submission-instructions)

---

## 🗂 Project Overview

This application simulates a real-world library system where:

- **Public users** can browse and view books without logging in
- **Authenticated users** can add, update, and delete books
- A **Node.js Express backend** (`http://localhost:3000`) serves as the API
- **JWT tokens** are used for authentication and auto-attached via an HTTP interceptor
- **RxJS operators** handle data transformation and error recovery

---

## 🛠 Tech Stack

| Technology         | Purpose                                      |
|--------------------|----------------------------------------------|
| Angular (latest)   | Frontend framework                           |
| TypeScript         | Language (strict mode required)              |
| Angular CLI        | Project scaffolding & generation             |
| HttpClientModule   | HTTP requests to the backend API             |
| RxJS               | Reactive data streams and operators          |
| FormsModule        | Two-way data binding for forms               |
| Angular Router     | Client-side navigation and route protection  |
| Node.js + Express  | Local backend API server                     |
| JWT                | Token-based authentication                   |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── book-list/
│   │   │   ├── book-list.component.ts
│   │   │   ├── book-list.component.html
│   │   │   └── book-list.component.css
│   │   ├── book-detail/
│   │   │   ├── book-detail.component.ts
│   │   │   ├── book-detail.component.html
│   │   │   └── book-detail.component.css
│   │   ├── add-book/
│   │   │   ├── add-book.component.ts
│   │   │   ├── add-book.component.html
│   │   │   └── add-book.component.css
│   │   ├── login/
│   │   │   ├── login.component.ts
│   │   │   ├── login.component.html
│   │   │   └── login.component.css
│   │   └── my-books/
│   │       ├── my-books.component.ts
│   │       ├── my-books.component.html
│   │       └── my-books.component.css
│   ├── services/
│   │   ├── book.service.ts
│   │   └── auth.service.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── interceptors/
│   │   └── auth.interceptor.ts
│   ├── models/
│   │   └── book.model.ts
│   ├── app-routing.module.ts
│   ├── app.module.ts
│   └── app.component.ts
└── environments/
    └── environment.ts
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- Angular CLI installed globally

```bash
npm install -g @angular/cli
```

### 1. Start the Backend Server

```bash
cd server
npm install
npm start
# Server runs at http://localhost:3000
```

For development with auto-reload:
```bash
npm run dev
```

### 2. Setup the Angular Project

```bash
# Create project
ng new angular-library-book-manager
cd angular-library-book-manager

# Generate components
ng generate component components/book-list
ng generate component components/book-detail
ng generate component components/add-book
ng generate component components/login
ng generate component components/my-books

# Generate services
ng generate service services/book
ng generate service services/auth

# Generate guard and interceptor
ng generate guard guards/auth
ng generate interceptor interceptors/auth
```

### 3. Run the Angular App

```bash
ng serve
```

Open your browser at `http://localhost:4200`

---

## ✨ Features

### 🌐 Public Features (No login required)
- ✅ View all available books in the library
- ✅ View individual book details
- ✅ Access the login page

### 🔒 Protected Features (Login required)
- ✅ Add new books to the library
- ✅ Update book status (`available` → `reading` → `read`)
- ✅ Delete books from the library
- ✅ View personal reading list

---

## 🗺 Routing

| Route         | Component           | Guard         | Access    |
|---------------|---------------------|---------------|-----------|
| `/`           | Redirect to /books  | None          | Public    |
| `/books`      | BookListComponent   | None          | Public    |
| `/books/:id`  | BookDetailComponent | None          | Public    |
| `/login`      | LoginComponent      | None          | Public    |
| `/add-book`   | AddBookComponent    | **AuthGuard** | Protected |
| `/my-books`   | MyBooksComponent    | **AuthGuard** | Protected |

---

## ⚙️ Services

### `BookService`

Communicates with the backend API. Base URL: `http://localhost:3000`

| Method                 | HTTP Verb | Endpoint     | Auth Required | Purpose            |
|------------------------|-----------|--------------|---------------|--------------------|
| `getBooks()`           | GET       | `/posts`     | No            | Fetch all books    |
| `getBookById(id)`      | GET       | `/posts/:id` | No            | Fetch single book  |
| `addBook(book)`        | POST      | `/posts`     | Yes           | Create a new book  |
| `updateBook(id, book)` | PUT       | `/posts/:id` | Yes           | Update book        |
| `deleteBook(id)`       | DELETE    | `/posts/:id` | Yes           | Remove a book      |

### `AuthService`

Handles login, logout, and token management using `localStorage`.

| Method                      | Return Type       | Purpose                                  |
|-----------------------------|-------------------|------------------------------------------|
| `login(username, password)` | `Observable<any>` | POST to `/auth/login`, store JWT token   |
| `logout()`                  | `Observable<any>` | POST to `/auth/logout`, remove token     |
| `isLoggedIn()`              | `boolean`         | Check if token exists in localStorage   |
| `getToken()`                | `string \| null`  | Retrieve JWT token from localStorage    |

> **Note:** The backend accepts **any username/password** combination for testing.

---

## 📊 Data Models

### `Book` Interface (Angular Model)

```typescript
export interface Book {
  id: number;
  title: string;
  author: string;       // Transformed from userId → "Author 1", "Author 2", etc.
  description: string;  // Mapped from API body field
  status: 'available' | 'reading' | 'read';  // Default: 'available'
}
```

### `ApiPost` Interface (Raw API Response)

```typescript
export interface ApiPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

### Login Request / Response

```typescript
// Request
{ username: string; password: string; }

// Response
{
  message: string;
  token: string;        // JWT token to store in localStorage
  user: { username: string; }
}
```

---

## 🔧 RxJS Operators

Apply the following RxJS operators inside `BookService`:

### `map()` — Transform API Response
Convert the raw `ApiPost` format into the Angular `Book` model:
```typescript
map((posts: ApiPost[]) => posts.map(post => ({
  id: post.id,
  title: post.title,
  author: `Author ${post.userId}`,
  description: post.body,
  status: 'available' as const
})))
```

### `catchError()` — Handle Errors Gracefully
Catch HTTP errors and return user-friendly messages based on status codes.

### `retry()` — Auto-Retry Failed Requests
Automatically retry a failed request **once** before throwing an error:
```typescript
retry(1)
```

### `filter()` *(Optional)*
Filter books by their status inside components:
```typescript
filter((book: Book) => book.status === 'reading')
```

---

## 🔐 Authentication

The app uses a **JWT token** stored in `localStorage`.

**AuthService sample implementation:**

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/auth';
  private tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap(response => {
        if (response.token) {
          localStorage.setItem(this.tokenKey, response.token);
        }
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => localStorage.removeItem(this.tokenKey))
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
```

---

## 🛡 Route Guards

### `AuthGuard` — implements `CanActivate`

- If **authenticated** → allow navigation (return `true`)
- If **not authenticated** → redirect to `/login` with a `returnUrl` query param and block navigation (return `false`)

```typescript
canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
  if (this.authService.isLoggedIn()) {
    return true;
  }
  this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
}
```

After a successful login, redirect the user to `returnUrl` if it was previously set.

---

## 🔁 HTTP Interceptor

### `AuthInterceptor`

Automatically attaches the JWT token to every outgoing HTTP request:

- Retrieves token from `AuthService.getToken()`
- Adds `Authorization: Bearer <token>` header
- Logs the request URL to console for debugging
- Passes the modified request to the next handler

> **Important:** Register in `app.module.ts` providers:
> ```typescript
> { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
> ```

---

## ⚠️ Error Handling

Display user-friendly messages based on HTTP status codes:

| Status Code | Message Displayed                                       |
|-------------|---------------------------------------------------------|
| `0`         | "Network error. Please check your internet connection." |
| `404`       | "Book not found."                                       |
| `500`       | "Server error. Please try again later."                 |
| Other       | Display the actual error message from the response      |

**UI Requirements:**
- Show error messages inline in the component template
- Provide a **"Retry"** button for failed requests
- Show a **loading indicator** during active HTTP requests

---

## 📡 API Reference

**Base URL:** `http://localhost:3000`

### Authentication Endpoints

| Method | Endpoint       | Auth Required | Description                   |
|--------|----------------|---------------|-------------------------------|
| POST   | `/auth/login`  | No            | Login and receive JWT token   |
| POST   | `/auth/logout` | Yes           | Invalidate current token      |
| GET    | `/auth/verify` | Yes           | Check if token is still valid |

### Book Endpoints

| Method | Endpoint     | Auth Required | Description           |
|--------|--------------|---------------|-----------------------|
| GET    | `/posts`     | No            | Get all books         |
| GET    | `/posts/:id` | No            | Get single book by ID |
| POST   | `/posts`     | Yes           | Create a new book     |
| PUT    | `/posts/:id` | Yes           | Full update of book   |
| PATCH  | `/posts/:id` | Yes           | Partial update        |
| DELETE | `/posts/:id` | Yes           | Delete a book         |

### Utility / Testing Endpoints

| Method | Endpoint         | Description                        |
|--------|------------------|------------------------------------|
| GET    | `/error/500`     | Simulate a 500 server error        |
| GET    | `/error/timeout` | Simulate a 30-second timeout       |
| POST   | `/reset`         | Reset all data to initial state    |

### HTTP Status Codes

| Code | Meaning               | Common Cause                        |
|------|-----------------------|-------------------------------------|
| 200  | OK                    | Request succeeded                   |
| 201  | Created               | Resource created successfully       |
| 400  | Bad Request           | Missing required fields             |
| 401  | Unauthorized          | No token provided                   |
| 403  | Forbidden             | Invalid or expired token            |
| 404  | Not Found             | Book or endpoint does not exist     |
| 500  | Internal Server Error | Unexpected server-side error        |

---

## ✅ Testing Checklist

### Without Authentication
- [ ] Can view book list at `/books`
- [ ] Can view individual book details at `/books/:id`
- [ ] Cannot access `/add-book` — redirects to `/login`
- [ ] Cannot access `/my-books` — redirects to `/login`
- [ ] Login page is accessible at `/login`

### After Login
- [ ] Can access all protected routes
- [ ] Can add new books via the form
- [ ] Can update book status (`available` / `reading` / `read`)
- [ ] Can delete books
- [ ] Interceptor adds `Authorization` header to all requests
- [ ] After login, redirects to `returnUrl` if it was set

### Error Handling
- [ ] Network errors display the correct message
- [ ] 404 errors show "Book not found"
- [ ] Failed requests retry once automatically
- [ ] Retry button allows manual retry
- [ ] Loading state is shown during active requests

---

## 📐 General Guidelines

### Technical Requirements
- Use Angular CLI to generate all components, services, guards, and interceptors
- Follow Angular naming conventions and file structure
- Import `HttpClientModule` in `AppModule`
- Import `FormsModule` / `ReactiveFormsModule` as needed
- Use **TypeScript strict mode** with proper typing throughout
- Write clean, readable, and well-commented code

### Styling
- Add basic CSS to make the application presentable
- Use **component-specific CSS files** for scoped styling
- Show clear visual differences between public and protected sections
- Display loading and error states clearly in the UI

### Server Notes
- The backend accepts **any username/password** combination
- All data is stored **in-memory** and resets on server restart
- CORS is enabled for `http://localhost:4200`
- All endpoints simulate a **500ms network delay**
- All requests are logged to the server console with headers

---

## 📦 Submission Instructions

1. Create a new Angular project:
   ```bash
   ng new angular-library-book-manager
   ```
2. Implement all required features, services, guard, and interceptor
3. Ensure the backend server runs correctly alongside the Angular app
4. Test all features including error and edge cases
5. **Zip your project folder**, excluding `node_modules`:
   ```bash
   zip -r angular-library-book-manager.zip angular-library-book-manager/ --exclude "*/node_modules/*"
   ```
6. Submit the `.zip` file as instructed

---

## 🔗 Resources

- [Angular HttpClient Guide](https://angular.io/guide/http)
- [RxJS Operators Documentation](https://rxjs.dev/guide/operators)
- [JWT.io — Token Debugger](https://jwt.io/)
- [Express.js Documentation](https://expressjs.com/)

---

> 💡 **Tip:** Start with `AuthService` and `BookService`, then wire up the interceptor and guard before building components. Getting the data layer right first makes the UI much easier to build.