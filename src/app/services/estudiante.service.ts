import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { evironment } from '../../environments/environment';
import { RequestResult } from '../models/RequestResult.model';
import { Estudiante } from '../models/Estudiante.model';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  apiUrl = evironment.apiUrl;

  constructor(
        private readonly http: HttpClient,
  ) { }

  getEstudianteByToken(token: string) {
    return this.http.get<RequestResult>(`${this.apiUrl}/api/estudiante/informacionEstudiante`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  CrearEstudiante(estudiante:Estudiante){
    return this.http.post<RequestResult>(`${this.apiUrl}/api/estudiante/crearEstudiante`,{
      
      "nombre":estudiante.nombre,
      "correo":estudiante.correo
    });
  }
}
