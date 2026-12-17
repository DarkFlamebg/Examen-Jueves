import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Persona } from '../models/persona';

@Service()
export class PersonasApi {
  private http = inject(HttpClient);
  private rest = `${environment.supabaseUrl}/rest/v1`;

  getClientes() {
    return this.http.get<Persona[]>(`${this.rest}/exam_customers`, {
      params: { select: '*', order: 'id.asc' },
    });
  }

  getVendedores() {
    return this.http.get<Persona[]>(`${this.rest}/exam_sellers`, {
      params: { select: '*', order: 'id.asc' },
    });
  }
}
