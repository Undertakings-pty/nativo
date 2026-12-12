import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Category, Product } from './models';

/** Catalogue loaded once and shared by every page. */
@Injectable({ providedIn: 'root' })
export class ProductsStore {
  readonly products = httpResource<Product[]>(() => `${environment.apiUrl}/products`, {
    defaultValue: [],
  });
  readonly categories = httpResource<Category[]>(() => `${environment.apiUrl}/categories`, {
    defaultValue: [],
  });
}
