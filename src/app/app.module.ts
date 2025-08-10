import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { DataTablesModule } from 'angular-datatables';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

@NgModule({
  declarations: [
    
  ],
  imports: [
    BrowserModule,
    CommonModule, 
    FormsModule,
    DataTablesModule,
    NgMultiSelectDropDownModule.forRoot()
  ],
  providers: [],
  bootstrap: []
})
export class AppModule { }
