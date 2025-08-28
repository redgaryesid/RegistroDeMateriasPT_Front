import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { evironment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DBService {

  apiUrl = evironment.apiUrl;
  constructor(private readonly http: HttpClient) { }

  
  createDB(){
    return this.http.get(`${this.apiUrl}/api/db/Createdb`);
  }

  deleteDB(){
    return this.http.get(`${this.apiUrl}/api/db/Deletedb`);
  }
}
