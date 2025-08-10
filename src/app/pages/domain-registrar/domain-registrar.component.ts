import { Component, OnInit } from '@angular/core';
import { DomainRegistrarService } from '../../services/domain-registrar/domain-registrar.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-domain-registrar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './domain-registrar.component.html',
  styleUrl: './domain-registrar.component.scss'
})
export class DomainRegistrarComponent implements OnInit {
   
  constructor(private _domainRegistrarServices: DomainRegistrarService,
    private toastr: ToastrService
  ) {}

  domainRegistrars: any[] = [];
  selectedDomainRegistrar: any = [];

  ngOnInit(): void {
    this.domainRegistrar();
  }

  domainRegistrar(): void {
     this._domainRegistrarServices.getDomainRegistrar().subscribe({
      next: (success) => {
        this.domainRegistrars = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured fecthing while data', 'Error', error);
      }
     });
  }

  viewDomainRegistrar(id: number): void {
    this._domainRegistrarServices.getDomainRegistrarById(id).subscribe({
      next: (data) => {
        this.selectedDomainRegistrar = data;
      },
      error: (error) => {
        this.toastr.error('error occured fetching while data', 'Error', error);
      }
    });
  }

  deleteDomanRegistrar(id: number): void {
    this._domainRegistrarServices.deleteDomanRegistrar(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Deleted Successfully.', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured deleted while data', 'Error', error);
      }
    });
  }

}
