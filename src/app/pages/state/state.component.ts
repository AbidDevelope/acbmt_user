import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-state',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './state.component.html',
  styleUrl: './state.component.scss'
})
export class StateComponent {

}
