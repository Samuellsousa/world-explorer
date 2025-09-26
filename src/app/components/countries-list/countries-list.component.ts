import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subject, BehaviorSubject, combineLatest } from 'rxjs';
import { map, takeUntil, startWith } from 'rxjs/operators';
import { CountriesService } from '../../services/countries.service';
import { Country, CountrySearchFilters } from '../../models/country.interface';
import { CountryCardComponent } from '../country-card/country-card.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { FiltersComponent } from '../filters/filters.component';

@Component({
  selector: 'app-countries-list',
  standalone: true,
  imports: [CommonModule, CountryCardComponent, SearchBarComponent, FiltersComponent],
  template: `
    <div class="countries-list-container">
      <!-- Estatísticas -->
      <div class="stats-section">
        <h2>Países do Mundo</h2>
        <p class="stats-description">
          Explore informações detalhadas sobre {{ (filteredCountries$ | async)?.length || 0 }} países
        </p>
        
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">🌍</div>
            <div class="stat-content">
              <div class="stat-label">Total de Países</div>
              <div class="stat-value">{{ totalCountries }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">📍</div>
            <div class="stat-content">
              <div class="stat-label">Regiões</div>
              <div class="stat-value">{{ totalRegions }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-content">
              <div class="stat-label">População Total</div>
              <div class="stat-value">{{ formatPopulation(totalPopulation) }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">🗺️</div>
            <div class="stat-content">
              <div class="stat-label">Exibindo</div>
              <div class="stat-value">{{ (filteredCountries$ | async)?.length || 0 }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Busca -->
      <app-search-bar (searchChange)="onSearchChange($event)"></app-search-bar>

      <!-- Filtros -->
      <app-filters (filtersChange)="onFiltersChange($event)"></app-filters>

      <!-- Loading -->
      <div *ngIf="loading$ | async" class="loading-container">
        <div class="loading-spinner"></div>
        <p>Carregando países...</p>
      </div>

      <!-- Error -->
      <div *ngIf="error" class="error-container">
        <div class="error-icon">⚠️</div>
        <div class="error-content">
          <h3>Erro ao carregar países</h3>
          <p>{{ error }}</p>
          <button class="retry-button" (click)="loadCountries()">
            Tentar novamente
          </button>
        </div>
      </div>

      <!-- Countries Grid -->
      <div *ngIf="!(loading$ | async) && !error" class="countries-grid">
        <app-country-card 
          *ngFor="let country of filteredCountries$ | async; trackBy: trackByCountry"
          [country]="country">
        </app-country-card>
      </div>

      <!-- No Results -->
      <div *ngIf="!(loading$ | async) && !error && (filteredCountries$ | async)?.length === 0" class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>Nenhum país encontrado</h3>
        <p>Tente ajustar os filtros ou termo de busca.</p>
      </div>
    </div>
  `,
  styles: [`
    .countries-list-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    .stats-section {
      text-align: center;
      margin-bottom: 3rem;
    }

    .stats-section h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.5rem;
    }

    .stats-description {
      font-size: 1.125rem;
      color: #6b7280;
      margin-bottom: 2rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.2s ease;
    }

    .stat-card:hover {
      transform: translateY(-2px);
    }

    .stat-icon {
      font-size: 2rem;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-content {
      flex: 1;
      text-align: left;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #6b7280;
      margin-bottom: 0.25rem;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1f2937;
    }

    .loading-container {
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
      padding: 2rem;
      text-align: center;
      margin: 2rem 0;
    }

    .error-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error-content h3 {
      color: #dc2626;
      margin-bottom: 0.5rem;
    }

    .error-content p {
      color: #7f1d1d;
      margin-bottom: 1.5rem;
    }

    .retry-button {
      background: #dc2626;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .retry-button:hover {
      background: #b91c1c;
    }

    .countries-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }

    .no-results {
      text-align: center;
      padding: 3rem;
      color: #6b7280;
    }

    .no-results-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .no-results h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: #374151;
    }

    @media (max-width: 768px) {
      .countries-list-container {
        padding: 1rem;
      }

      .stats-section h2 {
        font-size: 2rem;
      }

      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
      }

      .stat-card {
        padding: 1rem;
        flex-direction: column;
        text-align: center;
      }

      .stat-content {
        text-align: center;
      }

      .countries-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }
  `]
})
export class CountriesListComponent implements OnInit, OnDestroy {
  countries: Country[] = [];
  filteredCountries$: Observable<Country[]>;
  loading$: Observable<boolean>;
  error: string | null = null;

  totalCountries = 0;
  totalRegions = 0;
  totalPopulation = 0;

  private searchTerm$ = new BehaviorSubject<string>('');
  private filters$ = new BehaviorSubject<CountrySearchFilters>({});
  private destroy$ = new Subject<void>();

  constructor(private countriesService: CountriesService) {
    this.loading$ = this.countriesService.loading$;
    
    // Combine search and filters
    this.filteredCountries$ = combineLatest([
      this.searchTerm$.pipe(startWith('')),
      this.filters$.pipe(startWith({}))
    ]).pipe(
      map(([searchTerm, filters]) => this.filterCountries(searchTerm, filters))
    );
  }

  ngOnInit(): void {
    this.loadCountries();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCountries(): void {
    this.error = null;
    
    this.countriesService.getAllCountries()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (countries) => {
          this.countries = countries;
          this.calculateStats();
        },
        error: (error) => {
          this.error = error.message || 'Erro ao carregar países';
        }
      });
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm$.next(searchTerm);
  }

  onFiltersChange(filters: CountrySearchFilters): void {
    this.filters$.next(filters);
  }

  private filterCountries(searchTerm: string, filters: CountrySearchFilters): Country[] {
    let filtered = [...this.countries];

    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(term) ||
        country.name.official.toLowerCase().includes(term) ||
        country.capital?.some(cap => cap.toLowerCase().includes(term))
      );
    }

    // Apply filters
    if (filters.region) {
      filtered = filtered.filter(country => country.region === filters.region);
    }

    if (filters.subregion) {
      filtered = filtered.filter(country => country.subregion === filters.subregion);
    }

    if (filters.population?.min) {
      filtered = filtered.filter(country => country.population >= filters.population!.min!);
    }

    if (filters.population?.max) {
      filtered = filtered.filter(country => country.population <= filters.population!.max!);
    }

    if (filters.area?.min) {
      filtered = filtered.filter(country => country.area >= filters.area!.min!);
    }

    if (filters.area?.max) {
      filtered = filtered.filter(country => country.area <= filters.area!.max!);
    }

    return filtered;
  }

  private calculateStats(): void {
    this.totalCountries = this.countries.length;
    
    const regions = new Set(this.countries.map(country => country.region));
    this.totalRegions = regions.size;
    
    this.totalPopulation = this.countries.reduce((sum, country) => sum + country.population, 0);
  }

  formatPopulation(population: number): string {
    if (population >= 1000000000) {
      return (population / 1000000000).toFixed(1) + 'B';
    } else if (population >= 1000000) {
      return (population / 1000000).toFixed(1) + 'M';
    } else if (population >= 1000) {
      return (population / 1000).toFixed(1) + 'K';
    }
    return population.toString();
  }

  trackByCountry(index: number, country: Country): string {
    return country.cca3;
  }
}

