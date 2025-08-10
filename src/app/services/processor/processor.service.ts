import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProcessorService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getProcessors(): Observable<any> {
    return this.get('processor')
  }

  addProcessor(processor: any): Observable<any> {
    return this.post('processor', processor);
  }

  getProcessorById(id: number): Observable<any> {
    return this.get(`processor/${id}`);
  }

  getProcessorFamilies(): Observable<any> {
    return this.get('ProcessorFamily');
  }

  deleteProcessor(id: number): Observable<any> {
    return this.delete(`processor/${id}`);
  }

  updateProcessor(id: number, processor: any): Observable<any> {
    return this.put(`processor/${id}`, processor);
  }
}
