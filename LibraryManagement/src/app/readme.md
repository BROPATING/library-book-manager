# 📚 Library Management System (LMS)

A modern, enterprise-grade Library Management application built with **Angular 18+**. This system provides a seamless experience for both library members and administrative staff (Librarians) to manage book inventories, track issuances, and handle automated fine calculations with a reactive, state-driven UI.



---

## 🛠 Tech Stack

* **Framework:** Angular (Standalone Components)
* **State Management:** Reactive RXJS (BehaviorSubjects, Observables, and Pipeable Operators)
* **Styling:** CSS3 (Custom Grid/Flexbox, Dynamic Blur Effects, and Transitions)
* **Validation:** Angular Reactive & Template-driven Forms
* **Security:** Role-based Access Control (RBAC) & JWT Authentication flows

---

## 🚀 Key Features

### 👤 User/Member Module
* **Interactive Catalog:** Searchable book directory with category filtering and real-time availability badges.
* **Personal Book Cart:** View currently issued books, track due dates with custom pipes, and manage renewals.
* **Fine Tracking:** Real-time fine calculation based on due dates with integrated payment workflows.

### 🛡 Librarian Module (Admin)
* **User Management:** Administrative dashboard to view profiles and toggle account status (Activate/Deactivate).
* **Inventory Control:** CRUD operations for books via a dynamic, multi-mode Reactive Form (Add/Edit).
* **Global Dashboard:** High-level statistical widgets showing total users, active loans, and overdue items.

---

## 🏗 Architectural Patterns

### 🧬 Component Communication
The project strictly follows the **Smart/Dumb (Container/Presentational) Component Pattern**:
* **Smart Components:** (e.g., `BookList`, `Dashboard`, `BookCart`) Handle API logic, data fetching, and state orchestration.
* **Dumb Components:** (e.g., `BookCard`, `ConfirmDialog`, `LoadingSpinner`) Purely presentational; they receive data via `@Input` and notify parents of actions via `@Output` EventEmitters.



### ⚡ Reactive Data Flow
Data is handled using a **Push-based architecture**. Components subscribe to streams provided by services, ensuring the UI stays synchronized with the backend. We utilize `switchMap` for search optimization and `AsyncPipe` for automatic memory management (unsubscribing).

---

## 📂 Project Structure

| Directory | Description |
| :--- | :--- |
| `src/app/Services/` | Singleton providers for Auth, Books, Users, and Fines. |
| `src/app/Models/` | TypeScript interfaces/models defining the data schema. |
| `src/app/Shared/` | Reusable Directives (Highlight, RoleDir) and Pipes (Overdue, DaysUntil). |
| `src/app/Shared/OtherComponent/` | Global UI utilities like `LoadingSpinner` and `ConfirmDialog`. |
| `src/app/Librarian/` | Admin-specific modules and management dashboards. |

---

## 🔧 Installation & Setup

1.  **Clone the repository:**

2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure Environment:**
    Update your API base URL in `src/app/Services/book-service.ts` (or environment files):
    ```typescript
    private apiUrl = 'http://localhost:3001/api';
    ```
4.  **Run the application:**
    ```bash
    ng serve
    ```

---

## 📝 Documentation Standards

All components and services follow **JSDoc** standards. This allows for rich IntelliSense support within your IDE. 



Example of our documented logic:
```typescript
/**
 * @param {number} bookId - The unique ID of the book.
 * @description Initiates the borrowing workflow and refreshes the catalog.
 */
borrowBook(bookId: number) { 
  // ... logical implementation
}