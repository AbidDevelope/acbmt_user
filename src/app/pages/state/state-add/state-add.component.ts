import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-state-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './state-add.component.html',
  styleUrl: './state-add.component.scss'
})
export class StateAddComponent {

}
