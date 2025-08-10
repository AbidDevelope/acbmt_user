import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ProcessorService } from '../../../services/processor/processor.service';


@Component({
  selector: 'app-processor-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './processor-add.component.html',
  styleUrls: ['./processor-add.component.scss']
})
export class ProcessorAddComponent implements OnInit {

  processorObj: any = {
    core: '',
    family: '',
    thread: '',
    model: '',
    frequency: '',
    isActive: false
  };

  processorFamilies: any[] = [];
  editMode: boolean = false;
  processorId: any = '';

  constructor(private _processorService: ProcessorService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService){ }

  ngOnInit(): void {
    this.getProcessorFamilies();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.editMode = true;
        this.processorId = id;
        this.getProcessorById(this.processorId);
      }
    });
  }

  getProcessorFamilies(): void {
    this._processorService.getProcessorFamilies().subscribe({
      next: (response) => {
        this.processorFamilies = response.model;
      },
      error: (error) => {
        console.error('Error fetching processor families.', 'Error',  error);
      }
    });
  }


  addProcessor(form: NgForm): void {
    if(form.valid) {
      if (this.editMode && this.processorId) {
        this._processorService.updateProcessor(this.processorId, this.processorObj).subscribe({
          next: (response) => {
            this.toastr.success('Data Successfully Updated.', 'Success', response);
            this.router.navigate(['/admin/processor']);
          },
          error: (error) => {
            this.toastr.error('Error occurred while submitting data.', 'Error', error);
          }
        });
      } else {
        this._processorService.addProcessor(this.processorObj).subscribe({
          next: (response) => {
            this.router.navigate(['/admin/processor']);
            form.resetForm();
            this.toastr.success('Data Submitted Successfully', 'Success', response);
          },
          error: (error) => {
            this.toastr.error('Error occurred while submitting data.', 'Error', error);
          }
        });
      }
    }else{
      this.toastr.error('form is invalid', 'Error');
    }
  }

  getProcessorById(id: number): void {
    this._processorService.getProcessorById(id).subscribe({
      next: (response) => {
        this.processorObj = response;
      },
      error: (error) => {
        this.toastr.error('Error occurred while submitting data.', 'Error', error);
      }
    });
  }

  validateInteger(event: Event, control: NgModel): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (!/^\d+$/.test(value)) {
      control.control.setErrors({ integer: true });
    } else {
      control.control.setErrors(null);
    }
  }

  validateDecimal(event: Event, control: NgModel): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (!/^\d*\.?\d+$/.test(value)) {
      control.control.setErrors({ decimal: true });
    } else {
      control.control.setErrors(null);
    }
  }
}
