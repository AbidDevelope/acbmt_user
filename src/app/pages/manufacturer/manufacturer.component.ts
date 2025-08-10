import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ManufacturerService } from '../../services/manufacturer/manufacturer.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manufacturer',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './manufacturer.component.html',
  styleUrl: './manufacturer.component.scss'
})
export class ManufacturerComponent implements OnInit {

  constructor(private _manufacturerServices: ManufacturerService, 
    private toastr: ToastrService
  ) {}

  manufacturers: any[] = [];
  selectedManufacturer: any = '';

  ngOnInit(): void {
    this.getManufacturers();
  }

  getManufacturers(): void {
    this._manufacturerServices.getManufacturer().subscribe({
      next: (success) => {
        this.manufacturers = success.model;
      },
      error: (error) => {
        this.toastr.error('error occcure fetching while data', 'Error', error);
      }
    });
  }

  viewManufacturer(id: number): void {
    this._manufacturerServices.getManufacturerById(id).subscribe({
      next: (success) => {
        this.selectedManufacturer = success;
      },
      error: (error) => {
        this.toastr.error('error occured getting while data', 'Error', error);
      }
    });
  }

  deleteManufacturer(id: number): void {
   this._manufacturerServices.deleteManufacturer(id).subscribe({
    next: (success) => {
      this.toastr.success('Manufacturer data deleted successfully', 'Success', success);
    },
    error: (error) => {
      this.toastr.error('eror occured deleted while data', 'Error', error);
    }
   });
  }
}
