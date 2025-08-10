import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router,  RouterOutlet } from '@angular/router';
import { ProcessorService } from '../../services/processor/processor.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-processor',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './processor.component.html',
  styleUrls: ['./processor.component.scss']
})
export class ProcessorComponent implements OnInit {
  processors: any[] = []; 
  selectedProcessor: any; 

  constructor(private _processorService: ProcessorService, 
    private router: Router,
    private toastr: ToastrService) {}

  ngOnInit(): void {
    this.getProcessors();
  }

  getProcessors(): void {
    this._processorService.getProcessors().subscribe(response => {
      this.processors = response.model; 
      // this.dtTrigger.next();
    });
  }

  getProcessorById(id: number): void {
     this.router.navigate([`/admin/processor/edit/${id}`]);
  }

  viewProcessorDetails(id: number): void {
    this._processorService.getProcessorById(id).subscribe({
      next: (response) => {
        this.selectedProcessor = response;
      },
      error: (error) => {
        this.toastr.error('Error fetching processor details', 'error', error);
      }
    });
  }

  deleteProcessor(processorId: number): void {
    this._processorService.deleteProcessor(processorId).subscribe({
      next: (response) => {
        this.toastr.success('Processor deleted successfully.', 'Success', response);
        this.getProcessors();
      },
      error: (error) => {
        this.toastr.error('Error occurred while deleting processor.', 'Error', error);
      }
    });
  }
}
