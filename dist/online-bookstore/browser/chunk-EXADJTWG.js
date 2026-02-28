import {
  MatCard,
  MatCardContent,
  MatCardModule
} from "./chunk-Z33LSIN2.js";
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
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-EZQXIL4N.js";

// src/app/components/admin/admin-dashboard/admin-dashboard.component.ts
var AdminDashboardComponent = class _AdminDashboardComponent {
  static \u0275fac = function AdminDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], decls: 29, vars: 0, consts: [[1, "page-title"], [1, "dashboard-grid"], ["appearance", "outlined", 1, "dashboard-card"], [1, "card-inner"], [1, "card-icon", "books-icon"], ["mat-raised-button", "", "color", "primary", "routerLink", "/admin/books"], [1, "card-icon", "reviews-icon"], ["mat-raised-button", "", "color", "accent", "routerLink", "/admin/reviews"]], template: function AdminDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0)(1, "mat-icon");
      \u0275\u0275text(2, "admin_panel_settings");
      \u0275\u0275elementEnd();
      \u0275\u0275text(3, " Admin Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 1)(5, "mat-card", 2)(6, "mat-card-content", 3)(7, "mat-icon", 4);
      \u0275\u0275text(8, "auto_stories");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h3");
      \u0275\u0275text(10, "Manage Books");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "p");
      \u0275\u0275text(12, "Add, edit, or remove books from the store catalog.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "a", 5)(14, "mat-icon");
      \u0275\u0275text(15, "arrow_forward");
      \u0275\u0275elementEnd();
      \u0275\u0275text(16, " Go to Books ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "mat-card", 2)(18, "mat-card-content", 3)(19, "mat-icon", 6);
      \u0275\u0275text(20, "rate_review");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "h3");
      \u0275\u0275text(22, "Manage Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p");
      \u0275\u0275text(24, "View and moderate user reviews across all books.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "a", 7)(26, "mat-icon");
      \u0275\u0275text(27, "arrow_forward");
      \u0275\u0275elementEnd();
      \u0275\u0275text(28, " Go to Reviews ");
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [CommonModule, RouterLink, MatCardModule, MatCard, MatCardContent, MatButtonModule, MatAnchor, MatIconModule, MatIcon], styles: ["\n\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.dashboard-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 24px;\n}\n.dashboard-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.dashboard-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1) !important;\n}\n.card-inner[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px 32px !important;\n}\n.card-icon[_ngcontent-%COMP%] {\n  font-size: 56px;\n  width: 56px;\n  height: 56px;\n  margin-bottom: 16px;\n}\n.books-icon[_ngcontent-%COMP%] {\n  color: #3f51b5;\n}\n.reviews-icon[_ngcontent-%COMP%] {\n  color: #ff9800;\n}\n.card-inner[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.card-inner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #666;\n  margin-bottom: 24px;\n}\n/*# sourceMappingURL=admin-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-admin-dashboard", standalone: true, imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule], template: '<h2 class="page-title"><mat-icon>admin_panel_settings</mat-icon> Admin Dashboard</h2>\r\n\r\n<div class="dashboard-grid">\r\n  <mat-card class="dashboard-card" appearance="outlined">\r\n    <mat-card-content class="card-inner">\r\n      <mat-icon class="card-icon books-icon">auto_stories</mat-icon>\r\n      <h3>Manage Books</h3>\r\n      <p>Add, edit, or remove books from the store catalog.</p>\r\n      <a mat-raised-button color="primary" routerLink="/admin/books">\r\n        <mat-icon>arrow_forward</mat-icon> Go to Books\r\n      </a>\r\n    </mat-card-content>\r\n  </mat-card>\r\n\r\n  <mat-card class="dashboard-card" appearance="outlined">\r\n    <mat-card-content class="card-inner">\r\n      <mat-icon class="card-icon reviews-icon">rate_review</mat-icon>\r\n      <h3>Manage Reviews</h3>\r\n      <p>View and moderate user reviews across all books.</p>\r\n      <a mat-raised-button color="accent" routerLink="/admin/reviews">\r\n        <mat-icon>arrow_forward</mat-icon> Go to Reviews\r\n      </a>\r\n    </mat-card-content>\r\n  </mat-card>\r\n</div>\r\n', styles: ["/* src/app/components/admin/admin-dashboard/admin-dashboard.component.css */\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.6rem;\n  font-weight: 600;\n  margin-bottom: 24px;\n  color: #333;\n}\n.dashboard-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 24px;\n}\n.dashboard-card {\n  border-radius: 16px !important;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.dashboard-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1) !important;\n}\n.card-inner {\n  text-align: center;\n  padding: 48px 32px !important;\n}\n.card-icon {\n  font-size: 56px;\n  width: 56px;\n  height: 56px;\n  margin-bottom: 16px;\n}\n.books-icon {\n  color: #3f51b5;\n}\n.reviews-icon {\n  color: #ff9800;\n}\n.card-inner h3 {\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.card-inner p {\n  color: #666;\n  margin-bottom: 24px;\n}\n/*# sourceMappingURL=admin-dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src/app/components/admin/admin-dashboard/admin-dashboard.component.ts", lineNumber: 15 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-EXADJTWG.js.map
