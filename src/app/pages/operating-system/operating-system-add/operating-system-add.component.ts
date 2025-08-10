import { Component, OnInit  } from '@angular/core';
import { RouterLink, RouterOutlet, Router, ActivatedRoute } from '@angular/router';
import { OperatingSystemService } from '../../../services/operatingSystem/operating-system.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { FormsModule, NgForm , NgModel} from '@angular/forms';

@Component({
  selector: 'app-operating-system-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  templateUrl: './operating-system-add.component.html',
  styleUrl: './operating-system-add.component.scss'
})
export class OperatingSystemAddComponent implements OnInit  {

  constructor(private _operatingSystemServices: OperatingSystemService,
    private toastr: ToastrService, private router: Router, private route: ActivatedRoute
  ) {}

  operatingSystemObj: any = {
    name: '',
    typeId: '',
    version: '',
    isActive: true,
    isDeleted: false
  }

  operatingSystemTypes: any[] = [];

  editMode: boolean = false;
  operatingSystemId: any = '';

  ngOnInit(): void {
    this.getOperatingSystemType();
    this.route.paramMap.subscribe( params =>{
     const id = params.get('id');
     if(id) {
      this.editMode = true;
      this.operatingSystemId = id;
      this.getOperatingSystemById(this.operatingSystemId);
     }
    });
  }

  getOperatingSystemType(): void {
    this._operatingSystemServices.getOperatingSystemType().subscribe({
      next: (success) => {
        this.operatingSystemTypes = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }

  addOperatingSystem(form: NgForm): void {
     if(form.valid)
     {
      if(this.editMode && this.operatingSystemId)
      {
        this._operatingSystemServices.updateOperatingSytem(this.operatingSystemObj, this.operatingSystemId).subscribe({
          next: (success) => {
            this.toastr.success('Operating Sytem data has been updated successfully', 'Success', success);
          },
          error: (error) => {
            this.toastr.error('error occured while update data', 'Error', error);
          }
        });
      }else {
        this._operatingSystemServices.postOperatingSystem(this.operatingSystemObj).subscribe({
          next: (success) => {
           this.router.navigate(['/admin/operating-system']);
           form.resetForm();
           this.toastr.success('Data has been submitted successfully.', 'Success', success);
          },
          error: (error) => {
           this.toastr.error('error occured while submitted data', 'Error', error);
          }
        });
      }
     }else{
      this.toastr.error('error occured while getting form', 'Error');
     }
  }

  getOperatingSystemById(id: number): void {
    this._operatingSystemServices.getOperatingSystemById(id).subscribe({
      next: (data) => {
        this.operatingSystemObj = data;
      },
      error: (error) => {
        this.toastr.error('error occured while data fetching', 'Error', error);
      }
    });
  }

  validateInteger(event: Event, control: NgModel): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (!/^\d+(\.\d+)?$/.test(value)) {
      control.control.setErrors({ float: true });
    } else {
      control.control.setErrors(null);
    }
  }
}
