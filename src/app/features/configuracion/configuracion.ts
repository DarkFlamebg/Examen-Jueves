import { Component, inject, signal } from '@angular/core';
import { Categoria } from '../../core/models/product';
import { ProductsApi } from '../../core/services/products-api';

@Component({
  imports: [],
  selector: 'app-configuracion',
  styleUrl: './configuracion.css',
  templateUrl: './configuracion.html',
})
export class Configuracion {
  private api = inject(ProductsApi);

  categorias = signal<Categoria[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  filtro = signal('todos');

  constructor() {
    this.api.getCategorias().subscribe({
      next: (data) => {
        this.categorias.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar las categorías. Intenta de nuevo.');
        this.loading.set(false);
      },
    });
  }

  filtrar(): Categoria[] {
    if (this.filtro() === 'activos') return this.categorias().filter((c) => c.active);
    if (this.filtro() === 'inactivos') return this.categorias().filter((c) => !c.active);
    return this.categorias();
  }

  cambiarFiltro(event: Event): void {
    this.filtro.set((event.target as HTMLSelectElement).value);
  }
}
