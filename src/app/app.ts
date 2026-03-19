import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  libros: any[] = [
    { id: 1, titulo: 'Angular Básico', autor: 'Juan Pérez', anio: 2022 }
  ];

  titulo: string = '';
  autor: string = '';
  anio: number | null = null;

  editando: boolean = false;
  editId: number | null = null;

  guardar() {

    if (!this.titulo || !this.autor || !this.anio) {
      alert('Completa todos los campos');
      return;
    }

    if (this.editando && this.editId !== null) {

      const index = this.libros.findIndex(l => l.id === this.editId);

      this.libros[index] = {
        id: this.editId,
        titulo: this.titulo,
        autor: this.autor,
        anio: this.anio
      };

      this.editando = false;
      this.editId = null;

    } else {

      this.libros.push({
        id: Date.now(),
        titulo: this.titulo,
        autor: this.autor,
        anio: this.anio
      });

    }

    this.limpiar();
  }

  editar(libro: any) {
    this.titulo = libro.titulo;
    this.autor = libro.autor;
    this.anio = libro.anio;
    this.editando = true;
    this.editId = libro.id;
  }

  eliminar(id: number) {
    this.libros = this.libros.filter(l => l.id !== id);
  }

  limpiar() {
    this.titulo = '';
    this.autor = '';
    this.anio = null;
  }

}