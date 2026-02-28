import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CartItem, CartItemDto } from '../models/cart.model';
import { Order } from '../models/order.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/Cart`;
  private cartCountSubject = new BehaviorSubject<number>(0);
  public cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.apiUrl).pipe(
      tap(items => this.cartCountSubject.next(items.reduce((sum, i) => sum + i.quantity, 0)))
    );
  }

  addToCart(dto: CartItemDto): Observable<CartItem> {
    return this.http.post<CartItem>(this.apiUrl, dto).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  updateQuantity(id: number, dto: CartItemDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, dto).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  removeFromCart(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  checkout(): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/checkout`, {}).pipe(
      tap(() => this.cartCountSubject.next(0))
    );
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/orders`);
  }

  refreshCartCount(): void {
    this.http.get<CartItem[]>(this.apiUrl).subscribe(items => {
      this.cartCountSubject.next(items.reduce((sum, i) => sum + i.quantity, 0));
    });
  }

  resetCartCount(): void {
    this.cartCountSubject.next(0);
  }
}
