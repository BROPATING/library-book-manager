import { Component, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { BookService } from '../../../Services/book-service';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms'; // Import these
import { Book } from '../../../Models/book-model';
/**
 * @component BookForm
 * @description A dynamic reactive form component used for both adding new books 
 * and updating existing ones. It utilizes Angular's ReactiveFormsModule for 
 * validation and state management.
 */
@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [ReactiveFormsModule], // Add this to imports
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm implements OnInit, OnChanges {
  private bookService = inject(BookService);
  private router = inject(Router);
  @Input() editBookData: Book | null = null;
  @Output() finished = new EventEmitter<void>();

  isEditMode = false;
  // Initialize the form group with all your fields
  bookForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    author: new FormControl('', [Validators.required]),
    isbn: new FormControl('', [Validators.required]),
    category: new FormControl('', [Validators.required]),
    publisher: new FormControl(''),
    publishedDate: new FormControl('', [Validators.required]),
    position: new FormControl(''),
    totalCopies: new FormControl<number | null>(1, [Validators.required, Validators.min(1)]),
    userId: new FormControl<number | null>(null),
    body: new FormControl('', [Validators.required, Validators.minLength(10)]),
    availableCopies: new FormControl(1),
    issuedCopies: new FormControl(0),
    addedDate: new FormControl(new Date().toISOString().split('T')[0]),
  });

  ngOnInit(): void {
    this.checkAndPatch();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editBookData']) {
      this.checkAndPatch();
    }
  }
  private checkAndPatch() {
    if (this.editBookData) {
      this.isEditMode = true;
      // Use a small timeout to ensure the form is ready
      this.bookForm.patchValue(this.editBookData);
    } else {
      this.isEditMode = false;
      this.bookForm.reset({
        totalCopies: 1,
        availableCopies: 1,
        issuedCopies: 0,
        addedDate: new Date().toISOString().split('T')[0]
      });
    }
  }

  register() {
    if (this.bookForm.valid) {
      const formData = this.bookForm.value;

      if (this.isEditMode && this.editBookData) {
        // --- EDIT LOGIC ---
        // We pass the ID from the original data + the new form values
        this.bookService.updateBook(this.editBookData.id, formData as any).subscribe({
          next: (res) => {
            console.log('Book updated successfully!', res);
            this.finished.emit(); // Close the modal
          },
          error: (err) => console.error('Failed to update book', err)
        });
      } else {
        // --- ADD LOGIC ---
        this.bookService.addBook(formData as any).subscribe({
          next: (res) => {
            console.log('Book registered successfully!', res);
            this.finished.emit(); // Close the modal
          },
          error: (err) => console.error('Failed to add book', err)
        });
      }
    } else {
      this.markFormGroupTouched(this.bookForm);
      console.log("Please fill in the required fields.");
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
    });
  }
}