import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <div class="app-layout">
      <app-navbar />
      <main class="app-content">
        <div class="content-container">
          <router-outlet />
        </div>
      </main>
      <footer class="app-footer">
        <span>&copy; 2026 Online Bookstore. All rights reserved.</span>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    .app-layout {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .app-content {
      flex: 1;
      padding: 32px 0 48px;
      background: #f5f5f5;
    }
    .content-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .app-footer {
      background: #1a1a2e;
      color: rgba(255,255,255,0.7);
      padding: 20px 24px;
      text-align: center;
      font-size: 14px;
    }
  `]
})
export class AppComponent {
  title = 'Online Bookstore';
}
