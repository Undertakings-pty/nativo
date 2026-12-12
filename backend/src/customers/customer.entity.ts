import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'customers' })
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 120 })
  name: string;

  @Column({ type: 'nvarchar', length: 200, unique: true })
  email: string;

  /** YYYY-MM-DD */
  @Column({ type: 'date' })
  birthDate: string;

  @Column({ type: 'nvarchar', length: 40 })
  phone: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;
}
