import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { CountriesListComponent } from './components/countries-list/countries-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, CountriesListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'world Explorer';
}
