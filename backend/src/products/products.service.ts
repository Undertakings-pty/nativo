import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Product } from './product.entity.js';

export interface ProductFilter {
  category?: string;
  featured?: boolean;
}

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private readonly products: Repository<Product>) {}

  findAll(filter: ProductFilter = {}): Promise<Product[]> {
    return this.products.find({
      where: {
        active: true,
        ...(filter.featured ? { featured: true } : {}),
        ...(filter.category ? { category: { slug: filter.category } } : {}),
      },
      relations: { category: true },
      order: { featured: 'DESC', id: 'ASC' },
    });
  }

  async findBySlug(slug: string): Promise<Product> {
    const product = await this.products.findOne({
      where: { slug, active: true },
      relations: { category: true },
    });
    if (!product) {
      throw new NotFoundException(`Producto "${slug}" no encontrado`);
    }
    return product;
  }

  findActiveByIds(ids: number[]): Promise<Product[]> {
    return this.products.findBy({ id: In(ids), active: true });
  }
}
