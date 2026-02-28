import {
  environment
} from "./chunk-ZUYXF3FS.js";
import {
  HttpClient
} from "./chunk-EJDZATAA.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZQXIL4N.js";

// src/app/services/admin.service.ts
var AdminService = class _AdminService {
  http;
  apiUrl = `${environment.apiUrl}/Admin`;
  constructor(http) {
    this.http = http;
  }
  // Book Management
  createBook(dto) {
    return this.http.post(`${this.apiUrl}/books`, dto);
  }
  updateBook(id, dto) {
    return this.http.put(`${this.apiUrl}/books/${id}`, dto);
  }
  deleteBook(id) {
    return this.http.delete(`${this.apiUrl}/books/${id}`);
  }
  // Review Management
  getAllReviews() {
    return this.http.get(`${this.apiUrl}/reviews`);
  }
  deleteReview(id) {
    return this.http.delete(`${this.apiUrl}/reviews/${id}`);
  }
  static \u0275fac = function AdminService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminService, factory: _AdminService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AdminService
};
//# sourceMappingURL=chunk-RI2EFSHR.js.map
