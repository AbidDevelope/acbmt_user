import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ManufacturerService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getManufacturer(): Observable<any> {
    return this.get('Manufacturer');
   }

   getManufacturerById(id: number): Observable<any> {
    return this.get(`Manufacturer/${id}`);
   }

   postManufacturer(manufacturer: any): Observable<any> {
    return this.post('Manufacturer', manufacturer);
   }

   updateManufacturer(id: number, manufacturer: any): Observable<any> {
    return this.put(`Manufacturer/${id}`, manufacturer);
   }

   deleteManufacturer(id:number): Observable<any> {
    return this.delete(`Manufacturer/${id}`);
   }
  }