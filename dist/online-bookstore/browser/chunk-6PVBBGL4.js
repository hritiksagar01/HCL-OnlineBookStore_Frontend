import {
  environment
} from "./chunk-ZUYXF3FS.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-EJDZATAA.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZQXIL4N.js";

// src/app/services/book.service.ts
var BookService = class _BookService {
  http;
  apiUrl = `${environment.apiUrl}/Books`;
  constructor(http) {
    this.http = http;
  }
  getAll(category, search) {
    let params = new HttpParams();
    if (category)
      params = params.set("category", category);
    if (search)
      params = params.set("search", search);
    return this.http.get(this.apiUrl, { params });
  }
  getById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  getCategories() {
    return this.http.get(`${this.apiUrl}/categories`);
  }
  static \u0275fac = function BookService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BookService, factory: _BookService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BookService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  BookService
};
//# sourceMappingURL=chunk-6PVBBGL4.js.map
