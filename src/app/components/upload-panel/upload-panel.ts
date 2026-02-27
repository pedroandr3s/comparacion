import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArchivoCargado, SolicitudAnalisis } from '../../models/interfaces';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.mjs';

@Component({
  selector: 'app-upload-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload-panel.html',
  styleUrl: './upload-panel.scss',
})
export class UploadPanel {
  @Output() analizar = new EventEmitter<SolicitudAnalisis>();

  archivos: ArchivoCargado[] = [];
  extrayendo = false;
  extrayendoNombre = '';
  error = '';

  async onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.error = '';
    const files = Array.from(input.files);
    const noPdf = files.filter(f => f.type !== 'application/pdf');
    if (noPdf.length > 0) {
      this.error = `Archivos no PDF ignorados: ${noPdf.map(f => f.name).join(', ')}`;
    }

    const pdfs = files.filter(f => f.type === 'application/pdf');
    for (const file of pdfs) {
      if (this.archivos.some(a => a.nombreArchivo === file.name)) continue;
      this.extrayendo = true;
      this.extrayendoNombre = file.name;
      try {
        const texto = await this.extraerTextoPDF(file);
        this.archivos.push({ nombreArchivo: file.name, textoExtraido: texto });
      } catch (e: any) {
        this.error = `Error en ${file.name}: ${e.message}`;
      }
    }
    this.extrayendo = false;
    this.extrayendoNombre = '';
    input.value = '';
  }

  private async extraerTextoPDF(file: File): Promise<string> {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
    let texto = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      texto += content.items.map((item: any) => item.str).join(' ') + '\n';
    }
    return texto;
  }

  eliminar(index: number) {
    this.archivos.splice(index, 1);
  }

  limpiarTodo() {
    this.archivos = [];
    this.error = '';
  }

  enviar() {
    const solicitud: SolicitudAnalisis = {
      archivos: this.archivos.map(a => ({
        nombre: a.nombreArchivo,
        texto: a.textoExtraido,
      })),
    };
    this.analizar.emit(solicitud);
  }
}
