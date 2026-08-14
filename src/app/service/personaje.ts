import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
  
})
export class Personaje {
  private http: Inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api/character';
  obtenerPersonajes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
