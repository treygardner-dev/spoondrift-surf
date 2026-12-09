import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderStandard } from './components/header-standard/header-standard';

@Component({
  imports: [RouterOutlet, HeaderStandard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('spoondrift-surf');
}