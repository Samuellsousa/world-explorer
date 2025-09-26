import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Country } from '../../models/country.interface';
import { CountriesService } from '../../services/countries.service';

@Component({
  selector: 'app-country-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="country-card">
      <!-- Bandeira -->
      <div class="country-flag">
        <img 
          [src]="country.flags.png" 
          [alt]="country.flags.alt || 'Bandeira de ' + country.name.common"
          loading="lazy"
          (error)="onImageError($event)"
        />
      </div>

      <!-- Conteúdo -->
      <div class="country-content">
        <!-- Nome do País -->
        <h3 class="country-name">
          {{ country.name.common }}
        </h3>
        
        <!-- Nome Oficial (se diferente) -->
        <p class="country-official" *ngIf="country.name.official !== country.name.common">
          {{ country.name.official }}
        </p>

        <!-- Informações Principais -->
        <div class="country-info">
          <!-- Capital -->
          <div class="info-row" *ngIf="country.capital && country.capital.length > 0">
            <span class="info-icon">🏛️</span>
            <span class="info-label">Capital:</span>
            <span class="info-value">{{ country.capital[0] }}</span>
          </div>

          <!-- Região -->
          <div class="info-row">
            <span class="info-icon">🌍</span>
            <span class="info-label">Região:</span>
            <span class="info-value">{{ country.region }}</span>
          </div>

          <!-- Sub-região -->
          <div class="info-row" *ngIf="country.subregion">
            <span class="info-icon">📍</span>
            <span class="info-label">Sub-região:</span>
            <span class="info-value">{{ country.subregion }}</span>
          </div>

          <!-- População -->
          <div class="info-row">
            <span class="info-icon">👥</span>
            <span class="info-label">População:</span>
            <span class="info-value">{{ formatPopulation(country.population) }}</span>
          </div>

          <!-- Área -->
          <div class="info-row">
            <span class="info-icon">📏</span>
            <span class="info-label">Área:</span>
            <span class="info-value">{{ formatArea(country.area) }}</span>
          </div>
        </div>

        <!-- Idiomas -->
        <div class="country-tags" *ngIf="country.languages">
          <p>Idiomas:</p>
          <div class="tags">
            <span 
              *ngFor="let language of getLanguagesArray(country.languages)" 
              class="tag"
            >
              {{ language }}
            </span>
          </div>
        </div>

        <!-- Moedas -->
        <div class="country-tags" *ngIf="country.currencies">
          <p>Moedas:</p>
          <div class="tags">
            <span 
              *ngFor="let currency of getCurrenciesArray(country.currencies)" 
              class="tag secondary"
            >
              {{ currency }}
            </span>
          </div>
        </div>

        <!-- Código do País -->
        <div class="country-footer">
          <div class="country-codes">
            <span class="country-code">{{ country.cca2 }}</span>
            <span class="country-code">{{ country.cca3 }}</span>
          </div>
          <a [routerLink]="['/country', country.cca3]" class="view-details">Ver detalhes →</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class CountryCardComponent {
  @Input() country!: Country;

  constructor(private countriesService: CountriesService) {}

  formatPopulation(population: number): string {
    return this.countriesService.formatPopulation(population);
  }

  formatArea(area: number): string {
    return this.countriesService.formatArea(area);
  }

  getLanguagesArray(languages: { [key: string]: string }): string[] {
    return Object.values(languages);
  }

  getCurrenciesArray(currencies: { [key: string]: { name: string; symbol?: string } }): string[] {
    return Object.values(currencies).map(currency => 
      currency.symbol ? `${currency.name} (${currency.symbol})` : currency.name
    );
  }

  onImageError(event: any): void {
    // Fallback para quando a imagem não carrega
    event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhbmRlaXJhIG7Do28gZGlzcG9uw612ZWw8L3RleHQ+PC9zdmc+';
  }
}

