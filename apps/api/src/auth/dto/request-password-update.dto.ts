import { IsEmail } from 'class-validator'

export class RequestPasswordUpdateDto {
  @IsEmail()
  email!: string
}