import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactMessage } from './contact-message.entity.js';
import { CreateContactMessageDto } from './create-contact-message.dto.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage) private readonly messages: Repository<ContactMessage>,
  ) {}

  async create(dto: CreateContactMessageDto): Promise<{ id: number; createdAt: Date }> {
    const saved = await this.messages.save(
      this.messages.create({
        name: dto.name.trim(),
        email: dto.email.trim(),
        phone: dto.phone?.trim() || null,
        subject: dto.subject.trim(),
        message: dto.message.trim(),
      }),
    );
    return { id: saved.id, createdAt: saved.createdAt };
  }
}
