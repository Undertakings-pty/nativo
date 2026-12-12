import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateCustomerDto } from './create-customer.dto.js';
import { Customer } from './customer.entity.js';

/** SQL Server: 2627 unique constraint, 2601 unique index. */
const UNIQUE_VIOLATION = new Set([2627, 2601]);

export function isValidBirthDate(value: string, today = new Date()): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
  const oldest = new Date(today);
  oldest.setUTCFullYear(today.getUTCFullYear() - 120);
  return date <= today && date >= oldest;
}

@Injectable()
export class CustomersService {
  constructor(@InjectRepository(Customer) private readonly customers: Repository<Customer>) {}

  async register(dto: CreateCustomerDto) {
    if (!isValidBirthDate(dto.birthDate)) {
      throw new BadRequestException('La fecha de nacimiento no es válida');
    }
    try {
      const saved = await this.customers.save(
        this.customers.create({
          name: dto.name.trim(),
          email: dto.email.trim().toLowerCase(),
          birthDate: dto.birthDate,
          phone: dto.phone.trim(),
        }),
      );
      return { id: saved.id, name: saved.name, email: saved.email };
    } catch (error) {
      const number = (error as QueryFailedError & { driverError?: { number?: number } })
        .driverError?.number;
      if (error instanceof QueryFailedError && number && UNIQUE_VIOLATION.has(number)) {
        throw new ConflictException('Ya existe una cuenta con ese correo');
      }
      throw error;
    }
  }
}
