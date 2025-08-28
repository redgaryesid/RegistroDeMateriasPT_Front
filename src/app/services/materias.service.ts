import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { evironment } from '../../environments/environment';
import { RequestResult } from '../models/RequestResult.model';

@Injectable({
  providedIn: 'root'
})
export class MateriasService {

  apiUrl = evironment.apiUrl;

  constructor(
        private readonly http: HttpClient,
  ) { }
  getAllMaterias(token: string) {
    return this.http.get<RequestResult>(`${this.apiUrl}/api/materia/all`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  
}
