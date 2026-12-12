import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Category } from '../categories/category.entity.js';
import { Product } from '../products/product.entity.js';
import { seedCategories, seedProducts } from './seed-data.js';

/** Loads the initial catalogue when the categories table is empty (DB_SEED=true). */
@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    private readonly config: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    if (this.config.get('DB_SEED', 'true') !== 'true') return;

    await this.dataSource.transaction(async (manager) => {
      if ((await manager.count(Category)) > 0) return;

      const categories = await manager.save(
        seedCategories.map((c) => manager.create(Category, c)),
      );
      const bySlug = new Map(categories.map((c) => [c.slug, c.id]));

      await manager.save(
        seedProducts.map(({ category, ...p }) =>
          manager.create(Product, { ...p, categoryId: bySlug.get(category)! }),
        ),
      );
      this.logger.log(
        `Catálogo inicial cargado: ${categories.length} categorías, ${seedProducts.length} productos`,
      );
    });
  }
}
