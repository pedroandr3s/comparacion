export interface ArchivoCargado {
  nombreArchivo: string;
  textoExtraido: string;
}

export interface SolicitudAnalisis {
  archivos: {
    nombre: string;
    texto: string;
  }[];
}

export interface ProyectoCompatible {
  nombreProyecto: string;
  mandante: string;
  tematica: string;
  tipoServicio: string;
  tipoMetodologia: string;
  fechaInicio: string;
  fechaTermino: string;
  monto: string | number;
  estado: 'apto' | 'parcialmente_apto' | 'no_apto';
  relevancia: number;
  razonesMatch: string[];
  descripcionBreve: string;
  equipoClave: string;
  metodologiaResumen: string;
}

export interface ResultadoBusqueda {
  resumenGeneral: string;
  totalProyectosAnalizados: number;
  proyectosCompatibles: ProyectoCompatible[];
  recomendaciones: string[];
}
