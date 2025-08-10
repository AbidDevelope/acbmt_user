import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RamTypeService } from '../../../services/ramType/ram-type.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-ram-type-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './ram-type-add.component.html',
  styleUrl: './ram-type-add.component.scss'
})
export class RamTypeAddComponent implements OnInit {

  constructor(private _ramTypeServices: RamTypeService, 
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute
  ) {}

  ramTypeObj: any = {
    name: '',
    isActive: true,
    isDelete: false
  }

  editMode: boolean = false;
  ramTypeId: any = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe( params => {
      const id = params.get('id');
      if(id) {
        this.editMode = true;
        this.ramTypeId = id;
        this.getRamTypeById(this.ramTypeId);
      }
    });
  }

  addRamType(form: NgForm): void {
    if(form.valid) {
      if(this.editMode && this.ramTypeId) {
         this._ramTypeServices.updateRamType(this.ramTypeId, this.ramTypeObj).subscribe({
          next: (response) => {
            this.toastr.success('Ram Type has been updated successfully.', 'Success', response);
            this.router.navigate(['/admin/ram-type']);
          },
          error: (error) => {
            this.toastr.error('Error occurred while updating data', 'Error', error);
          }
         });
      }else {
        this._ramTypeServices.addRamType(this.ramTypeObj).subscribe({
          next: (response) => {
            console.log(response);
            this.toastr.success('Ram Type Add Successfully.', 'Success', response);
            form.resetForm();
            this.router.navigate(['/admin/ram-type']);
          },
          error: (error) => {
           this.toastr.error('Error occurred while submitting data', 'Success', error);
          }
        });
      }
    }else {
      this.toastr.error('Form is Invalid');
    }
  }

  getRamTypeById(id: number): void {
    this._ramTypeServices.getRamTypeById(id).subscribe({
      next: (response) => {
        this.ramTypeObj = response;
      },
      error: (error) => {
        this.toastr.error('error fetching while ram type details.', 'Error', error);
      }
    });
  }
}
