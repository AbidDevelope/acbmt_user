import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-country-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './country-add.component.html',
  styleUrl: './country-add.component.scss'
})
export class CountryAddComponent {

}
