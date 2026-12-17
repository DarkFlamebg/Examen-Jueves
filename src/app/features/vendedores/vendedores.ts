import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Persona } from '../../core/models/persona';
import { PersonasApi } from '../../core/services/personas-api';

@Component({
  imports: [FormsModule],
  selector: 'app-vendedores',
  styleUrl: './vendedores.css',
  templateUrl: './vendedores.html',
})
export class Vendedores {
  private api = inject(PersonasApi);

  vendedores = signal<Persona[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  busqueda = '';

  constructor() {
    this.api.getVendedores().subscribe({
      next: (data) => {
        this.vendedores.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los vendedores. Intenta de nuevo.');
        this.loading.set(false);
      },
    });
  }

  filtrar(): Persona[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.vendedores().filter((v) => v.name.toLowerCase().includes(texto));
  }

  iniciales(nombre: string): string {
    return nombre
      .trim()
      .split(' ')
      .slice(0, 2)
      .map((palabra) => palabra[0]?.toUpperCase() ?? '')
      .join('');
  }
}
