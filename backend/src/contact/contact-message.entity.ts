import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'contact_messages' })
export class ContactMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 120 })
  name: string;

  @Column({ type: 'nvarchar', length: 200 })
  email: string;

  @Column({ type: 'nvarchar', length: 40, nullable: true })
  phone: string | null;

  @Column({ type: 'nvarchar', length: 160 })
  subject: string;

  @Column({ type: 'nvarchar', length: 'MAX' })
  message: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;
}
