import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { evironment } from '../../environments/environment';
import { TokenService } from './token.service';
import { RequestResult } from '../models/RequestResult.model';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  apiUrl = evironment.apiUrl;
  constructor(
    private readonly http: HttpClient,
    private readonly tokenService: TokenService
  ) { }
  login(correo: string) {
    return this.http.post<RequestResult>(`${this.apiUrl}/api/estudiante/login`, { correo }).pipe(
      tap(response => {
        if (response.success && response.data.token) {
          this.tokenService.saveToken(response.data.token);
        }
      }
      )
    );
  }
}
