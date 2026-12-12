import { Body, Controller, Post } from '@nestjs/common';
import { CreateCustomerDto } from './create-customer.dto.js';
import { CustomersService } from './customers.service.js';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  register(@Body() dto: CreateCustomerDto) {
    return this.customersService.register(dto);
  }
}
