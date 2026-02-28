import {
  environment
} from "./chunk-ZUYXF3FS.js";
import {
  HttpClient
} from "./chunk-EJDZATAA.js";
import {
  BehaviorSubject,
  Injectable,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZQXIL4N.js";

// src/app/services/auth.service.ts
var AuthService = class _AuthService {
  http;
  apiUrl = `${environment.apiUrl}/Auth`;
  currentUserSubject = new BehaviorSubject(null);
  currentUser$ = this.currentUserSubject.asObservable();
  constructor(http) {
    this.http = http;
    this.loadUserFromStorage();
  }
  loadUserFromStorage() {
    const userData = localStorage.getItem("user");
    if (userData) {
      this.currentUserSubject.next(JSON.parse(userData));
    }
  }
  register(dto) {
    return this.http.post(`${this.apiUrl}/register`, dto).pipe(tap((response) => this.handleAuth(response)));
  }
  login(dto) {
    return this.http.post(`${this.apiUrl}/login`, dto).pipe(tap((response) => this.handleAuth(response)));
  }
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.currentUserSubject.next(null);
  }
  getToken() {
    return localStorage.getItem("token");
  }
  isLoggedIn() {
    return !!this.getToken();
  }
  isAdmin() {
    const user = this.currentUserSubject.value;
    return user?.role === "Admin";
  }
  getCurrentUser() {
    return this.currentUserSubject.value;
  }
  handleAuth(response) {
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-5EIB5LAQ.js.map
