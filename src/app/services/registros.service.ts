import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { evironment } from '../../environments/environment';
import { RequestResult } from '../models/RequestResult.model';
import { Registro, RegistroOnlyMateria } from '../models/Registro.model';

@Injectable({
  providedIn: 'root'
})
export class RegistrosService {
 apiUrl = evironment.apiUrl;
  constructor(
    private readonly http: HttpClient,
  ) { }

  getCounRegistrosByEstudiante(token: string) {
    return this.http.get<RequestResult>(`${this.apiUrl}/api/registro/allEstudiante`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  DeleteRegistroById(token: string,id:string) {
    return this.http.delete<RequestResult>(`${this.apiUrl}/api/registro/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  CrearRegistro(token: string,registroOnlyMateria:RegistroOnlyMateria) {
    return this.http.post<RequestResult>(`${this.apiUrl}/api/registro`,{"idMateria":registroOnlyMateria.IdMateria}, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  getEstudiantesInscritosPorMateria(token:string,idMateria:string){
    return this.http.post<RequestResult>(`${this.apiUrl}/api/registro/EstudiantesByMateria`,{"idMateria":idMateria}, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

  }
}
