import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-2ZTQL2BL.js";
import "./chunk-KSL3X2IG.js";
import "./chunk-W4JSGLYX.js";
import "./chunk-FZ3IA2GB.js";
import {
  MatChip,
  MatChipSet,
  MatChipsModule
} from "./chunk-UJ5X6BGM.js";
import {
  BookService
} from "./chunk-6PVBBGL4.js";
import {
  MatFormFieldModule,
  MatInput,
  MatInputModule
} from "./chunk-ATEEZDNL.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MatFormField,
  MatLabel,
  MatPrefix,
  NgControlStatus,
  NgModel
} from "./chunk-ONPOTARA.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-5LW6V73V.js";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardImage,
  MatCardModule
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  CommonModule,
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconModule,
  RouterLink
} from "./chunk-EJDZATAA.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZQXIL4N.js";

// src/app/components/book-list/book-list.component.ts
var _c0 = (a0) => ["/books", a0];
var _forTrack0 = ($index, $item) => $item.id;
function BookListComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    \u0275\u0275property("value", cat_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r1);
  }
}
function BookListComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function BookListComponent_Conditional_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "clear");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Clear ");
    \u0275\u0275elementEnd();
  }
}
function BookListComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "mat-spinner", 15);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading books...");
    \u0275\u0275elementEnd()();
  }
}
function BookListComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon", 16);
    \u0275\u0275text(2, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No books found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "No books matching your criteria.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275listener("click", function BookListComponent_Conditional_26_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearFilters());
    });
    \u0275\u0275text(8, "Show All Books");
    \u0275\u0275elementEnd()();
  }
}
function BookListComponent_Conditional_27_For_4_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25)(1, "mat-icon", 30);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const book_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" In Stock (", book_r5.stock, ")");
  }
}
function BookListComponent_Conditional_27_For_4_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26)(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Out of Stock");
    \u0275\u0275elementEnd();
  }
}
function BookListComponent_Conditional_27_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 20);
    \u0275\u0275element(1, "img", 21);
    \u0275\u0275elementStart(2, "mat-card-content")(3, "h3", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-chip-set")(8, "mat-chip");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 24);
    \u0275\u0275template(11, BookListComponent_Conditional_27_For_4_Conditional_11_Template, 4, 1, "span", 25)(12, BookListComponent_Conditional_27_For_4_Conditional_12_Template, 4, 0, "span", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "mat-card-actions", 27)(14, "span", 28);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "a", 29);
    \u0275\u0275text(17, " View Details ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const book_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", book_r5.coverImageUrl || "https://via.placeholder.com/300x400?text=No+Cover", \u0275\u0275sanitizeUrl)("alt", book_r5.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(book_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("by ", book_r5.author, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(book_r5.category);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(book_r5.stock > 0 ? 11 : 12);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("$", book_r5.price.toFixed(2), "");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c0, book_r5.id));
  }
}
function BookListComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 19);
    \u0275\u0275repeaterCreate(3, BookListComponent_Conditional_27_For_4_Template, 18, 10, "mat-card", 20, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.books.length, " book(s) found");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.books);
  }
}
var BookListComponent = class _BookListComponent {
  bookService;
  books = [];
  categories = [];
  selectedCategory = "";
  searchTerm = "";
  loading = true;
  constructor(bookService) {
    this.bookService = bookService;
  }
  ngOnInit() {
    this.loadBooks();
    this.loadCategories();
  }
  loadBooks() {
    this.loading = true;
    const category = this.selectedCategory || void 0;
    const search = this.searchTerm || void 0;
    this.bookService.getAll(category, search).subscribe({
      next: (books) => {
        this.books = books;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  loadCategories() {
    this.bookService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      }
    });
  }
  onSearch() {
    this.loadBooks();
  }
  onCategoryChange() {
    this.loadBooks();
  }
  clearFilters() {
    this.selectedCategory = "";
    this.searchTerm = "";
    this.loadBooks();
  }
  static \u0275fac = function BookListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookListComponent)(\u0275\u0275directiveInject(BookService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookListComponent, selectors: [["app-book-list"]], decls: 28, vars: 4, consts: [[1, "page-header"], [1, "page-title"], [1, "filters-row"], ["appearance", "outline", 1, "search-field"], ["matPrefix", ""], ["matInput", "", "placeholder", "Search by title or author...", 3, "ngModelChange", "keyup.enter", "ngModel"], ["appearance", "outline", 1, "category-field"], [3, "ngModelChange", "selectionChange", "ngModel"], ["value", ""], [3, "value"], ["mat-raised-button", "", "color", "primary", 1, "search-btn", 3, "click"], ["mat-stroked-button", ""], [1, "loading-container"], [1, "empty-state"], ["mat-stroked-button", "", 3, "click"], ["diameter", "48"], [1, "empty-icon"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "results-count"], [1, "books-grid"], ["appearance", "outlined", 1, "book-card"], ["mat-card-image", "", 1, "book-cover", 3, "src", "alt"], [1, "book-title"], [1, "book-author"], [1, "stock-status"], [1, "in-stock"], [1, "out-of-stock"], [1, "card-actions"], [1, "book-price"], ["mat-stroked-button", "", "color", "primary", 3, "routerLink"], [1, "stock-icon"]], template: function BookListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1)(2, "mat-icon");
      \u0275\u0275text(3, "library_books");
      \u0275\u0275elementEnd();
      \u0275\u0275text(4, " Browse Books ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 2)(6, "mat-form-field", 3)(7, "mat-label");
      \u0275\u0275text(8, "Search books...");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "mat-icon", 4);
      \u0275\u0275text(10, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function BookListComponent_Template_input_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function BookListComponent_Template_input_keyup_enter_11_listener() {
        return ctx.onSearch();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "mat-form-field", 6)(13, "mat-label");
      \u0275\u0275text(14, "Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "mat-select", 7);
      \u0275\u0275twoWayListener("ngModelChange", function BookListComponent_Template_mat_select_ngModelChange_15_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedCategory, $event) || (ctx.selectedCategory = $event);
        return $event;
      });
      \u0275\u0275listener("selectionChange", function BookListComponent_Template_mat_select_selectionChange_15_listener() {
        return ctx.onCategoryChange();
      });
      \u0275\u0275elementStart(16, "mat-option", 8);
      \u0275\u0275text(17, "All Categories");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(18, BookListComponent_For_19_Template, 2, 2, "mat-option", 9, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "button", 10);
      \u0275\u0275listener("click", function BookListComponent_Template_button_click_20_listener() {
        return ctx.onSearch();
      });
      \u0275\u0275elementStart(21, "mat-icon");
      \u0275\u0275text(22, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275text(23, " Search ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(24, BookListComponent_Conditional_24_Template, 4, 0, "button", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(25, BookListComponent_Conditional_25_Template, 4, 0, "div", 12)(26, BookListComponent_Conditional_26_Template, 9, 0, "div", 13)(27, BookListComponent_Conditional_27_Template, 5, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedCategory);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.categories);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.selectedCategory || ctx.searchTerm ? 24 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 25 : ctx.books.length === 0 ? 26 : 27);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    RouterLink,
    MatCardModule,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardImage,
    MatButtonModule,
    MatAnchor,
    MatButton,
    MatIconModule,
    MatIcon,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInputModule,
    MatInput,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatChipsModule,
    MatChip,
    MatChipSet,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n  color: #333;\n}\n.filters-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.search-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 250px;\n}\n.category-field[_ngcontent-%COMP%] {\n  min-width: 200px;\n}\n.search-btn[_ngcontent-%COMP%] {\n  height: 56px;\n}\n.results-count[_ngcontent-%COMP%] {\n  color: #666;\n  margin-bottom: 16px;\n}\n.books-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 24px;\n}\n.book-card[_ngcontent-%COMP%] {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.book-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;\n}\n.book-cover[_ngcontent-%COMP%] {\n  height: 260px;\n  object-fit: cover;\n}\n.book-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 8px 0 4px;\n  line-height: 1.3;\n}\n.book-author[_ngcontent-%COMP%] {\n  color: #666;\n  font-size: 0.875rem;\n  margin-bottom: 8px;\n}\n.stock-status[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 0.8rem;\n}\n.stock-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  vertical-align: text-bottom;\n}\n.in-stock[_ngcontent-%COMP%] {\n  color: #4caf50;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.out-of-stock[_ngcontent-%COMP%] {\n  color: #f44336;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 16px 16px !important;\n}\n.book-price[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #3f51b5;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 64px 0;\n  gap: 16px;\n  color: #666;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=book-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookListComponent, [{
    type: Component,
    args: [{ selector: "app-book-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatChipsModule,
      MatProgressSpinnerModule
    ], template: `<div class="page-header">\r
  <h2 class="page-title">\r
    <mat-icon>library_books</mat-icon>\r
    Browse Books\r
  </h2>\r
\r
  <!-- Filters -->\r
  <div class="filters-row">\r
    <mat-form-field appearance="outline" class="search-field">\r
      <mat-label>Search books...</mat-label>\r
      <mat-icon matPrefix>search</mat-icon>\r
      <input matInput [(ngModel)]="searchTerm" (keyup.enter)="onSearch()" placeholder="Search by title or author..." />\r
    </mat-form-field>\r
\r
    <mat-form-field appearance="outline" class="category-field">\r
      <mat-label>Category</mat-label>\r
      <mat-select [(ngModel)]="selectedCategory" (selectionChange)="onCategoryChange()">\r
        <mat-option value="">All Categories</mat-option>\r
        @for (cat of categories; track cat) {\r
          <mat-option [value]="cat">{{ cat }}</mat-option>\r
        }\r
      </mat-select>\r
    </mat-form-field>\r
\r
    <button mat-raised-button color="primary" (click)="onSearch()" class="search-btn">\r
      <mat-icon>search</mat-icon> Search\r
    </button>\r
\r
    @if (selectedCategory || searchTerm) {\r
      <button mat-stroked-button (click)="clearFilters()">\r
        <mat-icon>clear</mat-icon> Clear\r
      </button>\r
    }\r
  </div>\r
</div>\r
\r
@if (loading) {\r
  <div class="loading-container">\r
    <mat-spinner diameter="48"></mat-spinner>\r
    <p>Loading books...</p>\r
  </div>\r
} @else if (books.length === 0) {\r
  <div class="empty-state">\r
    <mat-icon class="empty-icon">search_off</mat-icon>\r
    <h3>No books found</h3>\r
    <p>No books matching your criteria.</p>\r
    <button mat-raised-button color="primary" (click)="clearFilters()">Show All Books</button>\r
  </div>\r
} @else {\r
  <p class="results-count">{{ books.length }} book(s) found</p>\r
  <div class="books-grid">\r
    @for (book of books; track book.id) {\r
      <mat-card class="book-card" appearance="outlined">\r
        <img\r
          mat-card-image\r
          [src]="book.coverImageUrl || 'https://via.placeholder.com/300x400?text=No+Cover'"\r
          class="book-cover"\r
          [alt]="book.title"\r
        />\r
        <mat-card-content>\r
          <h3 class="book-title">{{ book.title }}</h3>\r
          <p class="book-author">by {{ book.author }}</p>\r
          <mat-chip-set>\r
            <mat-chip>{{ book.category }}</mat-chip>\r
          </mat-chip-set>\r
          <div class="stock-status">\r
            @if (book.stock > 0) {\r
              <span class="in-stock"><mat-icon class="stock-icon">check_circle</mat-icon> In Stock ({{ book.stock }})</span>\r
            } @else {\r
              <span class="out-of-stock"><mat-icon class="stock-icon">cancel</mat-icon> Out of Stock</span>\r
            }\r
          </div>\r
        </mat-card-content>\r
        <mat-card-actions class="card-actions">\r
          <span class="book-price">\${{ book.price.toFixed(2) }}</span>\r
          <a mat-stroked-button color="primary" [routerLink]="['/books', book.id]">\r
            View Details\r
          </a>\r
        </mat-card-actions>\r
      </mat-card>\r
    }\r
  </div>\r
}\r
`, styles: ["/* src/app/components/book-list/book-list.component.css */\n.page-header {\n  margin-bottom: 24px;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n  color: #333;\n}\n.filters-row {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.search-field {\n  flex: 1;\n  min-width: 250px;\n}\n.category-field {\n  min-width: 200px;\n}\n.search-btn {\n  height: 56px;\n}\n.results-count {\n  color: #666;\n  margin-bottom: 16px;\n}\n.books-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 24px;\n}\n.book-card {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.book-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;\n}\n.book-cover {\n  height: 260px;\n  object-fit: cover;\n}\n.book-title {\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 8px 0 4px;\n  line-height: 1.3;\n}\n.book-author {\n  color: #666;\n  font-size: 0.875rem;\n  margin-bottom: 8px;\n}\n.stock-status {\n  margin-top: 8px;\n  font-size: 0.8rem;\n}\n.stock-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  vertical-align: text-bottom;\n}\n.in-stock {\n  color: #4caf50;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.out-of-stock {\n  color: #f44336;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.card-actions {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 16px 16px !important;\n}\n.book-price {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #3f51b5;\n}\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 64px 0;\n  gap: 16px;\n  color: #666;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=book-list.component.css.map */\n"] }]
  }], () => [{ type: BookService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookListComponent, { className: "BookListComponent", filePath: "src/app/components/book-list/book-list.component.ts", lineNumber: 28 });
})();
export {
  BookListComponent
};
//# sourceMappingURL=chunk-463ODTCH.js.map
