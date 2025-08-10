import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperatingSystemTypeService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getOperatingSystemType(): Observable<any> {
    return this.get('OperatingSystemType');
   }

   getOperatingSystemByTypeId(id: number): Observable<any>{
    return this.get(`OperatingSystemType/${id}`);
   }

   postOperatingSystemType(operatingSytemType: any): Observable<any> {
    return this.post('OperatingSystemType', operatingSytemType);
   }
   updateOperatingSystemType(id: number, operatingSystemType: any): Observable<any> {
    return this.put(`OperatingSystemType/${id}`, operatingSystemType);
   }

   deleteOperatingSystem(id: number): Observable<any>{
    return this.delete(`OperatingSystemType/${id}`);
   }
}
