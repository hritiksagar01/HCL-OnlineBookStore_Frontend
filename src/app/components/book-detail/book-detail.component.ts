import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';
import { ReviewService } from '../../services/review.service';
import { AuthService } from '../../services/auth.service';
import { Book } from '../../models/book.model';
import { Review, ReviewDto } from '../../models/review.model';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule,
    MatChipsModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatDividerModule, MatProgressSpinnerModule
  ],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent implements OnInit {
  book: Book | null = null;
  reviews: Review[] = [];
  loading = true;
  quantity = 1;
  addingToCart = false;
  cartMessage = '';

  // Review form
  newReview: ReviewDto = { bookId: 0, rating: 5, comment: '' };
  submittingReview = false;
  reviewError = '';
  reviewSuccess = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private cartService: CartService,
    private reviewService: ReviewService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/books']);
      return;
    }

    this.loadBook(id);
    this.loadReviews(id);
  }

  loadBook(id: number): void {
    this.bookService.getById(id).subscribe({
      next: (book) => {
        this.book = book;
        this.newReview.bookId = book.id;
        this.loading = false;
      },
      error: () => {
        this.router.navigate(['/books']);
      }
    });
  }

  loadReviews(bookId: number): void {
    this.reviewService.getByBookId(bookId).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
      }
    });
  }

  addToCart(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.book) return;

    this.addingToCart = true;
    this.cartMessage = '';

    this.cartService.addToCart({ bookId: this.book.id, quantity: this.quantity }).subscribe({
      next: () => {
        this.cartMessage = 'Added to cart successfully!';
        this.addingToCart = false;
        setTimeout(() => this.cartMessage = '', 3000);
      },
      error: () => {
        this.cartMessage = 'Failed to add to cart.';
        this.addingToCart = false;
      }
    });
  }

  submitReview(): void {
    this.submittingReview = true;
    this.reviewError = '';
    this.reviewSuccess = '';

    this.reviewService.create(this.newReview).subscribe({
      next: () => {
        this.reviewSuccess = 'Review submitted successfully!';
        this.newReview.comment = '';
        this.newReview.rating = 5;
        this.submittingReview = false;
        this.loadReviews(this.book!.id);
      },
      error: (err) => {
        this.reviewError = err.error?.message || 'Failed to submit review.';
        this.submittingReview = false;
      }
    });
  }

  Math = Math;

  getStarArray(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }

  getEmptyStarArray(rating: number): number[] {
    return Array(5 - Math.round(rating)).fill(0);
  }

  get averageRating(): number {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / this.reviews.length) * 10) / 10;
  }

  get roundedAvgRating(): number {
    return Math.round(this.averageRating);
  }
}
