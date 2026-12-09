import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-standard',
  styleUrl: './header-standard.css',
  templateUrl: './header-standard.html',
})
export class HeaderStandard {
  title="spoondrift";

  return_home() {
    alert("returning home...");
  }
}
