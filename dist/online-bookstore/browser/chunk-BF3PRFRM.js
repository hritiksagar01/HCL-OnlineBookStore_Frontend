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
  MatChipAvatar,
  MatChipSet,
  MatChipsModule
} from "./chunk-UJ5X6BGM.js";
import {
  BookService
} from "./chunk-6PVBBGL4.js";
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
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-ONPOTARA.js";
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
import {
  environment
} from "./chunk-ZUYXF3FS.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
  HttpClient,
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
  Injectable,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZQXIL4N.js";

// src/app/services/review.service.ts
var ReviewService = class _ReviewService {
  http;
  apiUrl = `${environment.apiUrl}/Reviews`;
  constructor(http) {
    this.http = http;
  }
  getByBookId(bookId) {
    return this.http.get(`${this.apiUrl}/book/${bookId}`);
  }
  create(dto) {
    return this.http.post(this.apiUrl, dto);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static \u0275fac = function ReviewService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReviewService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReviewService, factory: _ReviewService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReviewService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/components/book-detail/book-detail.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function BookDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 2);
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-chip", 15)(1, "mat-icon", 30);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" In Stock (", ctx_r0.book.stock, ") ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-chip", 16)(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Out of Stock ");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_25_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "star");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_25_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 32);
    \u0275\u0275text(1, "star_border");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275repeaterCreate(1, BookDetailComponent_Conditional_1_Conditional_25_For_2_Template, 2, 0, "mat-icon", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(3, BookDetailComponent_Conditional_1_Conditional_25_For_4_Template, 2, 0, "mat-icon", 32, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(5, "span", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.getStarArray(ctx_r0.roundedAvgRating));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.getEmptyStarArray(ctx_r0.roundedAvgRating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("(", ctx_r0.averageRating, " / 5 - ", ctx_r0.reviews.length, " reviews)");
  }
}
function BookDetailComponent_Conditional_1_Conditional_30_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 38);
    \u0275\u0275text(1, " Adding... ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_30_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Add to Cart ");
    \u0275\u0275elementContainerEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 34)(2, "button", 35);
    \u0275\u0275listener("click", function BookDetailComponent_Conditional_1_Conditional_30_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.quantity > 1 ? ctx_r0.quantity = ctx_r0.quantity - 1 : null);
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 36);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 35);
    \u0275\u0275listener("click", function BookDetailComponent_Conditional_1_Conditional_30_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.quantity < ctx_r0.book.stock ? ctx_r0.quantity = ctx_r0.quantity + 1 : null);
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "add");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "button", 37);
    \u0275\u0275listener("click", function BookDetailComponent_Conditional_1_Conditional_30_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.addToCart());
    });
    \u0275\u0275template(11, BookDetailComponent_Conditional_1_Conditional_30_Conditional_11_Template, 2, 0)(12, BookDetailComponent_Conditional_1_Conditional_30_Conditional_12_Template, 4, 0, "ng-container");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.quantity);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.addingToCart);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.addingToCart ? 11 : 12);
  }
}
function BookDetailComponent_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.cartMessage, " ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "No reviews yet. Be the first to review this book!");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_40_For_1_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 44);
    \u0275\u0275text(1, "star");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_40_For_1_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 45);
    \u0275\u0275text(1, "star_border");
    \u0275\u0275elementEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_40_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 39)(1, "mat-card-content")(2, "div", 40)(3, "div")(4, "strong", 41)(5, "mat-icon", 42);
    \u0275\u0275text(6, "person");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 43);
    \u0275\u0275repeaterCreate(9, BookDetailComponent_Conditional_1_Conditional_40_For_1_For_10_Template, 2, 0, "mat-icon", 44, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275repeaterCreate(11, BookDetailComponent_Conditional_1_Conditional_40_For_1_For_12_Template, 2, 0, "mat-icon", 45, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "span", 46);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 47);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const review_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", review_r3.username, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.getStarArray(review_r3.rating));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.getEmptyStarArray(review_r3.rating));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 3, review_r3.createdAt, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(review_r3.comment);
  }
}
function BookDetailComponent_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, BookDetailComponent_Conditional_1_Conditional_40_For_1_Template, 18, 6, "mat-card", 39, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r0.reviews);
  }
}
function BookDetailComponent_Conditional_1_Conditional_42_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.reviewError, " ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_42_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.reviewSuccess, " ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_42_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 38);
    \u0275\u0275text(1, " Submitting... ");
  }
}
function BookDetailComponent_Conditional_1_Conditional_42_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Submit Review ");
    \u0275\u0275elementContainerEnd();
  }
}
function BookDetailComponent_Conditional_1_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-card", 28)(1, "mat-card-header")(2, "mat-card-title");
    \u0275\u0275text(3, "Write a Review");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "mat-card-content");
    \u0275\u0275template(5, BookDetailComponent_Conditional_1_Conditional_42_Conditional_5_Template, 4, 1, "div", 48)(6, BookDetailComponent_Conditional_1_Conditional_42_Conditional_6_Template, 4, 1, "div", 21);
    \u0275\u0275elementStart(7, "form", 49, 0);
    \u0275\u0275listener("ngSubmit", function BookDetailComponent_Conditional_1_Conditional_42_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.submitReview());
    });
    \u0275\u0275elementStart(9, "mat-form-field", 50)(10, "mat-label");
    \u0275\u0275text(11, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-select", 51);
    \u0275\u0275twoWayListener("ngModelChange", function BookDetailComponent_Conditional_1_Conditional_42_Template_mat_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.newReview.rating, $event) || (ctx_r0.newReview.rating = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(13, "mat-option", 52);
    \u0275\u0275text(14, "5 - Excellent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-option", 52);
    \u0275\u0275text(16, "4 - Very Good");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-option", 52);
    \u0275\u0275text(18, "3 - Good");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-option", 52);
    \u0275\u0275text(20, "2 - Fair");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "mat-option", 52);
    \u0275\u0275text(22, "1 - Poor");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "mat-form-field", 50)(24, "mat-label");
    \u0275\u0275text(25, "Comment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "textarea", 53);
    \u0275\u0275twoWayListener("ngModelChange", function BookDetailComponent_Conditional_1_Conditional_42_Template_textarea_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.newReview.comment, $event) || (ctx_r0.newReview.comment = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 54);
    \u0275\u0275template(28, BookDetailComponent_Conditional_1_Conditional_42_Conditional_28_Template, 2, 0)(29, BookDetailComponent_Conditional_1_Conditional_42_Conditional_29_Template, 4, 0, "ng-container");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const reviewForm_r5 = \u0275\u0275reference(8);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.reviewError ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.reviewSuccess ? 6 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newReview.rating);
    \u0275\u0275advance();
    \u0275\u0275property("value", 5);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 4);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newReview.comment);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", reviewForm_r5.invalid || ctx_r0.submittingReview);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.submittingReview ? 28 : 29);
  }
}
function BookDetailComponent_Conditional_1_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 29)(1, "mat-card-content", 55)(2, "mat-icon", 56);
    \u0275\u0275text(3, "rate_review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Please login to write a review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 57);
    \u0275\u0275text(7, "Login");
    \u0275\u0275elementEnd()()();
  }
}
function BookDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "a", 4);
    \u0275\u0275text(2, "Home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 5);
    \u0275\u0275text(4, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 6);
    \u0275\u0275text(6, "Books");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 5);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 8)(12, "div", 9);
    \u0275\u0275element(13, "img", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 11)(15, "h1", 12);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 13);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 14)(20, "mat-chip-set")(21, "mat-chip");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, BookDetailComponent_Conditional_1_Conditional_23_Template, 4, 1, "mat-chip", 15)(24, BookDetailComponent_Conditional_1_Conditional_24_Template, 4, 0, "mat-chip", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, BookDetailComponent_Conditional_1_Conditional_25_Template, 7, 2, "div", 17);
    \u0275\u0275elementStart(26, "div", 18);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 19);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, BookDetailComponent_Conditional_1_Conditional_30_Template, 13, 3, "div", 20)(31, BookDetailComponent_Conditional_1_Conditional_31_Template, 4, 1, "div", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(32, "mat-divider", 22);
    \u0275\u0275elementStart(33, "div", 23)(34, "div", 24)(35, "h3", 25)(36, "mat-icon");
    \u0275\u0275text(37, "rate_review");
    \u0275\u0275elementEnd();
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, BookDetailComponent_Conditional_1_Conditional_39_Template, 2, 0, "p", 26)(40, BookDetailComponent_Conditional_1_Conditional_40_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 27);
    \u0275\u0275template(42, BookDetailComponent_Conditional_1_Conditional_42_Template, 30, 11, "mat-card", 28)(43, BookDetailComponent_Conditional_1_Conditional_43_Template, 8, 0, "mat-card", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r0.book.title);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r0.book.coverImageUrl || "https://via.placeholder.com/400x550?text=No+Cover", \u0275\u0275sanitizeUrl)("alt", ctx_r0.book.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.book.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("by ", ctx_r0.book.author, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.book.category);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.book.stock > 0 ? 23 : 24);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.reviews.length > 0 ? 25 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", ctx_r0.book.price.toFixed(2), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.book.description);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.book.stock > 0 ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.cartMessage ? 31 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" Reviews (", ctx_r0.reviews.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.reviews.length === 0 ? 39 : 40);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.authService.isLoggedIn() ? 42 : 43);
  }
}
var BookDetailComponent = class _BookDetailComponent {
  route;
  router;
  bookService;
  cartService;
  reviewService;
  authService;
  book = null;
  reviews = [];
  loading = true;
  quantity = 1;
  addingToCart = false;
  cartMessage = "";
  // Review form
  newReview = { bookId: 0, rating: 5, comment: "" };
  submittingReview = false;
  reviewError = "";
  reviewSuccess = "";
  constructor(route, router, bookService, cartService, reviewService, authService) {
    this.route = route;
    this.router = router;
    this.bookService = bookService;
    this.cartService = cartService;
    this.reviewService = reviewService;
    this.authService = authService;
  }
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    if (!id) {
      this.router.navigate(["/books"]);
      return;
    }
    this.loadBook(id);
    this.loadReviews(id);
  }
  loadBook(id) {
    this.bookService.getById(id).subscribe({
      next: (book) => {
        this.book = book;
        this.newReview.bookId = book.id;
        this.loading = false;
      },
      error: () => {
        this.router.navigate(["/books"]);
      }
    });
  }
  loadReviews(bookId) {
    this.reviewService.getByBookId(bookId).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
      }
    });
  }
  addToCart() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(["/login"]);
      return;
    }
    if (!this.book)
      return;
    this.addingToCart = true;
    this.cartMessage = "";
    this.cartService.addToCart({ bookId: this.book.id, quantity: this.quantity }).subscribe({
      next: () => {
        this.cartMessage = "Added to cart successfully!";
        this.addingToCart = false;
        setTimeout(() => this.cartMessage = "", 3e3);
      },
      error: () => {
        this.cartMessage = "Failed to add to cart.";
        this.addingToCart = false;
      }
    });
  }
  submitReview() {
    this.submittingReview = true;
    this.reviewError = "";
    this.reviewSuccess = "";
    this.reviewService.create(this.newReview).subscribe({
      next: () => {
        this.reviewSuccess = "Review submitted successfully!";
        this.newReview.comment = "";
        this.newReview.rating = 5;
        this.submittingReview = false;
        this.loadReviews(this.book.id);
      },
      error: (err) => {
        this.reviewError = err.error?.message || "Failed to submit review.";
        this.submittingReview = false;
      }
    });
  }
  Math = Math;
  getStarArray(rating) {
    return Array(Math.round(rating)).fill(0);
  }
  getEmptyStarArray(rating) {
    return Array(5 - Math.round(rating)).fill(0);
  }
  get averageRating() {
    if (this.reviews.length === 0)
      return 0;
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round(sum / this.reviews.length * 10) / 10;
  }
  get roundedAvgRating() {
    return Math.round(this.averageRating);
  }
  static \u0275fac = function BookDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(BookService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ReviewService), \u0275\u0275directiveInject(AuthService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookDetailComponent, selectors: [["app-book-detail"]], decls: 2, vars: 1, consts: [["reviewForm", "ngForm"], [1, "loading-container"], ["diameter", "48"], [1, "breadcrumb-nav"], ["routerLink", "/", 1, "crumb-link"], [1, "crumb-sep"], ["routerLink", "/books", 1, "crumb-link"], [1, "crumb-current"], [1, "detail-layout"], [1, "image-section"], [1, "book-image", 3, "src", "alt"], [1, "info-section"], [1, "book-title"], [1, "book-author"], [1, "chips-row"], ["highlighted", "", 1, "stock-chip", "in-stock"], ["highlighted", "", 1, "stock-chip", "out-stock"], [1, "rating-row"], [1, "book-price"], [1, "book-description"], [1, "cart-controls"], [1, "success-banner"], [1, "section-divider"], [1, "reviews-layout"], [1, "reviews-list"], [1, "section-title"], [1, "no-reviews"], [1, "review-form-section"], [1, "review-form-card"], ["appearance", "outlined", 1, "login-prompt"], ["matChipAvatar", ""], [1, "star", "filled"], [1, "star", "empty"], [1, "rating-text"], [1, "qty-control"], ["mat-icon-button", "", 3, "click"], [1, "qty-value"], ["mat-raised-button", "", "color", "primary", 1, "add-cart-btn", 3, "click", "disabled"], ["diameter", "20", 1, "inline-spinner"], ["appearance", "outlined", 1, "review-card"], [1, "review-header"], [1, "reviewer-name"], [1, "reviewer-icon"], [1, "review-stars"], [1, "star", "filled", "small-star"], [1, "star", "empty", "small-star"], [1, "review-date"], [1, "review-comment"], [1, "error-banner"], [3, "ngSubmit"], ["appearance", "outline", 1, "full-width"], ["name", "rating", "required", "", 3, "ngModelChange", "ngModel"], [3, "value"], ["matInput", "", "name", "comment", "required", "", "rows", "4", "placeholder", "Share your thoughts...", 3, "ngModelChange", "ngModel"], ["mat-raised-button", "", "color", "primary", "type", "submit", 1, "full-width", 3, "disabled"], [1, "prompt-content"], [1, "prompt-icon"], ["mat-stroked-button", "", "color", "primary", "routerLink", "/login"]], template: function BookDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, BookDetailComponent_Conditional_0_Template, 2, 0, "div", 1)(1, BookDetailComponent_Conditional_1_Template, 44, 15);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.loading ? 0 : ctx.book ? 1 : -1);
    }
  }, dependencies: [
    CommonModule,
    DatePipe,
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
    MatButtonModule,
    MatAnchor,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatChipsModule,
    MatChip,
    MatChipAvatar,
    MatChipSet,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatInputModule,
    MatInput,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatDividerModule,
    MatDivider,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.breadcrumb-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-bottom: 24px;\n  font-size: 0.9rem;\n}\n.crumb-link[_ngcontent-%COMP%] {\n  color: #3f51b5;\n  text-decoration: none;\n}\n.crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #999;\n}\n.crumb-current[_ngcontent-%COMP%] {\n  color: #666;\n}\n.detail-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 350px 1fr;\n  gap: 40px;\n  align-items: start;\n}\n.book-image[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 16px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);\n}\n.book-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n  color: #222;\n}\n.book-author[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #666;\n  margin-bottom: 16px;\n}\n.chips-row[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.rating-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.star.filled[_ngcontent-%COMP%] {\n  color: #ffc107;\n}\n.star.empty[_ngcontent-%COMP%] {\n  color: #ddd;\n}\n.small-star[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.rating-text[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  color: #666;\n  font-size: 0.9rem;\n}\n.book-price[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  color: #3f51b5;\n  margin-bottom: 16px;\n}\n.book-description[_ngcontent-%COMP%] {\n  color: #555;\n  line-height: 1.7;\n  margin-bottom: 24px;\n}\n.cart-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.qty-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.qty-value[_ngcontent-%COMP%] {\n  padding: 0 16px;\n  font-size: 1.1rem;\n  font-weight: 600;\n  min-width: 48px;\n  text-align: center;\n}\n.add-cart-btn[_ngcontent-%COMP%] {\n  padding: 8px 24px;\n  border-radius: 24px !important;\n}\n.success-banner[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n  padding: 12px 16px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 12px;\n}\n.error-banner[_ngcontent-%COMP%] {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.section-divider[_ngcontent-%COMP%] {\n  margin: 40px 0;\n}\n.reviews-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 32px;\n  align-items: start;\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.3rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n}\n.no-reviews[_ngcontent-%COMP%] {\n  color: #999;\n}\n.review-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  border-radius: 12px !important;\n}\n.review-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n}\n.reviewer-name[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.reviewer-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.review-stars[_ngcontent-%COMP%] {\n  margin-top: 4px;\n}\n.review-date[_ngcontent-%COMP%] {\n  color: #999;\n  font-size: 0.85rem;\n}\n.review-comment[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  color: #555;\n  line-height: 1.6;\n}\n.review-form-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.inline-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-right: 8px;\n}\n.login-prompt[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n}\n.prompt-content[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n}\n.prompt-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #999;\n  margin-bottom: 8px;\n}\n@media (max-width: 768px) {\n  .detail-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .book-image[_ngcontent-%COMP%] {\n    max-width: 300px;\n    margin: 0 auto;\n    display: block;\n  }\n  .reviews-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=book-detail.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookDetailComponent, [{
    type: Component,
    args: [{ selector: "app-book-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatChipsModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatDividerModule,
      MatProgressSpinnerModule
    ], template: `@if (loading) {\r
  <div class="loading-container">\r
    <mat-spinner diameter="48"></mat-spinner>\r
  </div>\r
} @else if (book) {\r
  <!-- Breadcrumb -->\r
  <div class="breadcrumb-nav">\r
    <a routerLink="/" class="crumb-link">Home</a>\r
    <mat-icon class="crumb-sep">chevron_right</mat-icon>\r
    <a routerLink="/books" class="crumb-link">Books</a>\r
    <mat-icon class="crumb-sep">chevron_right</mat-icon>\r
    <span class="crumb-current">{{ book.title }}</span>\r
  </div>\r
\r
  <div class="detail-layout">\r
    <!-- Book Image -->\r
    <div class="image-section">\r
      <img\r
        [src]="book.coverImageUrl || 'https://via.placeholder.com/400x550?text=No+Cover'"\r
        class="book-image"\r
        [alt]="book.title"\r
      />\r
    </div>\r
\r
    <!-- Book Details -->\r
    <div class="info-section">\r
      <h1 class="book-title">{{ book.title }}</h1>\r
      <p class="book-author">by {{ book.author }}</p>\r
\r
      <div class="chips-row">\r
        <mat-chip-set>\r
          <mat-chip>{{ book.category }}</mat-chip>\r
          @if (book.stock > 0) {\r
            <mat-chip class="stock-chip in-stock" highlighted>\r
              <mat-icon matChipAvatar>check_circle</mat-icon>\r
              In Stock ({{ book.stock }})\r
            </mat-chip>\r
          } @else {\r
            <mat-chip class="stock-chip out-stock" highlighted>\r
              <mat-icon matChipAvatar>cancel</mat-icon>\r
              Out of Stock\r
            </mat-chip>\r
          }\r
        </mat-chip-set>\r
      </div>\r
\r
      @if (reviews.length > 0) {\r
        <div class="rating-row">\r
          @for (star of getStarArray(roundedAvgRating); track $index) {\r
            <mat-icon class="star filled">star</mat-icon>\r
          }\r
          @for (star of getEmptyStarArray(roundedAvgRating); track $index) {\r
            <mat-icon class="star empty">star_border</mat-icon>\r
          }\r
          <span class="rating-text">({{ averageRating }} / 5 - {{ reviews.length }} reviews)</span>\r
        </div>\r
      }\r
\r
      <div class="book-price">\${{ book.price.toFixed(2) }}</div>\r
\r
      <p class="book-description">{{ book.description }}</p>\r
\r
      <!-- Add to Cart -->\r
      @if (book.stock > 0) {\r
        <div class="cart-controls">\r
          <div class="qty-control">\r
            <button mat-icon-button (click)="quantity > 1 ? quantity = quantity - 1 : null">\r
              <mat-icon>remove</mat-icon>\r
            </button>\r
            <span class="qty-value">{{ quantity }}</span>\r
            <button mat-icon-button (click)="quantity < book.stock ? quantity = quantity + 1 : null">\r
              <mat-icon>add</mat-icon>\r
            </button>\r
          </div>\r
          <button mat-raised-button color="primary" class="add-cart-btn" (click)="addToCart()" [disabled]="addingToCart">\r
            @if (addingToCart) {\r
              <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
              Adding...\r
            } @else {\r
              <ng-container>\r
                <mat-icon>add_shopping_cart</mat-icon>\r
                Add to Cart\r
              </ng-container>\r
            }\r
          </button>\r
        </div>\r
      }\r
\r
      @if (cartMessage) {\r
        <div class="success-banner">\r
          <mat-icon>check_circle</mat-icon>\r
          {{ cartMessage }}\r
        </div>\r
      }\r
    </div>\r
  </div>\r
\r
  <mat-divider class="section-divider"></mat-divider>\r
\r
  <!-- Reviews Section -->\r
  <div class="reviews-layout">\r
    <div class="reviews-list">\r
      <h3 class="section-title">\r
        <mat-icon>rate_review</mat-icon>\r
        Reviews ({{ reviews.length }})\r
      </h3>\r
\r
      @if (reviews.length === 0) {\r
        <p class="no-reviews">No reviews yet. Be the first to review this book!</p>\r
      } @else {\r
        @for (review of reviews; track review.id) {\r
          <mat-card class="review-card" appearance="outlined">\r
            <mat-card-content>\r
              <div class="review-header">\r
                <div>\r
                  <strong class="reviewer-name">\r
                    <mat-icon class="reviewer-icon">person</mat-icon>\r
                    {{ review.username }}\r
                  </strong>\r
                  <div class="review-stars">\r
                    @for (star of getStarArray(review.rating); track $index) {\r
                      <mat-icon class="star filled small-star">star</mat-icon>\r
                    }\r
                    @for (star of getEmptyStarArray(review.rating); track $index) {\r
                      <mat-icon class="star empty small-star">star_border</mat-icon>\r
                    }\r
                  </div>\r
                </div>\r
                <span class="review-date">{{ review.createdAt | date: 'mediumDate' }}</span>\r
              </div>\r
              <p class="review-comment">{{ review.comment }}</p>\r
            </mat-card-content>\r
          </mat-card>\r
        }\r
      }\r
    </div>\r
\r
    <!-- Review Form -->\r
    <div class="review-form-section">\r
      @if (authService.isLoggedIn()) {\r
        <mat-card class="review-form-card">\r
          <mat-card-header>\r
            <mat-card-title>Write a Review</mat-card-title>\r
          </mat-card-header>\r
          <mat-card-content>\r
            @if (reviewError) {\r
              <div class="error-banner">\r
                <mat-icon>error</mat-icon> {{ reviewError }}\r
              </div>\r
            }\r
            @if (reviewSuccess) {\r
              <div class="success-banner">\r
                <mat-icon>check_circle</mat-icon> {{ reviewSuccess }}\r
              </div>\r
            }\r
\r
            <form (ngSubmit)="submitReview()" #reviewForm="ngForm">\r
              <mat-form-field appearance="outline" class="full-width">\r
                <mat-label>Rating</mat-label>\r
                <mat-select name="rating" [(ngModel)]="newReview.rating" required>\r
                  <mat-option [value]="5">5 - Excellent</mat-option>\r
                  <mat-option [value]="4">4 - Very Good</mat-option>\r
                  <mat-option [value]="3">3 - Good</mat-option>\r
                  <mat-option [value]="2">2 - Fair</mat-option>\r
                  <mat-option [value]="1">1 - Poor</mat-option>\r
                </mat-select>\r
              </mat-form-field>\r
\r
              <mat-form-field appearance="outline" class="full-width">\r
                <mat-label>Comment</mat-label>\r
                <textarea matInput name="comment" [(ngModel)]="newReview.comment" required rows="4" placeholder="Share your thoughts..."></textarea>\r
              </mat-form-field>\r
\r
              <button mat-raised-button color="primary" class="full-width" type="submit" [disabled]="reviewForm.invalid || submittingReview">\r
                @if (submittingReview) {\r
                  <mat-spinner diameter="20" class="inline-spinner"></mat-spinner>\r
                  Submitting...\r
                } @else {\r
                  <ng-container>\r
                    <mat-icon>send</mat-icon>\r
                    Submit Review\r
                  </ng-container>\r
                }\r
              </button>\r
            </form>\r
          </mat-card-content>\r
        </mat-card>\r
      } @else {\r
        <mat-card class="login-prompt" appearance="outlined">\r
          <mat-card-content class="prompt-content">\r
            <mat-icon class="prompt-icon">rate_review</mat-icon>\r
            <p>Please login to write a review</p>\r
            <a mat-stroked-button color="primary" routerLink="/login">Login</a>\r
          </mat-card-content>\r
        </mat-card>\r
      }\r
    </div>\r
  </div>\r
}\r
`, styles: ["/* src/app/components/book-detail/book-detail.component.css */\n.loading-container {\n  display: flex;\n  justify-content: center;\n  padding: 64px 0;\n}\n.breadcrumb-nav {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-bottom: 24px;\n  font-size: 0.9rem;\n}\n.crumb-link {\n  color: #3f51b5;\n  text-decoration: none;\n}\n.crumb-link:hover {\n  text-decoration: underline;\n}\n.crumb-sep {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #999;\n}\n.crumb-current {\n  color: #666;\n}\n.detail-layout {\n  display: grid;\n  grid-template-columns: 350px 1fr;\n  gap: 40px;\n  align-items: start;\n}\n.book-image {\n  width: 100%;\n  border-radius: 16px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);\n}\n.book-title {\n  font-size: 2rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n  color: #222;\n}\n.book-author {\n  font-size: 1.1rem;\n  color: #666;\n  margin-bottom: 16px;\n}\n.chips-row {\n  margin-bottom: 16px;\n}\n.rating-row {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.star.filled {\n  color: #ffc107;\n}\n.star.empty {\n  color: #ddd;\n}\n.small-star {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.rating-text {\n  margin-left: 8px;\n  color: #666;\n  font-size: 0.9rem;\n}\n.book-price {\n  font-size: 2rem;\n  font-weight: 700;\n  color: #3f51b5;\n  margin-bottom: 16px;\n}\n.book-description {\n  color: #555;\n  line-height: 1.7;\n  margin-bottom: 24px;\n}\n.cart-controls {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n.qty-control {\n  display: flex;\n  align-items: center;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.qty-value {\n  padding: 0 16px;\n  font-size: 1.1rem;\n  font-weight: 600;\n  min-width: 48px;\n  text-align: center;\n}\n.add-cart-btn {\n  padding: 8px 24px;\n  border-radius: 24px !important;\n}\n.success-banner {\n  background: #e8f5e9;\n  color: #2e7d32;\n  padding: 12px 16px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 12px;\n}\n.error-banner {\n  background: #fdecea;\n  color: #d32f2f;\n  padding: 12px 16px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.section-divider {\n  margin: 40px 0;\n}\n.reviews-layout {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 32px;\n  align-items: start;\n}\n.section-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.3rem;\n  font-weight: 600;\n  margin-bottom: 20px;\n}\n.no-reviews {\n  color: #999;\n}\n.review-card {\n  margin-bottom: 16px;\n  border-radius: 12px !important;\n}\n.review-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n}\n.reviewer-name {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.reviewer-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.review-stars {\n  margin-top: 4px;\n}\n.review-date {\n  color: #999;\n  font-size: 0.85rem;\n}\n.review-comment {\n  margin-top: 12px;\n  color: #555;\n  line-height: 1.6;\n}\n.review-form-card {\n  border-radius: 16px !important;\n}\n.full-width {\n  width: 100%;\n}\n.inline-spinner {\n  display: inline-block;\n  margin-right: 8px;\n}\n.login-prompt {\n  border-radius: 16px !important;\n}\n.prompt-content {\n  text-align: center;\n  padding: 24px;\n}\n.prompt-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #999;\n  margin-bottom: 8px;\n}\n@media (max-width: 768px) {\n  .detail-layout {\n    grid-template-columns: 1fr;\n  }\n  .book-image {\n    max-width: 300px;\n    margin: 0 auto;\n    display: block;\n  }\n  .reviews-layout {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=book-detail.component.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: BookService }, { type: CartService }, { type: ReviewService }, { type: AuthService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookDetailComponent, { className: "BookDetailComponent", filePath: "src/app/components/book-detail/book-detail.component.ts", lineNumber: 33 });
})();
export {
  BookDetailComponent
};
//# sourceMappingURL=chunk-BF3PRFRM.js.map
