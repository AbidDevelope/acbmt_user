import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperatingSystemService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }
   
   getOperatingSystemType(): Observable<any> {
    return this.get('OperatingSystemType');
   }

   getOperatingSystem(): Observable<any> {
    return this.get('OperatingSystem');
   }

   getOperatingSystemById(id: number): Observable<any> {
    return this.get(`OperatingSystem/${id}`);
   }

   postOperatingSystem(operatingSystem: any): Observable<any> {
    return this.post('OperatingSystem', operatingSystem);
   }

   updateOperatingSytem(id: number, operatingSytem: any): Observable<any>{
    return this.put(`OperatingSystem/${id}`, operatingSytem);
   }

   deleteOperatingSystem(id: number): Observable<any> {
    return this.delete(`OperatingSystem/${id}`);
   }
}
