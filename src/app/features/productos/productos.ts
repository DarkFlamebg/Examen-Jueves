import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Categoria, Producto } from '../../core/models/product';
import { ProductsApi } from '../../core/services/products-api';

@Component({
  imports: [CurrencyPipe, FormsModule],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos {
  private api = inject(ProductsApi);

  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  busqueda = '';

  constructor() {
    forkJoin({
      productos: this.api.getProductos(),
      categorias: this.api.getCategorias(),
    }).subscribe({
      next: ({ productos, categorias }) => {
        this.productos.set(productos);
        this.categorias.set(categorias);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los productos. Intenta de nuevo.');
        this.loading.set(false);
      },
    });
  }

  filtrar(): Producto[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.productos().filter((p) => p.name.toLowerCase().includes(texto));
  }

  nombreCategoria(id: number): string {
    return this.categorias().find((c) => c.id === id)?.name ?? 'Sin categoría';
  }

  imagenUrl(path: string): string {
    return this.api.imagenUrl(path);
  }
}
