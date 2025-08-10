import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { OperatingSystemTypeService } from '../../../services/operatingSystemType/operating-system-type.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-operating-system-type',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './operating-system-type.component.html',
  styleUrl: './operating-system-type.component.scss'
})
export class OperatingSystemTypeComponent implements OnInit {

  constructor(private _operatingSystemTypeServices: OperatingSystemTypeService,
    private toastr: ToastrService
  ) { };

  operatingSystemTypes: any[] = [];
  selectedOperatingSytemTypeId: any;

  ngOnInit(): void {
    this.getOperatingSystemTypes();
  }

  getOperatingSystemTypes(): void{
    this._operatingSystemTypeServices.getOperatingSystemType().subscribe({
      next: (success) => {
        this.operatingSystemTypes = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured while getting data', 'Error', error);
      }
    });
  }

  viewOperatingSystemType(id: number): void{
   this._operatingSystemTypeServices.getOperatingSystemByTypeId(id).subscribe({
    next: (data) => {
      this.selectedOperatingSytemTypeId = data;
    },
    error: (error) => {
      this.toastr.error('error occured while fetching data', 'Error', error);
    }
   });
  }

  deleteOperatingSystem(id: number): void{
    this._operatingSystemTypeServices.deleteOperatingSystem(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Deleted Successfully', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
  }
}
