import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiConfig } from '@core/services/api-config';
import { ExampleItem } from '@models/example-item.model';

/** Data-access service: components must go through this, never HttpClient. */
@Injectable({ providedIn: 'root' })
export class ExampleApi {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ApiConfig);

  getItems(): Observable<ExampleItem[]> {
    return this.http.get<ExampleItem[]>(this.config.url('examples'));
  }
}
