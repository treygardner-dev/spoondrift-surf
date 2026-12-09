import { Component } from '@angular/core';
import { HeaderStandard } from '../../components/header-standard/header-standard';
import { CenterScrollview } from '../../components/center-scrollview/center-scrollview';
import { Footer } from '../../components/footer/footer';

@Component({
  imports: [HeaderStandard, CenterScrollview, Footer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
