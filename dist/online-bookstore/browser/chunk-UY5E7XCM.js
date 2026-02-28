import {
  AdminService
} from "./chunk-RI2EFSHR.js";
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
  DatePipe,
  MatAnchor,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZQXIL4N.js";

// src/app/components/admin/admin-reviews/admin-reviews.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AdminReviewsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function AdminReviewsComponent_Conditional_9_Template_button_click_4_listener() {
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
function AdminReviewsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "mat-spinner", 8);
    \u0275\u0275elementEnd();
  }
}
function AdminReviewsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-icon", 9);
    \u0275\u0275text(2, "forum");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "No reviews to manage.");
    \u0275\u0275elementEnd()();
  }
}
function AdminReviewsComponent_Conditional_12_For_20_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 22);
    \u0275\u0275text(1, "star");
    \u0275\u0275elementEnd();
  }
}
function AdminReviewsComponent_Conditional_12_For_20_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 23);
    \u0275\u0275text(1, "star_border");
    \u0275\u0275elementEnd();
  }
}
function AdminReviewsComponent_Conditional_12_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 15)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 17);
    \u0275\u0275repeaterCreate(9, AdminReviewsComponent_Conditional_12_For_20_For_10_Template, 2, 0, "mat-icon", 22, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(11, AdminReviewsComponent_Conditional_12_For_20_For_12_Template, 2, 0, "mat-icon", 23, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 18);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 19);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 20)(19, "button", 24);
    \u0275\u0275listener("click", function AdminReviewsComponent_Conditional_12_For_20_Template_button_click_19_listener() {
      const review_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteReview(review_r4));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "delete");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const review_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(review_r4.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(review_r4.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(review_r4.bookId);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.getStarArray(review_r4.rating));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.getEmptyStarArray(review_r4.rating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(review_r4.comment);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 5, review_r4.createdAt, "shortDate"));
  }
}
function AdminReviewsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-card", 11)(3, "div", 12)(4, "div", 13)(5, "span", 14);
    \u0275\u0275text(6, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 15);
    \u0275\u0275text(8, "User");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 16);
    \u0275\u0275text(10, "Book ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 17);
    \u0275\u0275text(12, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 18);
    \u0275\u0275text(14, "Comment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 19);
    \u0275\u0275text(16, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 20);
    \u0275\u0275text(18, "Actions");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(19, AdminReviewsComponent_Conditional_12_For_20_Template, 22, 8, "div", 21, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.reviews.length, " review(s) total");
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r1.reviews);
  }
}
var AdminReviewsComponent = class _AdminReviewsComponent {
  adminService;
  reviews = [];
  loading = true;
  message = "";
  messageType = "";
  constructor(adminService) {
    this.adminService = adminService;
  }
  ngOnInit() {
    this.loadReviews();
  }
  loadReviews() {
    this.loading = true;
    this.adminService.getAllReviews().subscribe({
      next: (reviews) => {
        this.reviews = reviews;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  deleteReview(review) {
    if (!confirm("Are you sure you want to delete this review?"))
      return;
    this.adminService.deleteReview(review.id).subscribe({
      next: () => {
        this.reviews = this.reviews.filter((r) => r.id !== review.id);
        this.showMessage("Review deleted successfully.", "success");
      },
      error: () => {
        this.showMessage("Failed to delete review.", "danger");
      }
    });
  }
  getStarArray(rating) {
    return Array(rating).fill(0);
  }
  getEmptyStarArray(rating) {
    return Array(5 - rating).fill(0);
  }
  showMessage(msg, type) {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = "", 4e3);
  }
  static \u0275fac = function AdminReviewsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminReviewsComponent)(\u0275\u0275directiveInject(AdminService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminReviewsComponent, selectors: [["app-admin-reviews"]], decls: 13, vars: 2, consts: [[1, "page-header"], [1, "page-title"], ["mat-stroked-button", "", "routerLink", "/admin"], [1, "message-banner", 3, "success", "error"], [1, "loading-container"], [1, "empty-state"], [1, "message-banner"], ["mat-icon-button", "", 3, "click"], ["diameter", "48"], [1, "empty-icon"], [1, "results-count"], ["appearance", "outlined", 1, "table-card"], [1, "table-container"], [1, "table-header-row"], [1, "col-id"], [1, "col-user"], [1, "col-book"], [1, "col-rating"], [1, "col-comment"], [1, "col-date"], [1, "col-actions"], [1, "table-data-row"], [1, "star", "filled"], [1, "star", "empty"], ["mat-icon-button", "", "color", "warn", "title", "Delete", 3, "click"]], template: function AdminReviewsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1)(2, "mat-icon");
      \u0275\u0275text(3, "rate_review");
      \u0275\u0275elementEnd();
      \u0275\u0275text(4, " Manage Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "a", 2)(6, "mat-icon");
      \u0275\u0275text(7, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(8, " Dashboard ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, AdminReviewsComponent_Conditional_9_Template, 7, 6, "div", 3)(10, AdminReviewsComponent_Conditional_10_Template, 2, 0, "div", 4)(11, AdminReviewsComponent_Conditional_11_Template, 5, 0, "div", 5)(12, AdminReviewsComponent_Conditional_12_Template, 21, 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.message ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 10 : ctx.reviews.length === 0 ? 11 : 12);
    }
  }, dependencies: [
    CommonModule,
    DatePipe,
    RouterLink,
    MatCardModule,
    MatCard,
    MatButtonModule,
    MatAnchor,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  padding: 32px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.75rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.message-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  margin-bottom: 24px;\n  font-weight: 500;\n}\n.message-banner.success[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error[_ngcontent-%COMP%] {\n  background: #ffebee;\n  color: #c62828;\n}\n.message-banner[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 80px 0;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 0;\n  color: #9e9e9e;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n.results-count[_ngcontent-%COMP%] {\n  color: #757575;\n  margin-bottom: 16px;\n}\n.table-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  overflow: hidden;\n}\n.table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.table-header-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 60px 130px 80px 130px 1fr 100px 70px;\n  gap: 12px;\n  padding: 14px 20px;\n  background: #6c63ff;\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.85rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.table-data-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 60px 130px 80px 130px 1fr 100px 70px;\n  gap: 12px;\n  padding: 14px 20px;\n  align-items: center;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s;\n}\n.table-data-row[_ngcontent-%COMP%]:hover {\n  background: #f5f5ff;\n}\n.table-data-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.col-comment[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.star[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.star.filled[_ngcontent-%COMP%] {\n  color: #ffb300;\n}\n.star.empty[_ngcontent-%COMP%] {\n  color: #e0e0e0;\n}\n/*# sourceMappingURL=admin-reviews.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminReviewsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-reviews", standalone: true, imports: [
      CommonModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="page-header">\r
  <h2 class="page-title"><mat-icon>rate_review</mat-icon> Manage Reviews</h2>\r
  <a mat-stroked-button routerLink="/admin">\r
    <mat-icon>arrow_back</mat-icon> Dashboard\r
  </a>\r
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
} @else if (reviews.length === 0) {\r
  <div class="empty-state">\r
    <mat-icon class="empty-icon">forum</mat-icon>\r
    <p>No reviews to manage.</p>\r
  </div>\r
} @else {\r
  <p class="results-count">{{ reviews.length }} review(s) total</p>\r
\r
  <mat-card appearance="outlined" class="table-card">\r
    <div class="table-container">\r
      <div class="table-header-row">\r
        <span class="col-id">ID</span>\r
        <span class="col-user">User</span>\r
        <span class="col-book">Book ID</span>\r
        <span class="col-rating">Rating</span>\r
        <span class="col-comment">Comment</span>\r
        <span class="col-date">Date</span>\r
        <span class="col-actions">Actions</span>\r
      </div>\r
      @for (review of reviews; track review.id) {\r
        <div class="table-data-row">\r
          <span class="col-id">{{ review.id }}</span>\r
          <span class="col-user"><strong>{{ review.username }}</strong></span>\r
          <span class="col-book">{{ review.bookId }}</span>\r
          <span class="col-rating">\r
            @for (star of getStarArray(review.rating); track $index) {\r
              <mat-icon class="star filled">star</mat-icon>\r
            }\r
            @for (star of getEmptyStarArray(review.rating); track $index) {\r
              <mat-icon class="star empty">star_border</mat-icon>\r
            }\r
          </span>\r
          <span class="col-comment">{{ review.comment }}</span>\r
          <span class="col-date">{{ review.createdAt | date: 'shortDate' }}</span>\r
          <span class="col-actions">\r
            <button mat-icon-button color="warn" (click)="deleteReview(review)" title="Delete">\r
              <mat-icon>delete</mat-icon>\r
            </button>\r
          </span>\r
        </div>\r
      }\r
    </div>\r
  </mat-card>\r
}\r
`, styles: ["/* src/app/components/admin/admin-reviews/admin-reviews.component.css */\n:host {\n  display: block;\n  padding: 32px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-title {\n  margin: 0;\n  font-size: 1.75rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.message-banner {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  margin-bottom: 24px;\n  font-weight: 500;\n}\n.message-banner.success {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.message-banner.error {\n  background: #ffebee;\n  color: #c62828;\n}\n.message-banner button {\n  margin-left: auto;\n}\n.loading-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 80px 0;\n}\n.empty-state {\n  text-align: center;\n  padding: 80px 0;\n  color: #9e9e9e;\n}\n.empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n}\n.results-count {\n  color: #757575;\n  margin-bottom: 16px;\n}\n.table-card {\n  border-radius: 16px;\n  overflow: hidden;\n}\n.table-container {\n  overflow-x: auto;\n}\n.table-header-row {\n  display: grid;\n  grid-template-columns: 60px 130px 80px 130px 1fr 100px 70px;\n  gap: 12px;\n  padding: 14px 20px;\n  background: #6c63ff;\n  color: #fff;\n  font-weight: 600;\n  font-size: 0.85rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.table-data-row {\n  display: grid;\n  grid-template-columns: 60px 130px 80px 130px 1fr 100px 70px;\n  gap: 12px;\n  padding: 14px 20px;\n  align-items: center;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s;\n}\n.table-data-row:hover {\n  background: #f5f5ff;\n}\n.table-data-row:last-child {\n  border-bottom: none;\n}\n.col-comment {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.star {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.star.filled {\n  color: #ffb300;\n}\n.star.empty {\n  color: #e0e0e0;\n}\n/*# sourceMappingURL=admin-reviews.component.css.map */\n"] }]
  }], () => [{ type: AdminService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminReviewsComponent, { className: "AdminReviewsComponent", filePath: "src/app/components/admin/admin-reviews/admin-reviews.component.ts", lineNumber: 22 });
})();
export {
  AdminReviewsComponent
};
//# sourceMappingURL=chunk-UY5E7XCM.js.map
