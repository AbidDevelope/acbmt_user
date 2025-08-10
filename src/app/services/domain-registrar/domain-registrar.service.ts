import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DomainRegistrarService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getDomainRegistrar(): Observable<any> {
    return this.get('DomainRegistrar');
   }

   postDomainRegistrar(domainRegistrar: any): Observable<any>
   {
    return this.post('DomainRegistrar', domainRegistrar);
   }

   getDomainRegistrarById(id: number): Observable<any>{
     return this.get(`DomainRegistrar/${id}`);
   }

   deleteDomanRegistrar(id: number): Observable<any> {
    return this.delete(`DomainRegistrar/${id}`);
   }
}
