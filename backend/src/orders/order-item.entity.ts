import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, type Relation } from 'typeorm';
import { decimalToNumber } from '../products/product.entity.js';
import { Order } from './order.entity.js';

@Entity({ name: 'order_items' })
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Order, (order) => order.items, { nullable: false, onDelete: 'CASCADE' })
  order: Relation<Order>;

  @Column({ type: 'int' })
  productId: number;

  /** Name and price are copied so the order survives catalogue edits. */
  @Column({ type: 'nvarchar', length: 160 })
  productName: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalToNumber })
  unitPrice: number;

  @Column({ type: 'int' })
  quantity: number;
}
