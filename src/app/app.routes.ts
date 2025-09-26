import { Routes } from '@angular/router';
import { CountriesListComponent } from './components/countries-list/countries-list.component';
import { CountryDetailComponent } from './components/country-detail/country-detail.component';

export const routes: Routes = [
  { path: '', component: CountriesListComponent },
  { path: 'country/:code', component: CountryDetailComponent },
  { path: '**', redirectTo: '' }
];
