import { Component } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { DomainRegistrarService } from '../../../services/domain-registrar/domain-registrar.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-domain-registrar-add',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './domain-registrar-add.component.html',
  styleUrl: './domain-registrar-add.component.scss'
})
export class DomainRegistrarAddComponent {

   constructor(private _domainRegistrarServices: DomainRegistrarService,
    private toastr: ToastrService, private router: Router
   ) {}

  domainRegistrarObj: any = {
    name: '',
    apiBaseUrl: '',
    apiKey: '',
    commissionPercent: '',
    isActive: true,
    isDeleted: false
  }

  addDomainRegistrar(form: NgForm): void {
    if(form.valid)
    {
      this._domainRegistrarServices.postDomainRegistrar(this.domainRegistrarObj).subscribe({
        next: (success) => {
          this.router.navigate(['/admin/domain-registrar']);
          this.toastr.success('Data has been submitted successfully', 'Success', success);
        },
        error: (error) => {
          this.toastr.error('error occured submitted while data', 'Error', error);
        }
      });
    }else{
      this.toastr.error('form is invalid', 'Error');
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
