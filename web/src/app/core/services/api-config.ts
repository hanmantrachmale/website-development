import { Injectable } from '@angular/core';
import { environment } from '@env/environment';

/** Single source for API configuration. */
@Injectable({ providedIn: 'root' })
export class ApiConfig {
  readonly baseUrl = environment.apiBaseUrl;

  url(path: string): string {
    return `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
  }
}
