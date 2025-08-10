import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProcessorFamilyService } from '../../../services/processorFamily/processor-family.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-processor-family-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './processor-family-add.component.html',
  styleUrl: './processor-family-add.component.scss'
})
export class ProcessorFamilyAddComponent implements OnInit {
  processorFamilyObj: any = {
    name: '',
    isActive: true,
    isDeleted: false
  };

  editMode: boolean = false;
  processorFamilyId:  any = '';

  constructor(private _processorFamilyService: ProcessorFamilyService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if(id) {
       this.editMode = true;
       this.processorFamilyId = id;
       this.getProcessorFamilyById(this.processorFamilyId);
      }
    });
  }


  addProcessorFamily(form: NgForm): void {
    if (form.valid) {
      if(this.editMode && this.processorFamilyId) {
        this._processorFamilyService.updateProcessorFamily(this.processorFamilyId, this.processorFamilyObj).subscribe({
          next: (response) => {
            this.toastr.success('Processor Family has Been updated successfully.', 'success', response);
            this.router.navigate(['/admin/processor/family']);
          },
          error: (error) => {
            this.toastr.error('Error occurred while updating data', 'Error', error);
          }
        });
      }else {
        this._processorFamilyService.addProcessorFamily(this.processorFamilyObj).subscribe({
          next: (response) => {
          this.toastr.success('Processor Family Add Successfully.', 'success', response);
            this.router.navigate(['/admin/processor/family']);
          },
          error: (error) => {
            this.toastr.error('Error occurred while submitting data.', 'Error', error)
          }
        });
         form.resetForm();
      }
    }else {
      this.toastr.error('form is invalid', 'Error');
    }
  }

  getProcessorFamilyById(id: number): void {
    this._processorFamilyService.getProcessorFamilyById(id).subscribe({
    next: (response) => {
      console.log(response);
      this.processorFamilyObj = response;
    }
    });
  }

}
