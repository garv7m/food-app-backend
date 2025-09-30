import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Min,
  Max,
  MinLength,
  IsPhoneNumber
} from 'class-validator'
import { Type } from 'class-transformer'
import { Gender } from './authDtos.ts'
import { Types } from 'mongoose'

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

  @IsOptional()
  @IsString({ each: true })
  favourites?: string[]
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @Length(2, 50)
  userName?: string

  @IsOptional()
  @IsEmail()
  email?: string

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1000000000)
  @Max(9999999999)
  phone?: number

  @IsOptional()
  @IsString()
  place?: string

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender

  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string

  @IsOptional()
  @IsString({ each: true })
  favourites?: string[] | Types.ObjectId[];
}
