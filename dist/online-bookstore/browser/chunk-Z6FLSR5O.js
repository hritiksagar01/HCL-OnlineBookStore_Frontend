import {
  environment
} from "./chunk-ZUYXF3FS.js";
import {
  HttpClient
} from "./chunk-EJDZATAA.js";
import {
  BehaviorSubject,
  Injectable,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZQXIL4N.js";

// src/app/services/cart.service.ts
var CartService = class _CartService {
  http;
  apiUrl = `${environment.apiUrl}/Cart`;
  cartCountSubject = new BehaviorSubject(0);
  cartCount$ = this.cartCountSubject.asObservable();
  constructor(http) {
    this.http = http;
  }
  getCart() {
    return this.http.get(this.apiUrl).pipe(tap((items) => this.cartCountSubject.next(items.reduce((sum, i) => sum + i.quantity, 0))));
  }
  addToCart(dto) {
    return this.http.post(this.apiUrl, dto).pipe(tap(() => this.refreshCartCount()));
  }
  updateQuantity(id, dto) {
    return this.http.put(`${this.apiUrl}/${id}`, dto).pipe(tap(() => this.refreshCartCount()));
  }
  removeFromCart(id) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => this.refreshCartCount()));
  }
  checkout() {
    return this.http.post(`${this.apiUrl}/checkout`, {}).pipe(tap(() => this.cartCountSubject.next(0)));
  }
  getOrders() {
    return this.http.get(`${this.apiUrl}/orders`);
  }
  refreshCartCount() {
    this.http.get(this.apiUrl).subscribe((items) => {
      this.cartCountSubject.next(items.reduce((sum, i) => sum + i.quantity, 0));
    });
  }
  resetCartCount() {
    this.cartCountSubject.next(0);
  }
  static \u0275fac = function CartService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  CartService
};
//# sourceMappingURL=chunk-Z6FLSR5O.js.map
