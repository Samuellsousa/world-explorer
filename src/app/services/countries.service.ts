import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap, shareReplay } from 'rxjs/operators';
import { Country, CountrySearchFilters } from '../models/country.interface';
import { MOCK_COUNTRIES } from '../data/mock-countries';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {
  private readonly baseUrl = 'https://restcountries.com/v3.1';
  
  private countriesCache = new Map<string, Country[]>();
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Busca todos os países
   */
  getAllCountries(): Observable<Country[]> {
    // Limpar cache para forçar uso dos dados mock
    this.countriesCache.clear();
    
    this.loadingSubject.next(true);
    
    // Usando dados mock temporariamente devido a problemas com a API
    return of(MOCK_COUNTRIES).pipe(
      tap(countries => {
        this.loadingSubject.next(false);
      }),
      shareReplay(1)
    );

    // Código original da API (comentado temporariamente)
    /*
    const cacheKey = 'all-countries';
    
    if (this.countriesCache.has(cacheKey)) {
      return of(this.countriesCache.get(cacheKey)!);
    }

    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/all`)
      .pipe(
        tap(countries => {
          this.countriesCache.set(cacheKey, countries);
          this.loadingSubject.next(false);
        }),
        catchError(this.handleError.bind(this)),
        shareReplay(1)
      );
    */
  }

  /**
   * Busca país por nome
   */
  getCountryByName(name: string, fullText: boolean = false): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    const url = fullText 
      ? `${this.baseUrl}/name/${encodeURIComponent(name)}?fullText=true`
      : `${this.baseUrl}/name/${encodeURIComponent(name)}`;

    return this.http.get<Country[]>(url)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca país por código (cca2, cca3, ccn3, cioc)
   */
  getCountryByCode(code: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/alpha/${code}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca países por região
   */
  getCountriesByRegion(region: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/region/${encodeURIComponent(region)}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca países por sub-região
   */
  getCountriesBySubregion(subregion: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/subregion/${encodeURIComponent(subregion)}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca países por capital
   */
  getCountriesByCapital(capital: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/capital/${encodeURIComponent(capital)}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca países por idioma
   */
  getCountriesByLanguage(language: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/lang/${encodeURIComponent(language)}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Busca países por moeda
   */
  getCountriesByCurrency(currency: string): Observable<Country[]> {
    this.loadingSubject.next(true);
    
    return this.http.get<Country[]>(`${this.baseUrl}/currency/${encodeURIComponent(currency)}`)
      .pipe(
        tap(() => this.loadingSubject.next(false)),
        catchError(this.handleError.bind(this))
      );
  }

  /**
   * Filtra países localmente baseado nos critérios fornecidos
   */
  filterCountries(countries: Country[], filters: CountrySearchFilters): Country[] {
    return countries.filter(country => {
      // Filtro por nome
      if (filters.name) {
        const nameMatch = country.name.common.toLowerCase().includes(filters.name.toLowerCase()) ||
                         country.name.official.toLowerCase().includes(filters.name.toLowerCase());
        if (!nameMatch) return false;
      }

      // Filtro por região
      if (filters.region && country.region !== filters.region) {
        return false;
      }

      // Filtro por sub-região
      if (filters.subregion && country.subregion !== filters.subregion) {
        return false;
      }

      // Filtro por capital
      if (filters.capital && country.capital) {
        const capitalMatch = country.capital.some(cap => 
          cap.toLowerCase().includes(filters.capital!.toLowerCase())
        );
        if (!capitalMatch) return false;
      }

      // Filtro por população
      if (filters.population) {
        if (filters.population.min && country.population < filters.population.min) {
          return false;
        }
        if (filters.population.max && country.population > filters.population.max) {
          return false;
        }
      }

      // Filtro por área
      if (filters.area) {
        if (filters.area.min && country.area < filters.area.min) {
          return false;
        }
        if (filters.area.max && country.area > filters.area.max) {
          return false;
        }
      }

      // Filtro por independência
      if (filters.independent !== undefined && country.independent !== filters.independent) {
        return false;
      }

      return true;
    });
  }

  /**
   * Obtém lista de regiões únicas
   */
  getRegions(): Observable<string[]> {
    return this.getAllCountries().pipe(
      map(countries => {
        const regions = new Set(countries.map(country => country.region));
        return Array.from(regions).sort();
      })
    );
  }

  /**
   * Obtém lista de sub-regiões únicas
   */
  getSubregions(): Observable<string[]> {
    return this.getAllCountries().pipe(
      map(countries => {
        const subregions = new Set(
          countries
            .map(country => country.subregion)
            .filter(subregion => subregion !== undefined)
        );
        return Array.from(subregions).sort();
      })
    );
  }

  /**
   * Formata número de população
   */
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

  /**
   * Formata área em km²
   */
  formatArea(area: number): string {
    return new Intl.NumberFormat('pt-BR').format(area) + ' km²';
  }

  /**
   * Obtém idiomas como string formatada
   */
  getLanguagesString(languages: { [key: string]: string } | undefined): string {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  }

  /**
   * Obtém moedas como string formatada
   */
  getCurrenciesString(currencies: { [key: string]: { name: string; symbol?: string } } | undefined): string {
    if (!currencies) return 'N/A';
    return Object.values(currencies)
      .map(currency => `${currency.name}${currency.symbol ? ` (${currency.symbol})` : ''}`)
      .join(', ');
  }

  /**
   * Tratamento de erros
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    this.loadingSubject.next(false);
    
    let errorMessage = 'Erro desconhecido';
    
    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      switch (error.status) {
        case 404:
          errorMessage = 'País não encontrado';
          break;
        case 500:
          errorMessage = 'Erro interno do servidor';
          break;
        case 0:
          errorMessage = 'Erro de conexão. Verifique sua internet.';
          break;
        default:
          errorMessage = `Erro ${error.status}: ${error.message}`;
      }
    }
    
    console.error('Erro na API:', error);
    return throwError(() => new Error(errorMessage));
  }
}

