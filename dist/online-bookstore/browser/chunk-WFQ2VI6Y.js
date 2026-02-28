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
  MatCardActions,
  MatCardContent,
  MatCardImage,
  MatCardModule
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  CommonModule,
  MatAnchor,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZQXIL4N.js";

// src/app/components/home/home.component.ts
var _c0 = (a0) => ["/books", a0];
var _forTrack0 = ($index, $item) => $item.id;
function HomeComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "mat-spinner", 8);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading books...");
    \u0275\u0275elementEnd()();
  }
}
function HomeComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "mat-icon", 9);
    \u0275\u0275text(2, "inbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "No books available yet.");
    \u0275\u0275elementEnd()();
  }
}
function HomeComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 11);
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementStart(2, "mat-card-content")(3, "h3", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-chip-set")(8, "mat-chip");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "mat-card-actions", 17)(11, "span", 18);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 19);
    \u0275\u0275text(14, " View Details ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const book_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", book_r1.coverImageUrl || "https://via.placeholder.com/300x400?text=No+Cover", \u0275\u0275sanitizeUrl)("alt", book_r1.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(book_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("by ", book_r1.author, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(book_r1.category);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", book_r1.price.toFixed(2), "");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(7, _c0, book_r1.id));
  }
}
function HomeComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, HomeComponent_Conditional_19_For_2_Template, 15, 9, "mat-card", 11, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 12)(4, "a", 13);
    \u0275\u0275text(5, " View All Books ");
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "arrow_forward");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.featuredBooks);
  }
}
var HomeComponent = class _HomeComponent {
  bookService;
  featuredBooks = [];
  loading = true;
  constructor(bookService) {
    this.bookService = bookService;
  }
  ngOnInit() {
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.featuredBooks = books.slice(0, 8);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  static \u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomeComponent)(\u0275\u0275directiveInject(BookService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 20, vars: 1, consts: [[1, "hero-section"], [1, "hero-content"], [1, "hero-icon"], ["mat-raised-button", "", "color", "accent", "routerLink", "/books", 1, "hero-btn"], [1, "featured-section"], [1, "section-title"], [1, "loading-container"], [1, "empty-state"], ["diameter", "48"], [1, "empty-icon"], [1, "books-grid"], ["appearance", "outlined", 1, "book-card"], [1, "view-all"], ["mat-raised-button", "", "color", "primary", "routerLink", "/books"], ["mat-card-image", "", 1, "book-cover", 3, "src", "alt"], [1, "book-title"], [1, "book-author"], [1, "card-actions"], [1, "book-price"], ["mat-stroked-button", "", "color", "primary", 3, "routerLink"]], template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "mat-icon", 2);
      \u0275\u0275text(3, "menu_book");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1");
      \u0275\u0275text(5, "Welcome to Online Bookstore");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, "Discover your next favorite book from our curated collection");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "a", 3)(9, "mat-icon");
      \u0275\u0275text(10, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275text(11, " Browse All Books ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "section", 4)(13, "h2", 5)(14, "mat-icon");
      \u0275\u0275text(15, "star");
      \u0275\u0275elementEnd();
      \u0275\u0275text(16, " Featured Books ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(17, HomeComponent_Conditional_17_Template, 4, 0, "div", 6)(18, HomeComponent_Conditional_18_Template, 5, 0, "div", 7)(19, HomeComponent_Conditional_19_Template, 8, 0);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(17);
      \u0275\u0275conditional(ctx.loading ? 17 : ctx.featuredBooks.length === 0 ? 18 : 19);
    }
  }, dependencies: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardImage,
    MatButtonModule,
    MatAnchor,
    MatIconModule,
    MatIcon,
    MatChipsModule,
    MatChip,
    MatChipSet,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.hero-section[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3f51b5 0%,\n      #7c4dff 50%,\n      #e040fb 100%);\n  border-radius: 0 0 32px 32px;\n  padding: 64px 24px;\n  margin: -32px -24px 32px;\n  text-align: center;\n  color: white;\n}\n.hero-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 700;\n  margin: 16px 0 8px;\n  letter-spacing: -0.5px;\n}\n.hero-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  opacity: 0.9;\n  margin-bottom: 24px;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  font-size: 56px;\n  width: 56px;\n  height: 56px;\n  opacity: 0.9;\n}\n.hero-btn[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  padding: 8px 32px;\n  border-radius: 24px !important;\n}\n.featured-section[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.section-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #ffc107;\n}\n.books-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 24px;\n}\n.book-card[_ngcontent-%COMP%] {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.book-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;\n}\n.book-cover[_ngcontent-%COMP%] {\n  height: 260px;\n  object-fit: cover;\n}\n.book-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 8px 0 4px;\n  line-height: 1.3;\n}\n.book-author[_ngcontent-%COMP%] {\n  color: #666;\n  font-size: 0.875rem;\n  margin-bottom: 8px;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 16px 16px !important;\n}\n.book-price[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #3f51b5;\n}\n.view-all[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 32px;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 64px 0;\n  gap: 16px;\n  color: #666;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=home.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [
      CommonModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatChipsModule,
      MatProgressSpinnerModule
    ], template: `<!-- Hero Section -->\r
<section class="hero-section">\r
  <div class="hero-content">\r
    <mat-icon class="hero-icon">menu_book</mat-icon>\r
    <h1>Welcome to Online Bookstore</h1>\r
    <p>Discover your next favorite book from our curated collection</p>\r
    <a mat-raised-button color="accent" routerLink="/books" class="hero-btn">\r
      <mat-icon>search</mat-icon>\r
      Browse All Books\r
    </a>\r
  </div>\r
</section>\r
\r
<!-- Featured Books -->\r
<section class="featured-section">\r
  <h2 class="section-title">\r
    <mat-icon>star</mat-icon>\r
    Featured Books\r
  </h2>\r
\r
  @if (loading) {\r
    <div class="loading-container">\r
      <mat-spinner diameter="48"></mat-spinner>\r
      <p>Loading books...</p>\r
    </div>\r
  } @else if (featuredBooks.length === 0) {\r
    <div class="empty-state">\r
      <mat-icon class="empty-icon">inbox</mat-icon>\r
      <p>No books available yet.</p>\r
    </div>\r
  } @else {\r
    <div class="books-grid">\r
      @for (book of featuredBooks; track book.id) {\r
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
\r
    <div class="view-all">\r
      <a mat-raised-button color="primary" routerLink="/books">\r
        View All Books\r
        <mat-icon>arrow_forward</mat-icon>\r
      </a>\r
    </div>\r
  }\r
</section>\r
`, styles: ["/* src/app/components/home/home.component.css */\n.hero-section {\n  background:\n    linear-gradient(\n      135deg,\n      #3f51b5 0%,\n      #7c4dff 50%,\n      #e040fb 100%);\n  border-radius: 0 0 32px 32px;\n  padding: 64px 24px;\n  margin: -32px -24px 32px;\n  text-align: center;\n  color: white;\n}\n.hero-content h1 {\n  font-size: 2.5rem;\n  font-weight: 700;\n  margin: 16px 0 8px;\n  letter-spacing: -0.5px;\n}\n.hero-content p {\n  font-size: 1.15rem;\n  opacity: 0.9;\n  margin-bottom: 24px;\n}\n.hero-icon {\n  font-size: 56px;\n  width: 56px;\n  height: 56px;\n  opacity: 0.9;\n}\n.hero-btn {\n  font-size: 1rem;\n  padding: 8px 32px;\n  border-radius: 24px !important;\n}\n.featured-section {\n  margin-top: 16px;\n}\n.section-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.section-title mat-icon {\n  color: #ffc107;\n}\n.books-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 24px;\n}\n.book-card {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n  border-radius: 16px !important;\n  overflow: hidden;\n}\n.book-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;\n}\n.book-cover {\n  height: 260px;\n  object-fit: cover;\n}\n.book-title {\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 8px 0 4px;\n  line-height: 1.3;\n}\n.book-author {\n  color: #666;\n  font-size: 0.875rem;\n  margin-bottom: 8px;\n}\n.card-actions {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 16px 16px !important;\n}\n.book-price {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #3f51b5;\n}\n.view-all {\n  text-align: center;\n  margin-top: 32px;\n}\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 64px 0;\n  gap: 16px;\n  color: #666;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 0;\n  color: #999;\n}\n.empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n/*# sourceMappingURL=home.component.css.map */\n"] }]
  }], () => [{ type: BookService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/components/home/home.component.ts", lineNumber: 23 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-WFQ2VI6Y.js.map
