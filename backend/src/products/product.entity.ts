import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Category } from '../categories/category.entity.js';

/** SQL Server DECIMAL comes back as a string; expose it as a number. */
export const decimalToNumber = {
  to: (value: number | null) => value,
  from: (value: string | null) => (value === null ? null : Number(value)),
};

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 120, unique: true })
  slug: string;

  @Column({ type: 'nvarchar', length: 40, unique: true })
  sku: string;

  @Column({ type: 'nvarchar', length: 160 })
  name: string;

  @Column({ type: 'nvarchar', length: 240 })
  tagline: string;

  @Column({ type: 'nvarchar', length: 'MAX' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalToNumber })
  price: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    transformer: decimalToNumber,
  })
  compareAtPrice: number | null;

  /** e.g. "250 ml", "4 piezas" */
  @Column({ type: 'nvarchar', length: 40 })
  sizeLabel: string;

  /** Key the storefront uses to draw the product illustration. */
  @Column({ type: 'nvarchar', length: 40 })
  visual: string;

  /** Stored as JSON text. */
  @Column({ type: 'simple-json' })
  highlights: string[];

  @Column({ type: 'nvarchar', length: 'MAX' })
  ingredients: string;

  @Column({ type: 'nvarchar', length: 'MAX' })
  howToUse: string;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'bit', default: false })
  featured: boolean;

  @Column({ type: 'bit', default: true })
  active: boolean;

  @Column({ type: 'int' })
  categoryId: number;

  @ManyToOne(() => Category, (category) => category.products, { nullable: false })
  category: Relation<Category>;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;
}
