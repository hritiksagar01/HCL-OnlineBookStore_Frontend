import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AdminService } from '../../../services/admin.service';
import { BookService } from '../../../services/book.service';
import { BookDto } from '../../../models/book.model';

@Component({
  selector: 'app-admin-book-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatProgressSpinnerModule
  ],
  templateUrl: './admin-book-form.component.html',
  styleUrl: './admin-book-form.component.css'
})
export class AdminBookFormComponent implements OnInit {
  bookDto: BookDto = {
    title: '',
    author: '',
    price: 0,
    description: '',
    coverImageUrl: '',
    category: '',
    stock: 0
  };

  isEditMode = false;
  bookId: number | null = null;
  loading = false;
  saving = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.bookId = Number(id);
      this.loadBook(this.bookId);
    }
  }

  loadBook(id: number): void {
    this.loading = true;
    this.bookService.getById(id).subscribe({
      next: (book) => {
        this.bookDto = {
          title: book.title,
          author: book.author,
          price: book.price,
          description: book.description,
          coverImageUrl: book.coverImageUrl,
          category: book.category,
          stock: book.stock
        };
        this.loading = false;
      },
      error: () => {
        this.router.navigate(['/admin/books']);
      }
    });
  }

  onSubmit(): void {
    this.saving = true;
    this.errorMessage = '';

    const operation = this.isEditMode
      ? this.adminService.updateBook(this.bookId!, this.bookDto)
      : this.adminService.createBook(this.bookDto);

    operation.subscribe({
      next: () => {
        this.router.navigate(['/admin/books']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to save book.';
        this.saving = false;
      }
    });
  }
}
