import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule,
    MatDividerModule, MatProgressSpinnerModule
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  loading = true;
  checkingOut = false;
  message = '';
  messageType = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  get totalAmount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.bookPrice * item.quantity, 0);
  }

  get totalItems(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  updateQuantity(item: CartItem, change: number): void {
    const newQuantity = item.quantity + change;
    if (newQuantity < 1) return;

    this.cartService.updateQuantity(item.id, { bookId: item.bookId, quantity: newQuantity }).subscribe({
      next: () => {
        item.quantity = newQuantity;
      }
    });
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.id).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter(i => i.id !== item.id);
        this.showMessage('Item removed from cart.', 'success');
      }
    });
  }

  checkout(): void {
    this.checkingOut = true;
    this.message = '';

    this.cartService.checkout().subscribe({
      next: () => {
        this.cartItems = [];
        this.showMessage('Order placed successfully! Check your orders page.', 'success');
        this.checkingOut = false;
      },
      error: (err) => {
        this.showMessage(err.error?.message || 'Checkout failed.', 'danger');
        this.checkingOut = false;
      }
    });
  }

  private showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 5000);
  }
}
