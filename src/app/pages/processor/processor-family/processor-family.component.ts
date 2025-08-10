import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ProcessorFamilyService } from '../../../services/processorFamily/processor-family.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-processor-family',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './processor-family.component.html',
  styleUrl: './processor-family.component.scss'
})
export class ProcessorFamilyComponent implements OnInit {

  processorFamily: any[] = [];
  selectedProcessorFamily : any;

    constructor(private _processorFamilyServices: ProcessorFamilyService, 
                private toastr: ToastrService) {}

    ngOnInit(): void {
      this.getProcessorFamilies();
    }

    getProcessorFamilies(): void {
      this._processorFamilyServices.getProcessorFamily().subscribe(response => {
        this.processorFamily = response.model;
      });
    }    

    viewProcessorFamily(id:number): void{
      this._processorFamilyServices.getProcessorFamilyById(id).subscribe({
        next: (response) => {
          this.selectedProcessorFamily = response;
        },
        error: (error) => {
          this.toastr.error('error fetching processor family details', 'Error', error);
        }
      });
    }

    deleteProcessorFamily(id: number): void {
      this._processorFamilyServices.deleteProcessorFamily(id).subscribe({
        next: (response) => {
          this.toastr.success('Data Deleted Successfully.', 'Success', response);
        },
        error: (error) => {
          this.toastr.error('Error occurred while deleting processor family.', 'Error', error);
        }
      });
    }
}
