import { IsDateString, IsEmail, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsEmail()
  @MaxLength(200)
  email: string;

  /** YYYY-MM-DD */
  @IsDateString({ strict: true })
  birthDate: string;

  @IsString()
  @Matches(/^[0-9 +()-]{7,20}$/, { message: 'phone must be a valid phone number' })
  phone: string;
}
