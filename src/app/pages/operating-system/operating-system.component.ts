import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { OperatingSystemService } from '../../services/operatingSystem/operating-system.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-operating-system',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './operating-system.component.html',
  styleUrl: './operating-system.component.scss'
})
export class OperatingSystemComponent implements OnInit {
 
  constructor(private _operatingSystemServices: OperatingSystemService,
    private toastr: ToastrService
  ) {}

  operatingSystems: any = '';
  selectedOperatingSystem: any = '';

  ngOnInit(): void {
    this.getOperatingSystem();
  }

  getOperatingSystem(): void{
    this._operatingSystemServices.getOperatingSystem().subscribe({
      next: (success) => {
        this.operatingSystems = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }

  viewOperatingSystem(id: number): void{
    this._operatingSystemServices.getOperatingSystemById(id).subscribe({
      next: (success) => {
        this.selectedOperatingSystem = success;
      },
      error: (error) => {
        this.toastr.error('error occured fething while data', 'Error', error);
      }
    });
  }

  deleteOperatingSystem(id: number): void {
    this._operatingSystemServices.deleteOperatingSystem(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Deleted Successfully.', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
  }
}
