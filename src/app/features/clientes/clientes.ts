import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Persona } from '../../core/models/persona';
import { PersonasApi } from '../../core/services/personas-api';

@Component({
  imports: [FormsModule],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes {
  private api = inject(PersonasApi);

  clientes = signal<Persona[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  busqueda = '';

  constructor() {
    this.api.getClientes().subscribe({
      next: (data) => {
        this.clientes.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los clientes. Intenta de nuevo.');
        this.loading.set(false);
      },
    });
  }

  filtrar(): Persona[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.clientes().filter((c) => c.name.toLowerCase().includes(texto));
  }

  contarActivos(): number {
    return this.clientes().filter((c) => c.active).length;
  }

  contarInactivos(): number {
    return this.clientes().filter((c) => !c.active).length;
  }
}
