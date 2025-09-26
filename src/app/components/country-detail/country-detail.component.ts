import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { CountriesService } from '../../services/countries.service';
import { Country } from '../../models/country.interface';

@Component({
  selector: 'app-country-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="country-detail-container" *ngIf="country">
      <!-- Header -->
      <div class="detail-header">
        <button class="back-button" (click)="goBack()">
          ← Voltar
        </button>
        <h1>{{ country.name.common }}</h1>
      </div>

      <!-- Main Content -->
      <div class="detail-content">
        <!-- Flag Section -->
        <div class="flag-section">
          <div class="flag-container">
            <img 
              [src]="country.flags.png" 
              [alt]="country.flags.alt || 'Bandeira de ' + country.name.common"
              class="country-flag"
            />
          </div>
          <div class="flag-info">
            <h2>{{ country.name.official }}</h2>
            <p class="flag-description" *ngIf="country.flags.alt">
              {{ country.flags.alt }}
            </p>
          </div>
        </div>

        <!-- Information Grid -->
        <div class="info-grid">
          <!-- Basic Information -->
          <div class="info-section">
            <h3>Informações Básicas</h3>
            <div class="info-items">
              <div class="info-item">
                <span class="info-label">🏛️ Capital:</span>
                <span class="info-value">{{ getCapital() }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">🌍 Região:</span>
                <span class="info-value">{{ country.region }}</span>
              </div>
              <div class="info-item" *ngIf="country.subregion">
                <span class="info-label">📍 Sub-região:</span>
                <span class="info-value">{{ country.subregion }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">👥 População:</span>
                <span class="info-value">{{ formatPopulation(country.population) }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">📏 Área:</span>
                <span class="info-value">{{ formatArea(country.area) }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">🏷️ Códigos:</span>
                <span class="info-value">{{ country.cca2 }} / {{ country.cca3 }}</span>
              </div>
            </div>
          </div>

          <!-- Languages -->
          <div class="info-section" *ngIf="country.languages">
            <h3>Idiomas</h3>
            <div class="language-tags">
              <span 
                *ngFor="let lang of getLanguages()" 
                class="language-tag"
              >
                {{ lang }}
              </span>
            </div>
          </div>

          <!-- Currencies -->
          <div class="info-section" *ngIf="country.currencies">
            <h3>Moedas</h3>
            <div class="currency-list">
              <div 
                *ngFor="let currency of getCurrencies()" 
                class="currency-item"
              >
                <span class="currency-name">{{ currency.name }}</span>
                <span class="currency-symbol" *ngIf="currency.symbol">
                  ({{ currency.symbol }})
                </span>
              </div>
            </div>
          </div>

          <!-- Borders -->
          <div class="info-section" *ngIf="country.borders && country.borders.length > 0">
            <h3>Países Fronteiriços</h3>
            <div class="border-tags">
              <button 
                *ngFor="let border of country.borders" 
                class="border-tag"
                (click)="navigateToCountry(border)"
              >
                {{ border }}
              </button>
            </div>
          </div>

          <!-- Timezones -->
          <div class="info-section" *ngIf="country.timezones">
            <h3>Fusos Horários</h3>
            <div class="timezone-list">
              <span 
                *ngFor="let timezone of country.timezones" 
                class="timezone-tag"
              >
                {{ timezone }}
              </span>
            </div>
          </div>

          <!-- Maps -->
          <div class="info-section">
            <h3>Mapas</h3>
            <div class="map-links">
              <a 
                [href]="country.maps.googleMaps" 
                target="_blank" 
                class="map-link google-maps"
              >
                🗺️ Ver no Google Maps
              </a>
              <a 
                [href]="country.maps.openStreetMaps" 
                target="_blank" 
                class="map-link osm"
              >
                🌐 Ver no OpenStreetMap
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div *ngIf="!country && !error" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Carregando informações do país...</p>
    </div>

    <!-- Error State -->
    <div *ngIf="error" class="error-container">
      <div class="error-icon">⚠️</div>
      <h3>País não encontrado</h3>
      <p>{{ error }}</p>
      <button class="back-button" (click)="goBack()">
        Voltar à lista
      </button>
    </div>
  `,
  styles: [`
    .country-detail-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    .detail-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e5e7eb;
    }

    .back-button {
      background: #3b82f6;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .back-button:hover {
      background: #2563eb;
      transform: translateY(-1px);
    }

    .detail-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1f2937;
      margin: 0;
    }

    .detail-content {
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }

    .flag-section {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 2rem;
      align-items: center;
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .flag-container {
      position: relative;
      overflow: hidden;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .country-flag {
      width: 100%;
      height: auto;
      max-height: 300px;
      object-fit: cover;
      display: block;
    }

    .flag-info h2 {
      font-size: 2rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 1rem;
    }

    .flag-description {
      font-size: 1.125rem;
      color: #6b7280;
      line-height: 1.6;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .info-section {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .info-section h3 {
      font-size: 1.25rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #f3f4f6;
    }

    .info-items {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0;
    }

    .info-label {
      font-weight: 500;
      color: #374151;
      flex: 1;
    }

    .info-value {
      font-weight: 600;
      color: #1f2937;
      text-align: right;
    }

    .language-tags,
    .timezone-list,
    .border-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .language-tag,
    .timezone-tag {
      background: #dbeafe;
      color: #1e40af;
      padding: 0.375rem 0.75rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .border-tag {
      background: #f3f4f6;
      color: #374151;
      border: 1px solid #d1d5db;
      padding: 0.375rem 0.75rem;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .border-tag:hover {
      background: #e5e7eb;
      border-color: #9ca3af;
    }

    .currency-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .currency-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem;
      background: #f9fafb;
      border-radius: 6px;
    }

    .currency-name {
      font-weight: 500;
      color: #1f2937;
    }

    .currency-symbol {
      color: #6b7280;
      font-weight: 600;
    }

    .map-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .map-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .google-maps {
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fcd34d;
    }

    .google-maps:hover {
      background: #fde68a;
      border-color: #f59e0b;
    }

    .osm {
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
    }

    .osm:hover {
      background: #d1fae5;
      border-color: #34d399;
    }

    .loading-container,
    .error-container {
      text-align: center;
      padding: 3rem;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f4f6;
      border-top: 4px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-container {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 12px;
      margin: 2rem auto;
      max-width: 500px;
    }

    .error-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error-container h3 {
      color: #dc2626;
      margin-bottom: 0.5rem;
    }

    .error-container p {
      color: #7f1d1d;
      margin-bottom: 1.5rem;
    }

    @media (max-width: 768px) {
      .country-detail-container {
        padding: 1rem;
      }

      .detail-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .detail-header h1 {
        font-size: 2rem;
      }

      .flag-section {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }

      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
      }

      .info-value {
        text-align: left;
      }
    }
  `]
})
export class CountryDetailComponent implements OnInit, OnDestroy {
  country: Country | null = null;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private countriesService: CountriesService
  ) {}

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const countryCode = params['code'];
        if (countryCode) {
          this.loadCountry(countryCode);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadCountry(code: string): void {
    this.error = null;
    this.country = null;

    this.countriesService.getCountryByCode(code)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (countries) => {
          if (countries && countries.length > 0) {
            this.country = countries[0];
          } else {
            this.error = 'País não encontrado';
          }
        },
        error: (error) => {
          this.error = error.message || 'Erro ao carregar informações do país';
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  navigateToCountry(countryCode: string): void {
    this.router.navigate(['/country', countryCode]);
  }

  getCapital(): string {
    return this.country?.capital?.join(', ') || 'N/A';
  }

  getLanguages(): string[] {
    if (!this.country?.languages) return [];
    return Object.values(this.country.languages);
  }

  getCurrencies(): Array<{name: string, symbol?: string}> {
    if (!this.country?.currencies) return [];
    return Object.values(this.country.currencies);
  }

  formatPopulation(population: number): string {
    return new Intl.NumberFormat('pt-BR').format(population);
  }

  formatArea(area: number): string {
    return new Intl.NumberFormat('pt-BR').format(area) + ' km²';
  }
}

