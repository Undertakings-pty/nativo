import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { decimalToNumber } from '../products/product.entity.js';
import { OrderItem } from './order-item.entity.js';

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled';

@Entity({ name: 'orders' })
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 20, unique: true })
  code: string;

  @Column({ type: 'nvarchar', length: 120 })
  customerName: string;

  @Column({ type: 'nvarchar', length: 200 })
  email: string;

  @Column({ type: 'nvarchar', length: 40 })
  phone: string;

  @Column({ type: 'nvarchar', length: 300 })
  address: string;

  @Column({ type: 'nvarchar', length: 120 })
  city: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalToNumber })
  subtotal: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalToNumber })
  shipping: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalToNumber })
  total: number;

  @Column({ type: 'nvarchar', length: 20, default: 'pending' })
  status: OrderStatus;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: Relation<OrderItem[]>;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;
}
