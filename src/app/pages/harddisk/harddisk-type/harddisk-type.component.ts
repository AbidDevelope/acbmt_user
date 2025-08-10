import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HardDiskTypeService } from '../../../services/hardDisk/hard-disk-type.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-harddisk-type',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './harddisk-type.component.html',
  styleUrl: './harddisk-type.component.scss'
})
export class HarddiskTypeComponent implements OnInit {

  constructor(private _hardDiskTypeServices: HardDiskTypeService,
    private toastr: ToastrService
  ) {}

  hardDiskTypes: any[] = [];
  selectedHardDiskType: any;

  ngOnInit(): void {
    this.hardDiskType();
  }

  hardDiskType(): void {
    this._hardDiskTypeServices.getHardDiskType().subscribe({
     next: (response) => {
      this.hardDiskTypes = response.model;
     },
     error: (error) => {
      this.toastr.error('error occured while getting data', 'Error', error);
     }
    });
  }

  viewHardDiskType(id: number): void {
    this._hardDiskTypeServices.getHardDiskTypeById(id).subscribe({
      next: (success) => {
       this.selectedHardDiskType = success;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data.', 'Error', error);
      }
    });
  }

  deleteHardDiskType(id: number): void {
    this._hardDiskTypeServices.deleteHardDiskType(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Successfully Deleted.', 'Success', success)
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
  }
}
