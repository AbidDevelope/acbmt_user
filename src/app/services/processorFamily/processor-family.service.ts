import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProcessorFamilyService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getProcessorFamily(): Observable<any> {
    return this.get('ProcessorFamily');
   }

   addProcessorFamily(processorFamilies: any): Observable<any> {
     return this.post('ProcessorFamily', processorFamilies);
   }

   getProcessorFamilyById(id: number): Observable<any> {
    return this.get(`ProcessorFamily/${id}`);
   }

   updateProcessorFamily(id: number, processorFamily: any): Observable<any> {
    return this.put(`ProcessorFamily/${id}`, processorFamily);
   }

   deleteProcessorFamily(id: number): Observable<any> {
    return this.delete(`ProcessorFamily/${id}`);
   }
}
