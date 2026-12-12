import { randomBytes } from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, In, MoreThanOrEqual } from 'typeorm';
import { Product } from '../products/product.entity.js';
import { CreateOrderDto } from './create-order.dto.js';
import { OrderItem } from './order-item.entity.js';
import { Order } from './order.entity.js';
import { computeTotals } from './pricing.js';

@Injectable()
export class OrdersService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async create(dto: CreateOrderDto) {
    // Merge repeated lines for the same product.
    const quantities = new Map<number, number>();
    for (const item of dto.items) {
      quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
    }
    const ids = [...quantities.keys()];

    return this.dataSource.transaction(async (manager) => {
      const products = await manager.findBy(Product, { id: In(ids), active: true });
      if (products.length !== ids.length) {
        throw new BadRequestException('Uno o más productos ya no están disponibles');
      }

      // Prices always come from the database, never from the client.
      const lines = products.map((p) => ({
        product: p,
        unitPrice: p.price,
        quantity: quantities.get(p.id)!,
      }));

      for (const line of lines) {
        const result = await manager.decrement(
          Product,
          { id: line.product.id, stock: MoreThanOrEqual(line.quantity) },
          'stock',
          line.quantity,
        );
        if (!result.affected) {
          throw new ConflictException(`Stock insuficiente para "${line.product.name}"`);
        }
      }

      const totals = computeTotals(lines);
      const order = manager.create(Order, {
        code: `NTV-${randomBytes(4).toString('hex').toUpperCase()}`,
        customerName: dto.customerName.trim(),
        email: dto.email.trim(),
        phone: dto.phone.trim(),
        address: dto.address.trim(),
        city: dto.city.trim(),
        ...totals,
        status: 'pending',
        items: lines.map((l) =>
          manager.create(OrderItem, {
            productId: l.product.id,
            productName: l.product.name,
            unitPrice: l.unitPrice,
            quantity: l.quantity,
          }),
        ),
      });
      const saved = await manager.save(order);
      return this.toView(saved);
    });
  }

  async findByCode(code: string) {
    const order = await this.dataSource.getRepository(Order).findOne({
      where: { code },
      relations: { items: true },
    });
    if (!order) throw new NotFoundException('Pedido no encontrado');
    return this.toView(order);
  }

  private toView(order: Order) {
    return {
      code: order.code,
      customerName: order.customerName,
      status: order.status,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      createdAt: order.createdAt,
      items: order.items.map(({ productId, productName, unitPrice, quantity }) => ({
        productId,
        productName,
        unitPrice,
        quantity,
      })),
    };
  }
}
