import { Component, OnInit } from '@angular/core';
import { RouterLink, Router,  RouterOutlet, ActivatedRoute } from '@angular/router';
import { HardDiskTypeService } from '../../../services/hardDisk/hard-disk-type.service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-harddisk-type-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './harddisk-type-add.component.html',
  styleUrl: './harddisk-type-add.component.scss'
})
export class HarddiskTypeAddComponent implements OnInit {
   
  constructor(private _hardDiskTypeServices: HardDiskTypeService,
    private toastr: ToastrService, private router: Router,
    private route: ActivatedRoute
  ) {}

  hardDiskTypeObj: any = {
      name: '',
      isActive: true,
      isDeleted: false
  }

  editMode: boolean = false;
  hardDiskTypeID: any = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if(id) {
        this.editMode = true;
        this.hardDiskTypeID = id;
        this.getHardDiskTypeById(this.hardDiskTypeID);
      }
    });
  }


  addHardDiskType(form: NgForm): void {
    if(form.valid) {
      if(this.editMode && this.hardDiskTypeID)
      {
        this._hardDiskTypeServices.updateHardDiskType(this.hardDiskTypeID, this.hardDiskTypeObj).subscribe({
          next: (success) => {
            this.toastr.success('Data has been updated successfully.', 'Sucess', success);
            this.router.navigate(['/admin/harddisk-type']);
          },
          error: (error) => {
            this.toastr.error('error occured while updated data', 'Error', error);
          }
        });
      }else {
        this._hardDiskTypeServices.postHardDiskType(this.hardDiskTypeObj).subscribe({
          next: (response) => {
            this.toastr.success('Data Submitted Successfully', 'Success', response);
            this.hardDiskTypeObj;
            this.router.navigate(['/admin/harddisk-type']);
            form.resetForm();
          },
          error: (error) => {
            this.toastr.error('error occured while data submitted', 'Error', error);
          }
       });
      } 
    }else{
      this.toastr.error('form is invalid');
    }
  }

  getHardDiskTypeById(id: number): void {
    this._hardDiskTypeServices.getHardDiskTypeById(id).subscribe({
      next: (data) => {
        this.hardDiskTypeObj = data;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }
}
