import { Component, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { CountrySearchFilters } from '../../models/country.interface';
import { CountriesService } from '../../services/countries.service';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filters-container">
      <div class="filters-header">
        <h3>Filtros</h3>
        <button 
          class="clear-filters-btn"
          (click)="clearAllFilters()"
          [disabled]="!hasActiveFilters()"
        >
          Limpar Filtros
        </button>
      </div>

      <div class="filters-grid">
        <!-- Região -->
        <div class="filter-group">
          <label for="region">Região</label>
          <select 
            id="region" 
            class="filter-select"
            [(ngModel)]="filters.region"
            (change)="onFilterChange()"
          >
            <option value="">Todas as regiões</option>
            <option *ngFor="let region of regions" [value]="region">
              {{ region }}
            </option>
          </select>
        </div>

        <!-- Sub-região -->
        <div class="filter-group">
          <label for="subregion">Sub-região</label>
          <select 
            id="subregion" 
            class="filter-select"
            [(ngModel)]="filters.subregion"
            (change)="onFilterChange()"
            [disabled]="!filters.region"
          >
            <option value="">Todas as sub-regiões</option>
            <option *ngFor="let subregion of filteredSubregions" [value]="subregion">
              {{ subregion }}
            </option>
          </select>
        </div>

        <!-- População -->
        <div class="filter-group">
          <label>População</label>
          <div class="range-inputs">
            <input 
              type="number" 
              class="filter-input"
              placeholder="Mín"
              [value]="filters.population?.min || ''"
              (input)="updatePopulationMin($event)"
            />
            <span class="range-separator">-</span>
            <input 
              type="number" 
              class="filter-input"
              placeholder="Máx"
              [value]="filters.population?.max || ''"
              (input)="updatePopulationMax($event)"
            />
          </div>
        </div>

        <!-- Área -->
        <div class="filter-group">
          <label>Área (km²)</label>
          <div class="range-inputs">
            <input 
              type="number" 
              class="filter-input"
              placeholder="Mín"
              [value]="filters.area?.min || ''"
              (input)="updateAreaMin($event)"
            />
            <span class="range-separator">-</span>
            <input 
              type="number" 
              class="filter-input"
              placeholder="Máx"
              [value]="filters.area?.max || ''"
              (input)="updateAreaMax($event)"
            />
          </div>
        </div>
      </div>

      <!-- Filtros Ativos -->
      <div class="active-filters" *ngIf="hasActiveFilters()">
        <h4>Filtros Ativos:</h4>
        <div class="filter-tags">
          <span class="filter-tag" *ngIf="filters.region">
            Região: {{ filters.region }}
            <button (click)="removeFilter('region')">✕</button>
          </span>
          <span class="filter-tag" *ngIf="filters.subregion">
            Sub-região: {{ filters.subregion }}
            <button (click)="removeFilter('subregion')">✕</button>
          </span>
          <span class="filter-tag" *ngIf="filters.population?.min || filters.population?.max">
            População: {{ formatPopulationRange() }}
            <button (click)="removeFilter('population')">✕</button>
          </span>
          <span class="filter-tag" *ngIf="filters.area?.min || filters.area?.max">
            Área: {{ formatAreaRange() }}
            <button (click)="removeFilter('area')">✕</button>
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .filters-container {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .filters-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .filters-header h3 {
      margin: 0;
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .clear-filters-btn {
      background: #ef4444;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .clear-filters-btn:hover:not(:disabled) {
      background: #dc2626;
    }

    .clear-filters-btn:disabled {
      background: #d1d5db;
      cursor: not-allowed;
    }

    .filters-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
    }

    .filter-group label {
      font-weight: 500;
      color: #374151;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
    }

    .filter-select,
    .filter-input {
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 0.875rem;
      transition: border-color 0.2s ease;
    }

    .filter-select:focus,
    .filter-input:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .filter-select:disabled {
      background-color: #f9fafb;
      color: #9ca3af;
      cursor: not-allowed;
    }

    .range-inputs {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .range-inputs .filter-input {
      flex: 1;
    }

    .range-separator {
      color: #6b7280;
      font-weight: 500;
    }

    .active-filters {
      border-top: 1px solid #e5e7eb;
      padding-top: 1.5rem;
    }

    .active-filters h4 {
      margin: 0 0 1rem 0;
      color: #374151;
      font-size: 1rem;
      font-weight: 500;
    }

    .filter-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .filter-tag {
      background: #dbeafe;
      color: #1e40af;
      padding: 0.375rem 0.75rem;
      border-radius: 20px;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .filter-tag button {
      background: none;
      border: none;
      color: #1e40af;
      cursor: pointer;
      padding: 0;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
    }

    .filter-tag button:hover {
      background: rgba(30, 64, 175, 0.1);
    }

    @media (max-width: 768px) {
      .filters-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .filters-header {
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
      }

      .clear-filters-btn {
        align-self: flex-end;
      }
    }
  `]
})
export class FiltersComponent implements OnInit, OnDestroy {
  @Output() filtersChange = new EventEmitter<CountrySearchFilters>();
  
  filters: CountrySearchFilters = {};
  regions: string[] = [];
  subregions: string[] = [];
  filteredSubregions: string[] = [];
  
  private destroy$ = new Subject<void>();

  constructor(private countriesService: CountriesService) {}

  ngOnInit(): void {
    this.loadFilterOptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadFilterOptions(): void {
    // Load regions
    this.countriesService.getRegions()
      .pipe(takeUntil(this.destroy$))
      .subscribe(regions => {
        this.regions = regions;
      });

    // Load all subregions
    this.countriesService.getSubregions()
      .pipe(takeUntil(this.destroy$))
      .subscribe(subregions => {
        this.subregions = subregions;
        this.filteredSubregions = subregions;
      });
  }

  onFilterChange(): void {
    // Initialize nested objects if they don't exist
    if (!this.filters.population) {
      this.filters.population = {};
    }
    if (!this.filters.area) {
      this.filters.area = {};
    }

    // Filter subregions based on selected region
    if (this.filters.region) {
      this.countriesService.getCountriesByRegion(this.filters.region)
        .pipe(takeUntil(this.destroy$))
        .subscribe(countries => {
          const regionSubregions = new Set(
            countries
              .map(country => country.subregion)
              .filter((subregion): subregion is string => typeof subregion === 'string' && subregion.length > 0)
          );
          this.filteredSubregions = Array.from(regionSubregions).sort();
        });
    } else {
      this.filteredSubregions = this.subregions;
      this.filters.subregion = '';
    }

    this.filtersChange.emit(this.filters);
  }

  updatePopulationMin(event: any): void {
    if (!this.filters.population) {
      this.filters.population = {};
    }
    const value = event.target.value;
    this.filters.population.min = value ? Number(value) : undefined;
    this.onFilterChange();
  }

  updatePopulationMax(event: any): void {
    if (!this.filters.population) {
      this.filters.population = {};
    }
    const value = event.target.value;
    this.filters.population.max = value ? Number(value) : undefined;
    this.onFilterChange();
  }

  updateAreaMin(event: any): void {
    if (!this.filters.area) {
      this.filters.area = {};
    }
    const value = event.target.value;
    this.filters.area.min = value ? Number(value) : undefined;
    this.onFilterChange();
  }

  updateAreaMax(event: any): void {
    if (!this.filters.area) {
      this.filters.area = {};
    }
    const value = event.target.value;
    this.filters.area.max = value ? Number(value) : undefined;
    this.onFilterChange();
  }

  removeFilter(filterType: string): void {
    switch (filterType) {
      case 'region':
        this.filters.region = '';
        this.filters.subregion = '';
        this.filteredSubregions = this.subregions;
        break;
      case 'subregion':
        this.filters.subregion = '';
        break;
      case 'population':
        this.filters.population = {};
        break;
      case 'area':
        this.filters.area = {};
        break;
    }
    this.onFilterChange();
  }

  clearAllFilters(): void {
    this.filters = {};
    this.filteredSubregions = this.subregions;
    this.filtersChange.emit(this.filters);
  }

  hasActiveFilters(): boolean {
    return !!(
      this.filters.region ||
      this.filters.subregion ||
      this.filters.population?.min ||
      this.filters.population?.max ||
      this.filters.area?.min ||
      this.filters.area?.max
    );
  }

  formatPopulationRange(): string {
    const min = this.filters.population?.min;
    const max = this.filters.population?.max;
    
    if (min && max) {
      return `${this.formatNumber(min)} - ${this.formatNumber(max)}`;
    } else if (min) {
      return `> ${this.formatNumber(min)}`;
    } else if (max) {
      return `< ${this.formatNumber(max)}`;
    }
    return '';
  }

  formatAreaRange(): string {
    const min = this.filters.area?.min;
    const max = this.filters.area?.max;
    
    if (min && max) {
      return `${this.formatNumber(min)} - ${this.formatNumber(max)} km²`;
    } else if (min) {
      return `> ${this.formatNumber(min)} km²`;
    } else if (max) {
      return `< ${this.formatNumber(max)} km²`;
    }
    return '';
  }

  private formatNumber(num: number): string {
    return new Intl.NumberFormat('pt-BR').format(num);
  }
}

