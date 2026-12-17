import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Categoria, Producto } from '../models/product';

@Service()
export class ProductsApi {
  private http = inject(HttpClient);
  private rest = `${environment.supabaseUrl}/rest/v1`;

  getProductos() {
    return this.http.get<Producto[]>(`${this.rest}/exam_products`, {
      params: { select: '*', order: 'id.asc' },
    });
  }

  getCategorias() {
    return this.http.get<Categoria[]>(`${this.rest}/exam_categories`, {
      params: { select: '*', order: 'id.asc' },
    });
  }

  
  imagenUrl(imagePath: string): string {
    return `${environment.supabaseUrl}/storage/v1/object/public/exam-products/${imagePath}`;
  }
}
