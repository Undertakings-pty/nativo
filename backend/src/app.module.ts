import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './categories/categories.module.js';
import { ContactModule } from './contact/contact.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { SeedService } from './database/seed.service.js';
import { OrdersModule } from './orders/orders.module.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mssql',
        host: config.get('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 1433)),
        username: config.get('DB_USER', 'sa'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get('DB_NAME', 'Nativo'),
        autoLoadEntities: true,
        // Development only: lets TypeORM create/alter tables. In other
        // environments run the scripts in ../database instead.
        synchronize: config.get('DB_SYNC', 'false') === 'true',
        options: {
          encrypt: config.get('DB_ENCRYPT', 'false') === 'true',
          trustServerCertificate: config.get('DB_TRUST_CERT', 'true') === 'true',
        },
      }),
    }),
    CategoriesModule,
    ProductsModule,
    ContactModule,
    OrdersModule,
    CustomersModule,
  ],
  providers: [SeedService],
})
export class AppModule {}
