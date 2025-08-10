import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RamTypeService extends BaseService {

  constructor(http: HttpClient) { 
    super(http);
  }

  getRamType(): Observable<any> {
    return this.get('RamType');
  }

  addRamType(ramType: any): Observable<any> {
    return this.post('RamType', ramType);
  }

  getRamTypeById(id: number): Observable<any> {
    return this.get(`RamType/${id}`);
  }

  updateRamType(id: number, ramType: any): Observable<any> {
    return this.put(`RamType/${id}`, ramType);
  }

  deleteRamType(id: number): Observable<any> {
    return this.delete(`RamType/${id}`);
  }
}
