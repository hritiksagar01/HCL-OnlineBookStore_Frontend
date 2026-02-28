import {
  AuthService
} from "./chunk-5EIB5LAQ.js";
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
  NgControlStatusGroup,
  NgForm,
  NgModel,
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
  MatCardHeader,
  MatCardModule,
  MatCardTitle
} from "./chunk-Z33LSIN2.js";
import "./chunk-ZUYXF3FS.js";
import {
  CommonModule,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZQXIL4N.js";

// src/app/components/login/login.component.ts
function LoginComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function LoginComponent_Conditional_8_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.errorMessage = "");
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.errorMessage, " ");
  }
}
function LoginComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 14);
    \u0275\u0275text(1, " Logging in... ");
  }
}
function LoginComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Login ");
  }
}
var LoginComponent = class _LoginComponent {
  authService;
  router;
  loginDto = { username: "", password: "" };
  errorMessage = "";
  loading = false;
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    if (this.authService.isLoggedIn()) {
      this.router.navigate(["/"]);
    }
  }
  onSubmit() {
    this.loading = true;
    this.errorMessage = "";
    this.authService.login(this.loginDto).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Login failed. Please try again.";
        this.loading = false;
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 30, vars: 5, consts: [["loginForm", "ngForm"], [1, "login-container"], [1, "login-card"], [1, "card-title"], [1, "error-banner"], [3, "ngSubmit"], ["appearance", "outline", 1, "full-width"], ["matPrefix", ""], ["matInput", "", "name", "username", "required", "", "placeholder", "Enter your username", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "name", "password", "required", "", "placeholder", "Enter your password", 3, "ngModelChange", "ngModel"], ["mat-raised-button", "", "color", "primary", "type", "submit", 1, "full-width", "submit-btn", 3, "disabled"], [1, "switch-text"], ["routerLink", "/register", 1, "link"], ["mat-icon-button", "", 1, "close-btn", 3, "click"], ["diameter", "20", 1, "inline-spinner"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "mat-card", 2)(2, "mat-card-header")(3, "mat-card-title", 3)(4, "mat-icon");
      \u0275\u0275text(5, "login");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Login ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "mat-card-content");
      \u0275\u0275template(8, LoginComponent_Conditional_8_Template, 7, 1, "div", 4);
      \u0275\u0275elementStart(9, "form", 5, 0);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(11, "mat-form-field", 6)(12, "mat-label");
      \u0275\u0275text(13, "Username");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "mat-icon", 7);
      \u0275\u0275text(15, "person");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.loginDto.username, $event) || (ctx.loginDto.username = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "mat-form-field", 6)(18, "mat-label");
      \u0275\u0275text(19, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "mat-icon", 7);
      \u0275\u0275text(21, "lock");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.loginDto.password, $event) || (ctx.loginDto.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "button", 10);
      \u0275\u0275template(24, LoginComponent_Conditional_24_Template, 2, 0)(25, LoginComponent_Conditional_25_Template, 1, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "p", 11);
      \u0275\u0275text(27, " Don't have an account? ");
      \u0275\u0275elementStart(28, "a", 12);
      \u0275\u0275text(29, "Register here");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const loginForm_r4 = \u0275\u0275reference(10);
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.errorMessage ? 8 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.loginDto.username);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.loginDto.password);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", loginForm_r4.invalid || ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 24 : 25);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    NgModel,
    NgForm,
    RouterLink,
    MatCardModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.login-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding-top: 32px;\n}\n.login-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  border-radius: 16px !important;\n  padding: 24px;\n}\n.card-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.5rem;\n  justify-content: center;\n  width: 100%;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  height: 48px;\n  font-size: 1rem;\n  border-radius: 24px !important;\n  margin-top: 8px;\n}\n.inline-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-right: 8px;\n}\n.switch-text[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 20px;\n  color: #666;\n}\n.link[_ngcontent-%COMP%] {\n  color: #3f51b5;\n  text-decoration: none;\n  font-weight: 500;\n}\n.link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.error-banner[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.close-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n/*# sourceMappingURL=login.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="login-container">\r
  <mat-card class="login-card">\r
    <mat-card-header>\r
      <mat-card-title class="card-title">\r
        <mat-icon>login</mat-icon>\r
        Login\r
      </mat-card-title>\r
    </mat-card-header>\r
\r
    <mat-card-content>\r
      @if (errorMessage) {\r
        <div class="error-banner">\r
          <mat-icon>error_outline</mat-icon>\r
          {{ errorMessage }}\r
          <button mat-icon-button (click)="errorMessage = ''" class="close-btn">\r
            <mat-icon>close</mat-icon>\r
          </button>\r
        </div>\r
      }\r
\r
      <form (ngSubmit)="onSubmit()" #loginForm="ngForm">\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Username</mat-label>\r
          <mat-icon matPrefix>person</mat-icon>\r
          <input matInput name="username" [(ngModel)]="loginDto.username" required placeholder="Enter your username" />\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Password</mat-label>\r
          <mat-icon matPrefix>lock</mat-icon>\r
          <input matInput type="password" name="password" [(ngModel)]="loginDto.password" required placeholder="Enter your password" />\r
        </mat-form-field>\r
\r
        <button mat-raised-button color="primary" class="full-width submit-btn" type="submit" [disabled]="loginForm.invalid || loading">\r
          @if (loading) {\r
            <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
            Logging in...\r
          } @else {\r
            Login\r
          }\r
        </button>\r
      </form>\r
\r
      <p class="switch-text">\r
        Don't have an account?\r
        <a routerLink="/register" class="link">Register here</a>\r
      </p>\r
    </mat-card-content>\r
  </mat-card>\r
</div>\r
`, styles: ["/* src/app/components/login/login.component.css */\n.login-container {\n  display: flex;\n  justify-content: center;\n  padding-top: 32px;\n}\n.login-card {\n  width: 100%;\n  max-width: 440px;\n  border-radius: 16px !important;\n  padding: 24px;\n}\n.card-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.5rem;\n  justify-content: center;\n  width: 100%;\n}\n.full-width {\n  width: 100%;\n}\n.submit-btn {\n  height: 48px;\n  font-size: 1rem;\n  border-radius: 24px !important;\n  margin-top: 8px;\n}\n.inline-spinner {\n  display: inline-block;\n  margin-right: 8px;\n}\n.switch-text {\n  text-align: center;\n  margin-top: 20px;\n  color: #666;\n}\n.link {\n  color: #3f51b5;\n  text-decoration: none;\n  font-weight: 500;\n}\n.link:hover {\n  text-decoration: underline;\n}\n.error-banner {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.close-btn {\n  margin-left: auto;\n}\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/components/login/login.component.ts", lineNumber: 25 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-QTG2CZO2.js.map
