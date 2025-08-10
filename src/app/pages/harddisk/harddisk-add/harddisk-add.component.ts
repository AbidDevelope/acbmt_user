import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from 'express';

@Component({
  selector: 'app-harddisk-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './harddisk-add.component.html',
  styleUrl: './harddisk-add.component.scss'
})
export class HarddiskAddComponent {

}
