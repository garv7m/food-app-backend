import {
  IsEmail,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  MinLength,
  IsPhoneNumber
} from 'class-validator'
import { Type } from 'class-transformer'

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  userName!: string

  @IsNotEmpty()
  @IsEmail()
  email!: string

  @IsNotEmpty()
  @Type(() => Number)
  @IsPhoneNumber('IN')
  phone!: number

  @IsNotEmpty()
  @IsString()
  @IsNotEmpty()
  place!: string

  @IsNotEmpty()
  @IsEnum(Gender)
  gender!: Gender

  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password!: string

  @IsNotEmpty()
  @IsOptional()
  @IsMongoId({ each: true })
  favourites?: string[]
}

export class LoginDto {
  @IsNotEmpty()
  @IsEmail()
  email!: string

  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password!: string
}
