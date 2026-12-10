import { Component } from '@angular/core';
import { Home } from '../../pages/home/home';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-center-scrollview',
  styleUrl: './center-scrollview.css',
  templateUrl: './center-scrollview.html',
})
export class CenterScrollview {
}
