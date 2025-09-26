import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-content">
        <!-- Logo e Título -->
        <div class="logo">
          <div class="logo-icon">
            <span>🌍</span>
          </div>
          <div class="logo-text">
            <h1>world Explorer</h1>
            <p>Explore países do mundo</p>
          </div>
        </div>

        <!-- Informações do Autor -->
        <div class="author-info">
          <div class="author-text">
            <p>Samuel Gonçalves de Sousa</p>
            <span>Desenvolvedor</span>
          </div>
          <div class="author-avatar">
            <span>SG</span>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent {
  isMobileMenuOpen = false;

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}

