import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FuturamaService {
  private http = inject(HttpClient);
  
  // Probemos con esta URL que devuelve los datos más rápido
  private API_URL = 'https://futuramaapi.com/api/characters';

  getCharacters(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }
}