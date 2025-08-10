import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HardDiskTypeService extends BaseService {

  constructor(http: HttpClient) {
    super(http)
   }

   getHardDiskType(): Observable<any> {
    return this.get('HardDiskType');
   }

   postHardDiskType(hardDiskType: any): Observable<any> {
       return this.post('HardDiskType', hardDiskType);
   }

   getHardDiskTypeById(id: number): Observable<any> {
    return this.get(`HardDiskType/${id}`);
   }

   updateHardDiskType(id: number, hardDiskType: any): Observable<any> {
     return this.put(`HardDiskType/${id}`, hardDiskType);
   }

   deleteHardDiskType(id: number): Observable<any> {
    return this.delete(`HardDiskType/${id}`);
   }
}
