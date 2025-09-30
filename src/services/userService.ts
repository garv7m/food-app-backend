import * as userRepository from '../repositories/userRepository.ts'
import { type UserBody } from '../models/userModel.ts'
import { UpdateUserDto } from '../dtos/userDtos.ts'

export const listUsers = async (): Promise<UserBody[]> => {
  return await userRepository.getAllUsers()
}

export const createNewUser = async (userData: Partial<UserBody>): Promise<UserBody> => {
  return await userRepository.createUser(userData)
}

export const updateExistingUser = async (
  id: string,
  updateData: UpdateUserDto
): Promise<UserBody | null> => {
  if (updateData.password) {
    delete updateData.password;
  }
  return await userRepository.updateUser(id, updateData);
}

export const deleteExistingUser = async (id: string): Promise<boolean> => {
  return await userRepository.deleteUser(id)
}

export const getUserFavourites = async (userId: string): Promise<UserBody | null> => {
  return await userRepository.getUserFavourites(userId)
}

export const toggleFavourite = async (userId: string, recipeId: string): Promise<UserBody | null> => {
  return await userRepository.toggleFavourite(userId, recipeId)
}

export const getUserById = async (id: string): Promise<UserBody | null> => {
  return await userRepository.findById(id)
}
