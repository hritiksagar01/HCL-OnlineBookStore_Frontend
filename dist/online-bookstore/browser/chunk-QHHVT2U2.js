import {
  MatDivider,
  MatDividerModule
} from "./chunk-TUIIT6VR.js";
import {
  CartService
} from "./chunk-Z6FLSR5O.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-5LW6V73V.js";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  CommonModule,
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconButton,
  MatIconModule,
  RouterLink
} from "./chunk-EJDZATAA.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZQXIL4N.js";

// src/app/components/cart/cart.component.ts
var _c0 = (a0) => ["/books", a0];
var _forTrack0 = ($index, $item) => $item.id;
function CartComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 6);
    \u0275\u0275listener("click", function CartComponent_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.message = "");
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("success", ctx_r1.messageType === "success")("error", ctx_r1.messageType === "danger");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.messageType === "success" ? "check_circle" : "error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.message, " ");
  }
}
function CartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "mat-spinner", 7);
    \u0275\u0275elementEnd();
  }
}
function CartComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-icon", 8);
    \u0275\u0275text(2, "remove_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Your cart is empty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Browse our collection and add some books!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 9)(8, "mat-icon");
    \u0275\u0275text(9, "library_books");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " Browse Books ");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_7_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 11)(1, "mat-card-content", 17);
    \u0275\u0275element(2, "img", 18);
    \u0275\u0275elementStart(3, "div", 19)(4, "a", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 22)(9, "button", 23);
    \u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_9_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateQuantity(item_r5, -1));
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 24);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 25);
    \u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_14_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateQuantity(item_r5, 1));
    });
    \u0275\u0275elementStart(15, "mat-icon");
    \u0275\u0275text(16, "add");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "span", 26);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 27);
    \u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_19_listener() {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeItem(item_r5));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", item_r5.bookCoverImageUrl || "https://via.placeholder.com/100x130?text=No+Cover", \u0275\u0275sanitizeUrl)("alt", item_r5.bookTitle);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c0, item_r5.bookId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5.bookTitle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", item_r5.bookPrice.toFixed(2), " each");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", item_r5.quantity <= 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r5.quantity);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("$", (item_r5.bookPrice * item_r5.quantity).toFixed(2), "");
  }
}
function CartComponent_Conditional_7_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 28);
    \u0275\u0275text(1, " Processing... ");
  }
}
function CartComponent_Conditional_7_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Checkout ");
    \u0275\u0275elementContainerEnd();
  }
}
function CartComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 10);
    \u0275\u0275repeaterCreate(2, CartComponent_Conditional_7_For_3_Template, 22, 10, "mat-card", 11, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-card", 12)(5, "mat-card-header")(6, "mat-card-title");
    \u0275\u0275text(7, "Order Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-card-content")(9, "div", 13)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(14, "mat-divider");
    \u0275\u0275elementStart(15, "div", 14)(16, "span");
    \u0275\u0275text(17, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 15);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 16);
    \u0275\u0275listener("click", function CartComponent_Conditional_7_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.checkout());
    });
    \u0275\u0275template(21, CartComponent_Conditional_7_Conditional_21_Template, 2, 0)(22, CartComponent_Conditional_7_Conditional_22_Template, 4, 0, "ng-container");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.cartItems);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("Items (", ctx_r1.totalItems, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", ctx_r1.totalAmount.toFixed(2), "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("$", ctx_r1.totalAmount.toFixed(2), "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.checkingOut);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.checkingOut ? 21 : 22);
  }
}
var CartComponent = class _CartComponent {
  cartService;
  cartItems = [];
  loading = true;
  checkingOut = false;
  message = "";
  messageType = "";
  constructor(cartService) {
    this.cartService = cartService;
  }
  ngOnInit() {
    this.loadCart();
  }
  loadCart() {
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
  get totalAmount() {
    return this.cartItems.reduce((sum, item) => sum + item.bookPrice * item.quantity, 0);
  }
  get totalItems() {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }
  updateQuantity(item, change) {
    const newQuantity = item.quantity + change;
    if (newQuantity < 1)
      return;
    this.cartService.updateQuantity(item.id, { bookId: item.bookId, quantity: newQuantity }).subscribe({
      next: () => {
        item.quantity = newQuantity;
      }
    });
  }
  removeItem(item) {
    this.cartService.removeFromCart(item.id).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter((i) => i.id !== item.id);
        this.showMessage("Item removed from cart.", "success");
      }
    });
  }
  checkout() {
    this.checkingOut = true;
    this.message = "";
    this.cartService.checkout().subscribe({
      next: () => {
        this.cartItems = [];
        this.showMessage("Order placed successfully! Check your orders page.", "success");
        this.checkingOut = false;
      },
      error: (err) => {
        this.showMessage(err.error?.message || "Checkout failed.", "danger");
        this.checkingOut = false;
      }
    });
  }
  showMessage(msg, type) {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = "", 5e3);
  }
  static \u0275fac = function CartComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartComponent)(\u0275\u0275directiveInject(CartService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], decls: 8, vars: 2, consts: [[1, "page-title"], [1, "message-banner", 3, "success", "error"], [1, "loading-container"], [1, "empty-state"], [1, "cart-layout"], [1, "message-banner"], ["mat-icon-button", "", 1, "close-btn", 3, "click"], ["diameter", "48"], [1, "empty-icon"], ["mat-raised-button", "", "color", "primary", "routerLink", "/books"], [1, "cart-items"], ["appearance", "outlined", 1, "cart-item-card"], [1, "summary-card"], [1, "summary-row"], [1, "summary-row", "total"], [1, "total-price"], ["mat-raised-button", "", "color", "primary", 1, "checkout-btn", 3, "click", "disabled"], [1, "item-row"], [1, "item-image", 3, "src", "alt"], [1, "item-info"], [1, "item-title", 3, "routerLink"], [1, "item-price"], [1, "qty-control"], ["mat-icon-button", "", 3, "click", "disabled"], [1, "qty-value"], ["mat-icon-button", "", 3, "click"], [1, "item-total"], ["mat-icon-button", "", "color", "warn", 3, "click"], ["diameter", "20", 1, "inline-spinner"]], template: function CartComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0)(1, "mat-icon");
      \u0275\u0275text(2, "shopping_cart");
      \u0275\u0275elementEnd();
      \u0275\u0275text(3, " Shopping Cart");
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, CartComponent_Conditional_4_Template, 7, 6, "div", 1)(5, CartComponent_Conditional_5_Template, 2, 0, "div", 2)(6, CartComponent_Conditional_6_Template, 11, 0, "div", 3)(7, CartComponent_Conditional_7_Template, 23, 5, "div", 4);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.message ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 5 : ctx.cartItems.length === 0 ? 6 : 7);
    }
  }, dependencies: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatButtonModule,
    MatAnchor,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatDividerModule,
    MatDivider,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.cart-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 32px;\n  align-items: start;\n}\n.cart-item-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  border-radius: 12px !important;\n}\n.item-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 16px !important;\n}\n.item-image[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 100px;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.item-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.item-title[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  color: #333;\n  text-decoration: none;\n  margin-bottom: 4px;\n}\n.item-title[_ngcontent-%COMP%]:hover {\n  color: #3f51b5;\n}\n.item-price[_ngcontent-%COMP%] {\n  color: #666;\n  font-size: 0.875rem;\n}\n.qty-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}\n.qty-value[_ngcontent-%COMP%] {\n  padding: 0 12px;\n  font-weight: 600;\n  min-width: 40px;\n  text-align: center;\n}\n.item-total[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 1.1rem;\n  color: #3f51b5;\n  min-width: 80px;\n  text-align: right;\n}\n.summary-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  position: sticky;\n  top: 80px;\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 0;\n}\n.summary-row.total[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n}\n.total-price[_ngcontent-%COMP%] {\n  color: #3f51b5;\n}\n.checkout-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 48px;\n  border-radius: 24px !important;\n  margin-top: 16px;\n  font-size: 1rem;\n}\n.inline-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-right: 8px;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n.message-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n}\n.message-banner.success[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n}\n.close-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media (max-width: 768px) {\n  .cart-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .item-row[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartComponent, [{
    type: Component,
    args: [{ selector: "app-cart", standalone: true, imports: [
      CommonModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `<h2 class="page-title"><mat-icon>shopping_cart</mat-icon> Shopping Cart</h2>\r
\r
@if (message) {\r
  <div class="message-banner" [class.success]="messageType === 'success'" [class.error]="messageType === 'danger'">\r
    <mat-icon>{{ messageType === 'success' ? 'check_circle' : 'error' }}</mat-icon>\r
    {{ message }}\r
    <button mat-icon-button (click)="message = ''" class="close-btn">\r
      <mat-icon>close</mat-icon>\r
    </button>\r
  </div>\r
}\r
\r
@if (loading) {\r
  <div class="loading-container">\r
    <mat-spinner diameter="48"></mat-spinner>\r
  </div>\r
} @else if (cartItems.length === 0) {\r
  <div class="empty-state">\r
    <mat-icon class="empty-icon">remove_shopping_cart</mat-icon>\r
    <h3>Your cart is empty</h3>\r
    <p>Browse our collection and add some books!</p>\r
    <a mat-raised-button color="primary" routerLink="/books">\r
      <mat-icon>library_books</mat-icon> Browse Books\r
    </a>\r
  </div>\r
} @else {\r
  <div class="cart-layout">\r
    <!-- Cart Items -->\r
    <div class="cart-items">\r
      @for (item of cartItems; track item.id) {\r
        <mat-card class="cart-item-card" appearance="outlined">\r
          <mat-card-content class="item-row">\r
            <img\r
              [src]="item.bookCoverImageUrl || 'https://via.placeholder.com/100x130?text=No+Cover'"\r
              class="item-image"\r
              [alt]="item.bookTitle"\r
            />\r
            <div class="item-info">\r
              <a [routerLink]="['/books', item.bookId]" class="item-title">{{ item.bookTitle }}</a>\r
              <span class="item-price">\${{ item.bookPrice.toFixed(2) }} each</span>\r
            </div>\r
            <div class="qty-control">\r
              <button mat-icon-button (click)="updateQuantity(item, -1)" [disabled]="item.quantity <= 1">\r
                <mat-icon>remove</mat-icon>\r
              </button>\r
              <span class="qty-value">{{ item.quantity }}</span>\r
              <button mat-icon-button (click)="updateQuantity(item, 1)">\r
                <mat-icon>add</mat-icon>\r
              </button>\r
            </div>\r
            <span class="item-total">\${{ (item.bookPrice * item.quantity).toFixed(2) }}</span>\r
            <button mat-icon-button color="warn" (click)="removeItem(item)">\r
              <mat-icon>delete</mat-icon>\r
            </button>\r
          </mat-card-content>\r
        </mat-card>\r
      }\r
    </div>\r
\r
    <!-- Order Summary -->\r
    <mat-card class="summary-card">\r
      <mat-card-header>\r
        <mat-card-title>Order Summary</mat-card-title>\r
      </mat-card-header>\r
      <mat-card-content>\r
        <div class="summary-row">\r
          <span>Items ({{ totalItems }})</span>\r
          <span>\${{ totalAmount.toFixed(2) }}</span>\r
        </div>\r
        <mat-divider></mat-divider>\r
        <div class="summary-row total">\r
          <span>Total</span>\r
          <span class="total-price">\${{ totalAmount.toFixed(2) }}</span>\r
        </div>\r
        <button mat-raised-button color="primary" class="checkout-btn" (click)="checkout()" [disabled]="checkingOut">\r
          @if (checkingOut) {\r
            <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
            Processing...\r
          } @else {\r
            <ng-container>\r
              <mat-icon>credit_card</mat-icon>\r
              Checkout\r
            </ng-container>\r
          }\r
        </button>\r
      </mat-card-content>\r
    </mat-card>\r
  </div>\r
}\r
`, styles: ["/* src/app/components/cart/cart.component.css */\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.cart-layout {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 32px;\n  align-items: start;\n}\n.cart-item-card {\n  margin-bottom: 16px;\n  border-radius: 12px !important;\n}\n.item-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 16px !important;\n}\n.item-image {\n  width: 80px;\n  height: 100px;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.item-info {\n  flex: 1;\n}\n.item-title {\n  display: block;\n  font-weight: 600;\n  color: #333;\n  text-decoration: none;\n  margin-bottom: 4px;\n}\n.item-title:hover {\n  color: #3f51b5;\n}\n.item-price {\n  color: #666;\n  font-size: 0.875rem;\n}\n.qty-control {\n  display: flex;\n  align-items: center;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}\n.qty-value {\n  padding: 0 12px;\n  font-weight: 600;\n  min-width: 40px;\n  text-align: center;\n}\n.item-total {\n  font-weight: 700;\n  font-size: 1.1rem;\n  color: #3f51b5;\n  min-width: 80px;\n  text-align: right;\n}\n.summary-card {\n  border-radius: 16px !important;\n  position: sticky;\n  top: 80px;\n}\n.summary-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 12px 0;\n}\n.summary-row.total {\n  font-size: 1.25rem;\n  font-weight: 700;\n}\n.total-price {\n  color: #3f51b5;\n}\n.checkout-btn {\n  width: 100%;\n  height: 48px;\n  border-radius: 24px !important;\n  margin-top: 16px;\n  font-size: 1rem;\n}\n.inline-spinner {\n  display: inline-block;\n  margin-right: 8px;\n}\n.loading-container {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n.message-banner {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n}\n.message-banner.success {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error {\n  background: #fdecea;\n  color: #d32f2f;\n}\n.close-btn {\n  margin-left: auto;\n}\n@media (max-width: 768px) {\n  .cart-layout {\n    grid-template-columns: 1fr;\n  }\n  .item-row {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */\n"] }]
  }], () => [{ type: CartService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src/app/components/cart/cart.component.ts", lineNumber: 23 });
})();
export {
  CartComponent
};
//# sourceMappingURL=chunk-QHHVT2U2.js.map
