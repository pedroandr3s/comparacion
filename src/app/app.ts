import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadPanel } from './components/upload-panel/upload-panel';
import { ResultsPanel } from './components/results-panel/results-panel';
import { N8nService } from './services/n8n';
import { SolicitudAnalisis, ResultadoBusqueda } from './models/interfaces';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UploadPanel, ResultsPanel],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  resultados: ResultadoBusqueda | null = null;
  cargando = false;
  error = '';
  mostrarResultados = false;

  constructor(private n8nService: N8nService) {}

  onBuscar(datos: SolicitudAnalisis) {
    this.cargando = true;
    this.error = '';
    this.mostrarResultados = true;
    this.resultados = null;

    this.n8nService.buscarProyectos(datos).subscribe({
      next: (res) => {
        this.resultados = res;
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.message || 'Error al conectar con n8n. Verifique que el webhook este activo.';
        this.cargando = false;
      },
    });
  }

  volverFormulario() {
    this.mostrarResultados = false;
    this.resultados = null;
    this.error = '';
  }
}
