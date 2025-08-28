import { Injectable } from '@angular/core';

import { getCookie, setCookie,removeCookie } from 'typescript-cookie';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }
    saveToken(token: string) {
    setCookie('Token-RegistroMaterias', token, { expires: 1, path: '/' });
  }

  getToken() {
    const token= getCookie('Token-RegistroMaterias');
    return token;
  }

  removeToken() {
    removeCookie('Token-RegistroMaterias');
  }

}
