import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PhysicalServerService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getProcessor(): Observable<any> {
    return this.get('Processor');
   }

   getPhysicalServer(): Observable<any> {
    return this.get('PhysicalServer');
   }

   getPhysicalServerById(id: number): Observable<any> {
    return this.get(`PhysicalServer/${id}`);
   }

   deletePhysicalServers(id: number): Observable<any> {
    return this.delete(`PhysicalServer/${id}`);
   }
}
