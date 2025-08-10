import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-ram',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './ram.component.html',
  styleUrl: './ram.component.scss'
})
export class RamComponent {

}
