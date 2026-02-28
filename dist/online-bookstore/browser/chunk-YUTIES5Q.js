import {
  AdminService
} from "./chunk-RI2EFSHR.js";
import {
  MatChip,
  MatChipSet,
  MatChipsModule
} from "./chunk-UJ5X6BGM.js";
import {
  BookService
} from "./chunk-6PVBBGL4.js";
import "./chunk-ONPOTARA.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-5LW6V73V.js";
import {
  MatCard,
  MatCardModule
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  CommonModule,
  MatAnchor,
  MatButtonModule,
  MatIcon,
  MatIconAnchor,
  MatIconButton,
  MatIconModule,
  RouterLink
} from "./chunk-EJDZATAA.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZQXIL4N.js";

// src/app/components/admin/admin-books/admin-books.component.ts
var _c0 = (a0) => ["/admin/books/edit", a0];
var _forTrack0 = ($index, $item) => $item.id;
function AdminBooksComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 10);
    \u0275\u0275listener("click", function AdminBooksComponent_Conditional_14_Template_button_click_4_listener() {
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
function AdminBooksComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function AdminBooksComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "mat-icon", 12);
    \u0275\u0275text(2, "inbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "No books in the catalog yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 4);
    \u0275\u0275text(6, "Add Your First Book");
    \u0275\u0275elementEnd()();
  }
}
function AdminBooksComponent_Conditional_17_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275element(4, "img", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 18);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 19)(10, "mat-chip-set")(11, "mat-chip");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "span", 20);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 21)(16, "mat-chip-set")(17, "mat-chip", 26);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "span", 22)(20, "a", 27)(21, "mat-icon");
    \u0275\u0275text(22, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 28);
    \u0275\u0275listener("click", function AdminBooksComponent_Conditional_17_For_20_Template_button_click_23_listener() {
      const book_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteBook(book_r4));
    });
    \u0275\u0275elementStart(24, "mat-icon");
    \u0275\u0275text(25, "delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const book_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(book_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", book_r4.coverImageUrl || "https://via.placeholder.com/50x65?text=N/A", \u0275\u0275sanitizeUrl)("alt", book_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(book_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(book_r4.author);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(book_r4.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", book_r4.price.toFixed(2), "");
    \u0275\u0275advance(3);
    \u0275\u0275classMap(book_r4.stock > 0 ? "stock-ok" : "stock-out");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(book_r4.stock);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(11, _c0, book_r4.id));
  }
}
function AdminBooksComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 8)(1, "div", 13)(2, "div", 14)(3, "span", 15);
    \u0275\u0275text(4, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275text(6, "Cover");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 17);
    \u0275\u0275text(8, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 18);
    \u0275\u0275text(10, "Author");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 19);
    \u0275\u0275text(12, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 20);
    \u0275\u0275text(14, "Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 21);
    \u0275\u0275text(16, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 22);
    \u0275\u0275text(18, "Actions");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(19, AdminBooksComponent_Conditional_17_For_20_Template, 26, 13, "div", 23, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.books);
  }
}
var AdminBooksComponent = class _AdminBooksComponent {
  bookService;
  adminService;
  books = [];
  loading = true;
  message = "";
  messageType = "";
  constructor(bookService, adminService) {
    this.bookService = bookService;
    this.adminService = adminService;
  }
  ngOnInit() {
    this.loadBooks();
  }
  loadBooks() {
    this.loading = true;
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.books = books;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  deleteBook(book) {
    if (!confirm(`Are you sure you want to delete "${book.title}"?`))
      return;
    this.adminService.deleteBook(book.id).subscribe({
      next: () => {
        this.books = this.books.filter((b) => b.id !== book.id);
        this.showMessage(`"${book.title}" deleted successfully.`, "success");
      },
      error: () => {
        this.showMessage("Failed to delete book.", "danger");
      }
    });
  }
  showMessage(msg, type) {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = "", 4e3);
  }
  static \u0275fac = function AdminBooksComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBooksComponent)(\u0275\u0275directiveInject(BookService), \u0275\u0275directiveInject(AdminService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBooksComponent, selectors: [["app-admin-books"]], decls: 18, vars: 2, consts: [[1, "page-header"], [1, "page-title"], [1, "header-actions"], ["mat-stroked-button", "", "routerLink", "/admin"], ["mat-raised-button", "", "color", "primary", "routerLink", "/admin/books/new"], [1, "message-banner", 3, "success", "error"], [1, "loading-container"], [1, "empty-state"], ["appearance", "outlined", 1, "table-card"], [1, "message-banner"], ["mat-icon-button", "", 3, "click"], ["diameter", "48"], [1, "empty-icon"], [1, "table-container"], [1, "table-header-row"], [1, "col-id"], [1, "col-cover"], [1, "col-title"], [1, "col-author"], [1, "col-category"], [1, "col-price"], [1, "col-stock"], [1, "col-actions"], [1, "table-data-row"], [1, "cover-thumb", 3, "src", "alt"], [1, "col-title", "fw-bold"], ["highlighted", ""], ["mat-icon-button", "", "color", "primary", "title", "Edit", 3, "routerLink"], ["mat-icon-button", "", "color", "warn", "title", "Delete", 3, "click"]], template: function AdminBooksComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1)(2, "mat-icon");
      \u0275\u0275text(3, "auto_stories");
      \u0275\u0275elementEnd();
      \u0275\u0275text(4, " Manage Books");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 2)(6, "a", 3)(7, "mat-icon");
      \u0275\u0275text(8, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(9, " Dashboard ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "a", 4)(11, "mat-icon");
      \u0275\u0275text(12, "add_circle");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Add New Book ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, AdminBooksComponent_Conditional_14_Template, 7, 6, "div", 5)(15, AdminBooksComponent_Conditional_15_Template, 2, 0, "div", 6)(16, AdminBooksComponent_Conditional_16_Template, 7, 0, "div", 7)(17, AdminBooksComponent_Conditional_17_Template, 21, 0, "mat-card", 8);
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.message ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 15 : ctx.books.length === 0 ? 16 : 17);
    }
  }, dependencies: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatCard,
    MatButtonModule,
    MatAnchor,
    MatIconAnchor,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatChipsModule,
    MatChip,
    MatChipSet,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #333;\n  margin: 0;\n}\n.header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.table-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.table-header-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 60px 70px 2fr 1.5fr 1fr 80px 80px 100px;\n  padding: 14px 16px;\n  background: #3f51b5;\n  color: white;\n  font-weight: 600;\n  font-size: 0.875rem;\n  gap: 8px;\n  align-items: center;\n}\n.table-data-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 60px 70px 2fr 1.5fr 1fr 80px 80px 100px;\n  padding: 12px 16px;\n  gap: 8px;\n  align-items: center;\n  border-bottom: 1px solid #eee;\n  transition: background 0.15s;\n}\n.table-data-row[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n}\n.cover-thumb[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 65px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.fw-bold[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.message-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n}\n.message-banner.success[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=admin-books.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBooksComponent, [{
    type: Component,
    args: [{ selector: "app-admin-books", standalone: true, imports: [
      CommonModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatChipsModule,
      MatProgressSpinnerModule
    ], template: `<div class="page-header">\r
  <h2 class="page-title"><mat-icon>auto_stories</mat-icon> Manage Books</h2>\r
  <div class="header-actions">\r
    <a mat-stroked-button routerLink="/admin">\r
      <mat-icon>arrow_back</mat-icon> Dashboard\r
    </a>\r
    <a mat-raised-button color="primary" routerLink="/admin/books/new">\r
      <mat-icon>add_circle</mat-icon> Add New Book\r
    </a>\r
  </div>\r
</div>\r
\r
@if (message) {\r
  <div class="message-banner" [class.success]="messageType === 'success'" [class.error]="messageType === 'danger'">\r
    <mat-icon>{{ messageType === 'success' ? 'check_circle' : 'error' }}</mat-icon>\r
    {{ message }}\r
    <button mat-icon-button (click)="message = ''"><mat-icon>close</mat-icon></button>\r
  </div>\r
}\r
\r
@if (loading) {\r
  <div class="loading-container">\r
    <mat-spinner diameter="48"></mat-spinner>\r
  </div>\r
} @else if (books.length === 0) {\r
  <div class="empty-state">\r
    <mat-icon class="empty-icon">inbox</mat-icon>\r
    <p>No books in the catalog yet.</p>\r
    <a mat-raised-button color="primary" routerLink="/admin/books/new">Add Your First Book</a>\r
  </div>\r
} @else {\r
  <mat-card appearance="outlined" class="table-card">\r
    <div class="table-container">\r
      <div class="table-header-row">\r
        <span class="col-id">ID</span>\r
        <span class="col-cover">Cover</span>\r
        <span class="col-title">Title</span>\r
        <span class="col-author">Author</span>\r
        <span class="col-category">Category</span>\r
        <span class="col-price">Price</span>\r
        <span class="col-stock">Stock</span>\r
        <span class="col-actions">Actions</span>\r
      </div>\r
      @for (book of books; track book.id) {\r
        <div class="table-data-row">\r
          <span class="col-id">{{ book.id }}</span>\r
          <span class="col-cover">\r
            <img [src]="book.coverImageUrl || 'https://via.placeholder.com/50x65?text=N/A'" [alt]="book.title" class="cover-thumb" />\r
          </span>\r
          <span class="col-title fw-bold">{{ book.title }}</span>\r
          <span class="col-author">{{ book.author }}</span>\r
          <span class="col-category">\r
            <mat-chip-set><mat-chip>{{ book.category }}</mat-chip></mat-chip-set>\r
          </span>\r
          <span class="col-price">\${{ book.price.toFixed(2) }}</span>\r
          <span class="col-stock">\r
            <mat-chip-set>\r
              <mat-chip [class]="book.stock > 0 ? 'stock-ok' : 'stock-out'" highlighted>{{ book.stock }}</mat-chip>\r
            </mat-chip-set>\r
          </span>\r
          <span class="col-actions">\r
            <a mat-icon-button color="primary" [routerLink]="['/admin/books/edit', book.id]" title="Edit">\r
              <mat-icon>edit</mat-icon>\r
            </a>\r
            <button mat-icon-button color="warn" (click)="deleteBook(book)" title="Delete">\r
              <mat-icon>delete</mat-icon>\r
            </button>\r
          </span>\r
        </div>\r
      }\r
    </div>\r
  </mat-card>\r
}\r
`, styles: ["/* src/app/components/admin/admin-books/admin-books.component.css */\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #333;\n  margin: 0;\n}\n.header-actions {\n  display: flex;\n  gap: 8px;\n}\n.table-card {\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.table-container {\n  overflow-x: auto;\n}\n.table-header-row {\n  display: grid;\n  grid-template-columns: 60px 70px 2fr 1.5fr 1fr 80px 80px 100px;\n  padding: 14px 16px;\n  background: #3f51b5;\n  color: white;\n  font-weight: 600;\n  font-size: 0.875rem;\n  gap: 8px;\n  align-items: center;\n}\n.table-data-row {\n  display: grid;\n  grid-template-columns: 60px 70px 2fr 1.5fr 1fr 80px 80px 100px;\n  padding: 12px 16px;\n  gap: 8px;\n  align-items: center;\n  border-bottom: 1px solid #eee;\n  transition: background 0.15s;\n}\n.table-data-row:hover {\n  background: #f5f5f5;\n}\n.cover-thumb {\n  width: 50px;\n  height: 65px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.fw-bold {\n  font-weight: 600;\n}\n.message-banner {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n}\n.message-banner.success {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error {\n  background: #fdecea;\n  color: #d32f2f;\n}\n.loading-container {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=admin-books.component.css.map */\n"] }]
  }], () => [{ type: BookService }, { type: AdminService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBooksComponent, { className: "AdminBooksComponent", filePath: "src/app/components/admin/admin-books/admin-books.component.ts", lineNumber: 24 });
})();
export {
  AdminBooksComponent
};
//# sourceMappingURL=chunk-YUTIES5Q.js.map
