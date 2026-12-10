import { Component, inject} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header-standard',
  styleUrl: './header-standard.css',
  templateUrl: './header-standard.html',
  
})
export class HeaderStandard {
  private activated_route = inject(ActivatedRoute);


  return_home() {
    alert("returning home...");
  }
}
