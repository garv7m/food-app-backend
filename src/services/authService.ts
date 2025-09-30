import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import { RegisterDto, LoginDto } from '../dtos/authDtos.ts'
import { findByEmail, createUser } from '../repositories/userRepository.ts'
import ApiError from '../utils/apiError.ts'
import { ERROR_MESSAGES } from '../constants/messages.ts'
import { type UserBody } from '../models/userModel.ts'
import { ENV } from '../config/index.ts'

export const register = async (dto: RegisterDto): Promise<{ user: Omit<UserBody, 'password'>; token: string }> => {
  const existingUser = await findByEmail(dto.email)
  if (existingUser) {
    throw ApiError.conflict(ERROR_MESSAGES.EXISTING_EMAIL)
  }

  const hashedPassword = await bcrypt.hash(dto.password, 10)

  const userData: Partial<UserBody> = {
    userName: dto.userName,
    email: dto.email,
    phone: dto.phone,
    place: dto.place,
    gender: dto.gender,
    password: hashedPassword,
    favourites: dto.favourites
      ? dto.favourites.map((id) => new mongoose.Types.ObjectId(id))
      : []
  }

  const user = await createUser(userData)
  const token = jwt.sign({ id: user.id, email: user.email }, ENV.JWT_KEY, {
    expiresIn: ENV.EXPIRY_TIME,
  })
  const { password, ...safeUser } = user.toObject();
  return { user: safeUser, token }
}

export const login = async (
  dto: LoginDto
): Promise<{ user: Omit<UserBody, 'password'>; token: string }> => {
  const user = await findByEmail(dto.email)
  if (!user) {
    throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_DETAILS)
  }

  const isPasswordValid = await bcrypt.compare(dto.password, user.password)
  if (!isPasswordValid) {
    throw ApiError.unauthorized(ERROR_MESSAGES.INVALID_DETAILS)
  }

  const token = jwt.sign({ id: user.id, email: user.email }, ENV.JWT_KEY, {
    expiresIn: ENV.EXPIRY_TIME
  })
  const { password, ...safeUser } = user.toObject();
  return { user: safeUser, token };
}
