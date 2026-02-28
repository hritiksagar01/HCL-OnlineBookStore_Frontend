import {
  AdminService
} from "./chunk-RI2EFSHR.js";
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
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NumberValueAccessor,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-ONPOTARA.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-5LW6V73V.js";
import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  ActivatedRoute,
  CommonModule,
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconButton,
  MatIconModule,
  Router,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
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

// src/app/components/admin/admin-book-form/admin-book-form.component.ts
function AdminBookFormComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "mat-spinner", 6);
    \u0275\u0275elementEnd();
  }
}
function AdminBookFormComponent_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 25);
    \u0275\u0275listener("click", function AdminBookFormComponent_Conditional_11_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.errorMessage = "");
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.errorMessage, " ");
  }
}
function AdminBookFormComponent_Conditional_11_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "p");
    \u0275\u0275text(2, "Cover Preview:");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.bookDto.coverImageUrl, \u0275\u0275sanitizeUrl);
  }
}
function AdminBookFormComponent_Conditional_11_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 27);
    \u0275\u0275text(1, " Saving... ");
  }
}
function AdminBookFormComponent_Conditional_11_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isEditMode ? "Update Book" : "Create Book", " ");
  }
}
function AdminBookFormComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, AdminBookFormComponent_Conditional_11_Conditional_0_Template, 7, 1, "div", 7);
    \u0275\u0275elementStart(1, "mat-card", 8)(2, "mat-card-content")(3, "form", 9, 0);
    \u0275\u0275listener("ngSubmit", function AdminBookFormComponent_Conditional_11_Template_form_ngSubmit_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSubmit());
    });
    \u0275\u0275elementStart(5, "div", 10)(6, "mat-form-field", 11)(7, "mat-label");
    \u0275\u0275text(8, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.title, $event) || (ctx_r2.bookDto.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 11)(11, "mat-label");
    \u0275\u0275text(12, "Author");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.author, $event) || (ctx_r2.bookDto.author = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 14)(15, "mat-form-field", 11)(16, "mat-label");
    \u0275\u0275text(17, "Price ($)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.price, $event) || (ctx_r2.bookDto.price = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 11)(20, "mat-label");
    \u0275\u0275text(21, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.category, $event) || (ctx_r2.bookDto.category = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "mat-form-field", 11)(24, "mat-label");
    \u0275\u0275text(25, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.stock, $event) || (ctx_r2.bookDto.stock = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "mat-form-field", 18)(28, "mat-label");
    \u0275\u0275text(29, "Cover Image URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "mat-icon", 19);
    \u0275\u0275text(31, "image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.coverImageUrl, $event) || (ctx_r2.bookDto.coverImageUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "mat-form-field", 18)(34, "mat-label");
    \u0275\u0275text(35, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "textarea", 21);
    \u0275\u0275twoWayListener("ngModelChange", function AdminBookFormComponent_Conditional_11_Template_textarea_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.bookDto.description, $event) || (ctx_r2.bookDto.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(37, AdminBookFormComponent_Conditional_11_Conditional_37_Template, 4, 1, "div", 22);
    \u0275\u0275elementStart(38, "div", 23)(39, "button", 24);
    \u0275\u0275template(40, AdminBookFormComponent_Conditional_11_Conditional_40_Template, 2, 0)(41, AdminBookFormComponent_Conditional_11_Conditional_41_Template, 4, 1, "ng-container");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "a", 4);
    \u0275\u0275text(43, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const bookForm_r4 = \u0275\u0275reference(4);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.errorMessage ? 0 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.title);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.author);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.price);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.category);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.stock);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.coverImageUrl);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.bookDto.description);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.bookDto.coverImageUrl ? 37 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", bookForm_r4.invalid || ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.saving ? 40 : 41);
  }
}
var AdminBookFormComponent = class _AdminBookFormComponent {
  route;
  router;
  adminService;
  bookService;
  bookDto = {
    title: "",
    author: "",
    price: 0,
    description: "",
    coverImageUrl: "",
    category: "",
    stock: 0
  };
  isEditMode = false;
  bookId = null;
  loading = false;
  saving = false;
  errorMessage = "";
  constructor(route, router, adminService, bookService) {
    this.route = route;
    this.router = router;
    this.adminService = adminService;
    this.bookService = bookService;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.isEditMode = true;
      this.bookId = Number(id);
      this.loadBook(this.bookId);
    }
  }
  loadBook(id) {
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
        this.router.navigate(["/admin/books"]);
      }
    });
  }
  onSubmit() {
    this.saving = true;
    this.errorMessage = "";
    const operation = this.isEditMode ? this.adminService.updateBook(this.bookId, this.bookDto) : this.adminService.createBook(this.bookDto);
    operation.subscribe({
      next: () => {
        this.router.navigate(["/admin/books"]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Failed to save book.";
        this.saving = false;
      }
    });
  }
  static \u0275fac = function AdminBookFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBookFormComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AdminService), \u0275\u0275directiveInject(BookService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBookFormComponent, selectors: [["app-admin-book-form"]], decls: 12, vars: 3, consts: [["bookForm", "ngForm"], [1, "form-container"], [1, "page-header"], [1, "page-title"], ["mat-stroked-button", "", "routerLink", "/admin/books"], [1, "loading-container"], ["diameter", "48"], [1, "error-banner"], ["appearance", "outlined", 1, "form-card"], [3, "ngSubmit"], [1, "form-row"], ["appearance", "outline", 1, "flex-field"], ["matInput", "", "name", "title", "required", "", "placeholder", "Enter book title", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "author", "required", "", "placeholder", "Enter author name", 3, "ngModelChange", "ngModel"], [1, "form-row", "form-row-3"], ["matInput", "", "type", "number", "name", "price", "required", "", "min", "0", "step", "0.01", "placeholder", "0.00", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "category", "required", "", "placeholder", "e.g., Fiction, Sci-Fi", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "name", "stock", "required", "", "min", "0", "placeholder", "0", 3, "ngModelChange", "ngModel"], ["appearance", "outline", 1, "full-width"], ["matPrefix", ""], ["matInput", "", "name", "coverImageUrl", "placeholder", "https://example.com/cover.jpg", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "description", "required", "", "rows", "5", "placeholder", "Enter book description...", 3, "ngModelChange", "ngModel"], [1, "cover-preview"], [1, "form-actions"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["mat-icon-button", "", 3, "click"], ["alt", "Cover preview", 1, "preview-image", 3, "src"], ["diameter", "20", 1, "inline-spinner"]], template: function AdminBookFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h2", 3)(3, "mat-icon");
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "a", 4)(7, "mat-icon");
      \u0275\u0275text(8, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(9, " Back to Books ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(10, AdminBookFormComponent_Conditional_10_Template, 2, 0, "div", 5)(11, AdminBookFormComponent_Conditional_11_Template, 44, 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.isEditMode ? "edit" : "add_circle");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit Book" : "Add New Book", " ");
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.loading ? 10 : 11);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NumberValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MinValidator,
    NgModel,
    NgForm,
    RouterLink,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatAnchor,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.form-container[_ngcontent-%COMP%] {\n  max-width: 800px;\n  margin: 0 auto;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #333;\n  margin: 0;\n}\n.form-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  padding: 16px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.form-row-3[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 1fr 1fr;\n}\n.flex-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.cover-preview[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 16px;\n  color: #666;\n}\n.preview-image[_ngcontent-%COMP%] {\n  max-height: 200px;\n  border-radius: 8px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.inline-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-right: 8px;\n}\n.error-banner[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n@media (max-width: 768px) {\n  .form-row[_ngcontent-%COMP%], \n   .form-row-3[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-book-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBookFormComponent, [{
    type: Component,
    args: [{ selector: "app-admin-book-form", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="form-container">\r
  <div class="page-header">\r
    <h2 class="page-title">\r
      <mat-icon>{{ isEditMode ? 'edit' : 'add_circle' }}</mat-icon>\r
      {{ isEditMode ? 'Edit Book' : 'Add New Book' }}\r
    </h2>\r
    <a mat-stroked-button routerLink="/admin/books">\r
      <mat-icon>arrow_back</mat-icon> Back to Books\r
    </a>\r
  </div>\r
\r
  @if (loading) {\r
    <div class="loading-container">\r
      <mat-spinner diameter="48"></mat-spinner>\r
    </div>\r
  } @else {\r
    @if (errorMessage) {\r
      <div class="error-banner">\r
        <mat-icon>error</mat-icon> {{ errorMessage }}\r
        <button mat-icon-button (click)="errorMessage = ''"><mat-icon>close</mat-icon></button>\r
      </div>\r
    }\r
\r
    <mat-card class="form-card" appearance="outlined">\r
      <mat-card-content>\r
        <form (ngSubmit)="onSubmit()" #bookForm="ngForm">\r
          <div class="form-row">\r
            <mat-form-field appearance="outline" class="flex-field">\r
              <mat-label>Title</mat-label>\r
              <input matInput name="title" [(ngModel)]="bookDto.title" required placeholder="Enter book title" />\r
            </mat-form-field>\r
\r
            <mat-form-field appearance="outline" class="flex-field">\r
              <mat-label>Author</mat-label>\r
              <input matInput name="author" [(ngModel)]="bookDto.author" required placeholder="Enter author name" />\r
            </mat-form-field>\r
          </div>\r
\r
          <div class="form-row form-row-3">\r
            <mat-form-field appearance="outline" class="flex-field">\r
              <mat-label>Price ($)</mat-label>\r
              <input matInput type="number" name="price" [(ngModel)]="bookDto.price" required min="0" step="0.01" placeholder="0.00" />\r
            </mat-form-field>\r
\r
            <mat-form-field appearance="outline" class="flex-field">\r
              <mat-label>Category</mat-label>\r
              <input matInput name="category" [(ngModel)]="bookDto.category" required placeholder="e.g., Fiction, Sci-Fi" />\r
            </mat-form-field>\r
\r
            <mat-form-field appearance="outline" class="flex-field">\r
              <mat-label>Stock</mat-label>\r
              <input matInput type="number" name="stock" [(ngModel)]="bookDto.stock" required min="0" placeholder="0" />\r
            </mat-form-field>\r
          </div>\r
\r
          <mat-form-field appearance="outline" class="full-width">\r
            <mat-label>Cover Image URL</mat-label>\r
            <mat-icon matPrefix>image</mat-icon>\r
            <input matInput name="coverImageUrl" [(ngModel)]="bookDto.coverImageUrl" placeholder="https://example.com/cover.jpg" />\r
          </mat-form-field>\r
\r
          <mat-form-field appearance="outline" class="full-width">\r
            <mat-label>Description</mat-label>\r
            <textarea matInput name="description" [(ngModel)]="bookDto.description" required rows="5" placeholder="Enter book description..."></textarea>\r
          </mat-form-field>\r
\r
          @if (bookDto.coverImageUrl) {\r
            <div class="cover-preview">\r
              <p>Cover Preview:</p>\r
              <img [src]="bookDto.coverImageUrl" class="preview-image" alt="Cover preview" />\r
            </div>\r
          }\r
\r
          <div class="form-actions">\r
            <button mat-raised-button color="primary" type="submit" [disabled]="bookForm.invalid || saving">\r
              @if (saving) {\r
                <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
                Saving...\r
              } @else {\r
                <ng-container>\r
                  <mat-icon>check_circle</mat-icon>\r
                  {{ isEditMode ? 'Update Book' : 'Create Book' }}\r
                </ng-container>\r
              }\r
            </button>\r
            <a mat-stroked-button routerLink="/admin/books">Cancel</a>\r
          </div>\r
        </form>\r
      </mat-card-content>\r
    </mat-card>\r
  }\r
</div>\r
`, styles: ["/* src/app/components/admin/admin-book-form/admin-book-form.component.css */\n.form-container {\n  max-width: 800px;\n  margin: 0 auto;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #333;\n  margin: 0;\n}\n.form-card {\n  border-radius: 16px !important;\n  padding: 16px;\n}\n.form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.form-row-3 {\n  grid-template-columns: 1fr 1fr 1fr;\n}\n.flex-field {\n  width: 100%;\n}\n.full-width {\n  width: 100%;\n}\n.cover-preview {\n  text-align: center;\n  margin-bottom: 16px;\n  color: #666;\n}\n.preview-image {\n  max-height: 200px;\n  border-radius: 8px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.form-actions {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.inline-spinner {\n  display: inline-block;\n  margin-right: 8px;\n}\n.error-banner {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.loading-container {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n@media (max-width: 768px) {\n  .form-row,\n  .form-row-3 {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-book-form.component.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: AdminService }, { type: BookService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBookFormComponent, { className: "AdminBookFormComponent", filePath: "src/app/components/admin/admin-book-form/admin-book-form.component.ts", lineNumber: 26 });
})();
export {
  AdminBookFormComponent
};
//# sourceMappingURL=chunk-WQ2D2RTP.js.map
