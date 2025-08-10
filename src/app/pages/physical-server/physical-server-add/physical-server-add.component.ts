import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PhysicalServerService } from '../../../services/physicalServer/physical-server.service';
import { ToastrService } from 'ngx-toastr';
import { IDropdownSettings, NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-physical-server-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgMultiSelectDropDownModule, CommonModule, FormsModule ],
  templateUrl: './physical-server-add.component.html',
  styleUrl: './physical-server-add.component.scss'
})
export class PhysicalServerAddComponent implements OnInit {

  constructor(private _physicalServerServices: PhysicalServerService, 
    private toastr: ToastrService
  ) {

  }

  processorDropdownList: any[]= [];
  dropdownSettings: IDropdownSettings = {};
  selectedItems: any[] = [];

  ngOnInit(): void {
    this.getProcessor();
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'id',
      textField: 'item_text',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true
    };
  }

  onItemSelect(item: any) {
    console.log(item);
  }

  onSelectAll(items: any) {
    console.log(items);
  }


  getProcessor(): void{
    this._physicalServerServices.getProcessor().subscribe({
      next: (response) => {
        console.log(response);
        this.processorDropdownList = response.model.map((processor: { model: any; }) => ({
          item_text: processor.model,
        }));
      },
      error: (error) => {
        this.toastr.error('error occured fetching while data', 'Error', error);
      }
    });
  }

  onSubmit(form: NgForm): void{
    
  }
}
