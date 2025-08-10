import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { ManufacturerService } from '../../../services/manufacturer/manufacturer.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manufacturer-add',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './manufacturer-add.component.html',
  styleUrl: './manufacturer-add.component.scss'
})
export class ManufacturerAddComponent implements OnInit {

  constructor(private _manufacturerServices: ManufacturerService,
    private toastr: ToastrService, private router: Router,
    private route: ActivatedRoute
  ) {}

  manufacturerObj: any = {
    name: '',
    isActive: true,
    isDeleted: false
  }

  editMode: boolean = false;
  manufacturerId: any = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe( params =>{
      const id = params.get('id');
      if(id) {
       this.editMode = true;
       this.manufacturerId = id;
       this.getManufacturerById(this.manufacturerId);
      }
     });
  }

  addManufacturer(form: NgForm): void {
   if(form.valid)
   {
    if(this.editMode && this.manufacturerId)
    {
      this._manufacturerServices.updateManufacturer(this.manufacturerId, this.manufacturerObj).subscribe({
        next: (success) => {
          this.toastr.success('Manufacturer data has been updated successfully', 'Success', success);
        },
        error: (error) => {
          this.toastr.error('error occured updated while data', 'Error', error);
        }
      }); 
    }else {
      this._manufacturerServices.postManufacturer(this.manufacturerObj).subscribe({
        next: (success) => {
          this.router.navigate(['/admin/manufacturer']);
          form.resetForm();
          this.toastr.success('Manufacturer data has been submitted successfully', 'Success', success); 
        },
        error: (error) => {
          this.toastr.error('error occured submitted while data', 'Error', error);
        }
      });
    } 
   }else{
    this.toastr.error('form is invalid', 'Error');
   }
  }

  getManufacturerById(id: number): void {
  this._manufacturerServices.getManufacturerById(id).subscribe({
    next: (data) => {
      this.manufacturerObj = data;
    },
    error: (error) => {
      this.toastr.error('error occured fetching while data', 'Error', error);
    }
  });
  }
}
