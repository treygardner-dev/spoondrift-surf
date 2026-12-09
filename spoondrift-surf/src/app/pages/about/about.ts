import { Component } from '@angular/core';
import { HeaderStandard } from '../../components/header-standard/header-standard';
import { Footer } from '../../components/footer/footer';

@Component({
  imports: [HeaderStandard, Footer],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
