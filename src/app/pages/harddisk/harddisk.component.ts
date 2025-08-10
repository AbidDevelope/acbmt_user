import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-harddisk',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './harddisk.component.html',
  styleUrl: './harddisk.component.scss'
})
export class HarddiskComponent {

}
