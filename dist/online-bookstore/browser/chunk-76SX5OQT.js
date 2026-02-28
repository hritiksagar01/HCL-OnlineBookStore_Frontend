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
  EmailValidator,
  FormsModule,
  MatFormField,
  MatLabel,
  MatPrefix,
  MinLengthValidator,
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

// src/app/components/register/register.component.ts
function RegisterComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 15);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_8_Template_button_click_4_listener() {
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
function RegisterComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 16);
    \u0275\u0275text(1, " Registering... ");
  }
}
function RegisterComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Register ");
  }
}
var RegisterComponent = class _RegisterComponent {
  authService;
  router;
  registerDto = {
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  };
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
    if (this.registerDto.password !== this.registerDto.confirmPassword) {
      this.errorMessage = "Passwords do not match.";
      return;
    }
    this.loading = true;
    this.errorMessage = "";
    this.authService.register(this.registerDto).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Registration failed. Please try again.";
        this.loading = false;
      }
    });
  }
  static \u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 42, vars: 7, consts: [["registerForm", "ngForm"], [1, "register-container"], [1, "register-card"], [1, "card-title"], [1, "error-banner"], [3, "ngSubmit"], ["appearance", "outline", 1, "full-width"], ["matPrefix", ""], ["matInput", "", "name", "username", "required", "", "minlength", "3", "placeholder", "Choose a username", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "email", "name", "email", "required", "", "email", "", "placeholder", "Enter your email", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "name", "password", "required", "", "minlength", "6", "placeholder", "Create a password", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", "name", "confirmPassword", "required", "", "placeholder", "Confirm your password", 3, "ngModelChange", "ngModel"], ["mat-raised-button", "", "color", "primary", "type", "submit", 1, "full-width", "submit-btn", 3, "disabled"], [1, "switch-text"], ["routerLink", "/login", 1, "link"], ["mat-icon-button", "", 1, "close-btn", 3, "click"], ["diameter", "20", 1, "inline-spinner"]], template: function RegisterComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "mat-card", 2)(2, "mat-card-header")(3, "mat-card-title", 3)(4, "mat-icon");
      \u0275\u0275text(5, "person_add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Register ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "mat-card-content");
      \u0275\u0275template(8, RegisterComponent_Conditional_8_Template, 7, 1, "div", 4);
      \u0275\u0275elementStart(9, "form", 5, 0);
      \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_9_listener() {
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
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.registerDto.username, $event) || (ctx.registerDto.username = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "mat-form-field", 6)(18, "mat-label");
      \u0275\u0275text(19, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "mat-icon", 7);
      \u0275\u0275text(21, "email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.registerDto.email, $event) || (ctx.registerDto.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "mat-form-field", 6)(24, "mat-label");
      \u0275\u0275text(25, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "mat-icon", 7);
      \u0275\u0275text(27, "lock");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 10);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_28_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.registerDto.password, $event) || (ctx.registerDto.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "mat-form-field", 6)(30, "mat-label");
      \u0275\u0275text(31, "Confirm Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "mat-icon", 7);
      \u0275\u0275text(33, "lock_outline");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_34_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.registerDto.confirmPassword, $event) || (ctx.registerDto.confirmPassword = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "button", 12);
      \u0275\u0275template(36, RegisterComponent_Conditional_36_Template, 2, 0)(37, RegisterComponent_Conditional_37_Template, 1, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "p", 13);
      \u0275\u0275text(39, " Already have an account? ");
      \u0275\u0275elementStart(40, "a", 14);
      \u0275\u0275text(41, "Login here");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const registerForm_r4 = \u0275\u0275reference(10);
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.errorMessage ? 8 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.registerDto.username);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.registerDto.email);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.registerDto.password);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.registerDto.confirmPassword);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", registerForm_r4.invalid || ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading ? 36 : 37);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MinLengthValidator,
    EmailValidator,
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
  ], styles: ["\n\n.register-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding-top: 32px;\n}\n.register-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 480px;\n  border-radius: 16px !important;\n  padding: 24px;\n}\n.card-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.5rem;\n  justify-content: center;\n  width: 100%;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  height: 48px;\n  font-size: 1rem;\n  border-radius: 24px !important;\n  margin-top: 8px;\n}\n.inline-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-right: 8px;\n}\n.switch-text[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 20px;\n  color: #666;\n}\n.link[_ngcontent-%COMP%] {\n  color: #3f51b5;\n  text-decoration: none;\n  font-weight: 500;\n}\n.link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.error-banner[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.close-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n/*# sourceMappingURL=register.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="register-container">\r
  <mat-card class="register-card">\r
    <mat-card-header>\r
      <mat-card-title class="card-title">\r
        <mat-icon>person_add</mat-icon>\r
        Register\r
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
      <form (ngSubmit)="onSubmit()" #registerForm="ngForm">\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Username</mat-label>\r
          <mat-icon matPrefix>person</mat-icon>\r
          <input matInput name="username" [(ngModel)]="registerDto.username" required minlength="3" placeholder="Choose a username" />\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Email</mat-label>\r
          <mat-icon matPrefix>email</mat-icon>\r
          <input matInput type="email" name="email" [(ngModel)]="registerDto.email" required email placeholder="Enter your email" />\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Password</mat-label>\r
          <mat-icon matPrefix>lock</mat-icon>\r
          <input matInput type="password" name="password" [(ngModel)]="registerDto.password" required minlength="6" placeholder="Create a password" />\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Confirm Password</mat-label>\r
          <mat-icon matPrefix>lock_outline</mat-icon>\r
          <input matInput type="password" name="confirmPassword" [(ngModel)]="registerDto.confirmPassword" required placeholder="Confirm your password" />\r
        </mat-form-field>\r
\r
        <button mat-raised-button color="primary" class="full-width submit-btn" type="submit" [disabled]="registerForm.invalid || loading">\r
          @if (loading) {\r
            <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
            Registering...\r
          } @else {\r
            Register\r
          }\r
        </button>\r
      </form>\r
\r
      <p class="switch-text">\r
        Already have an account?\r
        <a routerLink="/login" class="link">Login here</a>\r
      </p>\r
    </mat-card-content>\r
  </mat-card>\r
</div>\r
`, styles: ["/* src/app/components/register/register.component.css */\n.register-container {\n  display: flex;\n  justify-content: center;\n  padding-top: 32px;\n}\n.register-card {\n  width: 100%;\n  max-width: 480px;\n  border-radius: 16px !important;\n  padding: 24px;\n}\n.card-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.5rem;\n  justify-content: center;\n  width: 100%;\n}\n.full-width {\n  width: 100%;\n}\n.submit-btn {\n  height: 48px;\n  font-size: 1rem;\n  border-radius: 24px !important;\n  margin-top: 8px;\n}\n.inline-spinner {\n  display: inline-block;\n  margin-right: 8px;\n}\n.switch-text {\n  text-align: center;\n  margin-top: 20px;\n  color: #666;\n}\n.link {\n  color: #3f51b5;\n  text-decoration: none;\n  font-weight: 500;\n}\n.link:hover {\n  text-decoration: underline;\n}\n.error-banner {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.close-btn {\n  margin-left: auto;\n}\n/*# sourceMappingURL=register.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/components/register/register.component.ts", lineNumber: 25 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-76SX5OQT.js.map
