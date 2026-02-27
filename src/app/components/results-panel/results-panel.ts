import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultadoBusqueda, ProyectoCompatible } from '../../models/interfaces';

@Component({
  selector: 'app-results-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-panel.html',
  styleUrl: './results-panel.scss',
})
export class ResultsPanel {
  @Input() resultados: ResultadoBusqueda | null = null;
  @Input() cargando = false;
  @Input() error = '';

  expandidos = new Set<string>();

  get aptos(): ProyectoCompatible[] {
    return this.resultados?.proyectosCompatibles.filter(p => p.estado === 'apto') || [];
  }

  get parciales(): ProyectoCompatible[] {
    return this.resultados?.proyectosCompatibles.filter(p => p.estado === 'parcialmente_apto') || [];
  }

  get noAptos(): ProyectoCompatible[] {
    return this.resultados?.proyectosCompatibles.filter(p => p.estado === 'no_apto') || [];
  }

  toggleExpand(key: string) {
    if (this.expandidos.has(key)) {
      this.expandidos.delete(key);
    } else {
      this.expandidos.add(key);
    }
  }

  isExpanded(key: string): boolean {
    return this.expandidos.has(key);
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'apto': return 'estado-apto';
      case 'parcialmente_apto': return 'estado-parcial';
      case 'no_apto': return 'estado-no-apto';
      default: return '';
    }
  }

  getEstadoTexto(estado: string): string {
    switch (estado) {
      case 'apto': return 'Apto';
      case 'parcialmente_apto': return 'Parcialmente Apto';
      case 'no_apto': return 'No Apto';
      default: return estado;
    }
  }

  getRelevanciaColor(relevancia: number): string {
    if (relevancia >= 70) return '#059669';
    if (relevancia >= 30) return '#d97706';
    return '#dc2626';
  }

  formatMonto(monto: string | number): string {
    if (!monto && monto !== 0) return 'No especificado';
    if (typeof monto === 'number') {
      return '$' + monto.toLocaleString('es-CL');
    }
    if (monto.trim() === '') return 'No especificado';
    return monto;
  }
}
