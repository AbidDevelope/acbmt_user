import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink, RouterOutlet, Router, ActivatedRoute } from '@angular/router';
import { OperatingSystemTypeService } from '../../../services/operatingSystemType/operating-system-type.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-operating-system-type-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './operating-system-type-add.component.html',
  styleUrl: './operating-system-type-add.component.scss'
})
export class OperatingSystemTypeAddComponent implements OnInit {

  constructor(private _operatingSystemServices: OperatingSystemTypeService, 
    private toastr: ToastrService, private router: Router, private route: ActivatedRoute
  ) {};

  operatingSystemTypeObj: any = {
    name: '',
    isActive: true,
    isDeleted: false
  }

  editMode: boolean = false;
  operatingSystemTypeId: any = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if(id) {
        this.editMode = true;
        this.operatingSystemTypeId = id;
        this.getOperatingSystemByTypeId(this.operatingSystemTypeId);
      }
    });
  }

  addOperatingSystemType(form: NgForm) : void {
     if(form.valid) {
      if(this.editMode && this.operatingSystemTypeId) {
        this._operatingSystemServices.updateOperatingSystemType(this.operatingSystemTypeObj, this.operatingSystemTypeId).subscribe({
          next: (success) => {
            console.log(this.operatingSystemTypeObj);
            this.toastr.success('Data has been update successfully.', 'Success', success);
            this.router.navigate(['/admin/operating-system-type']);
            form.resetForm();
          },
          error: (error) => {
            this.toastr.error('error occured while updating time', 'Error', error);
          }
        });
      }else {
        this._operatingSystemServices.postOperatingSystemType(this.operatingSystemTypeObj).subscribe({
          next: (success) => {
            this.operatingSystemTypeObj;
            this.router.navigate(['/admin/operating-system-type']);
            this.toastr.success('Data has been submitted successfully', 'Success', success);
            form.resetForm();
          },
          error: (error) => {
            this.toastr.error('error occured while submitted data', 'Error', error);
          }
        });
      } 
     }else{
      this.toastr.error('error occure while someting');
     }
  }

  getOperatingSystemByTypeId(id: number): void{
    this._operatingSystemServices.getOperatingSystemByTypeId(id).subscribe({
      next: (data) => {
        this.operatingSystemTypeObj = data;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }
}

