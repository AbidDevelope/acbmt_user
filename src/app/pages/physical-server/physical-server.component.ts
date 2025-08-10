import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PhysicalServerService } from '../../services/physicalServer/physical-server.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-physical-server',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './physical-server.component.html',
  styleUrl: './physical-server.component.scss'
})
export class PhysicalServerComponent implements OnInit {

  constructor(private _physicalServerServices: PhysicalServerService,
    private toastr: ToastrService) {}

  physicalServers: any[] = [];
  selectedPhysicalServer: any = '';

  ngOnInit(): void {
    this.getPhysicalServers();
  }

  getPhysicalServers(): void{
    this._physicalServerServices.getPhysicalServer().subscribe({
      next: (success) => {
        this.physicalServers = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured fetching while data', 'Error', error);
      }
    });
  }

  viewPhysicalServer(id: number): void {
    this._physicalServerServices.getPhysicalServerById(id).subscribe({
      next: (data) => {
        this.selectedPhysicalServer = data;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }

  deletePhysicalServer(id:number): void {
    this._physicalServerServices.deletePhysicalServers(id).subscribe({
      next: (success) => {
        this.toastr.success('Physical Server data deleted successfully.', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured deleted while data', 'Error', error);
      }
    });
  }
}
