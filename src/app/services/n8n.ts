import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { SolicitudAnalisis, ResultadoBusqueda } from '../models/interfaces';

@Injectable({
  providedIn: 'root',
})
export class N8nService {
  private webhookUrl = 'https://naitus.app.n8n.cloud/webhook/comparacion';

  constructor(private http: HttpClient) {}

  buscarProyectos(datos: SolicitudAnalisis): Observable<ResultadoBusqueda> {
    return this.http.post<ResultadoBusqueda | ResultadoBusqueda[]>(this.webhookUrl, datos).pipe(
      map(res => Array.isArray(res) ? res[0] : res)
    );
  }
}
