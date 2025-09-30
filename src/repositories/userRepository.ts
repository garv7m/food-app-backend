import mongoose from 'mongoose'
import User, { type UserBody } from '../models/userModel.ts'
import ApiError from '../utils/apiError.ts'
import { ERROR_MESSAGES } from '../constants/messages.ts'

export const findByEmail = async (email: string): Promise<UserBody | null> => {
  try {
    return await User.findOne({ email })
  } catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const findById = async (id: string): Promise<UserBody | null> => {
  try {
    return await User.findById(id).select('-password')
  } catch (error) {
    console.error(error)
    throw ApiError.notFound('User')
  }
}

export const createUser = async (
  userData: Partial<UserBody>
): Promise<UserBody> => {
  try {
    const user = new User(userData)
    return await user.save()
  } catch (error: any) {
    if (error.code === 11000) {
      if (error.keyPattern?.email) {
        throw ApiError.conflict(ERROR_MESSAGES.EXISTING_EMAIL)
      } else if (error.keyPattern?.phone) {
        throw ApiError.conflict(ERROR_MESSAGES.EXISTING_PHONE)
      }
    }
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const updateUser = async (
  id: string,
  updateData: Partial<UserBody>
): Promise<UserBody | null> => {
  try {
    return await User.findByIdAndUpdate(id, updateData, { new: true })
  } catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const deleteUser = async (id: string): Promise<boolean> => {
  try {
    const result = await User.findByIdAndDelete(id)
    return !!result
  } catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const getAllUsers = async (): Promise<UserBody[]> => {
  try {
    return await User.find().select('-password').populate('favourites', 'name')
  } catch (error : any) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const getUserFavourites = async (
  userId: string
): Promise<UserBody | null> => {
  try {
    return await User.findById(userId)
    .select('favourites')
    .populate(
      'favourites',
      'name description image'
    )
  } catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

export const toggleFavourite = async (
  userId: string,
  recipeId: string
): Promise<UserBody | null> => {
  try{
  const recipeObjectId = new mongoose.Types.ObjectId(recipeId)
  
  const user = await User.findById(userId)
  if (!user) throw ApiError.notFound('User')
  
  const isFavourited = user.favourites.some(favourite => favourite.equals(recipeObjectId))

  const updateOperation = isFavourited 
    ? { $pull: { favourites: recipeObjectId } }
    : { $addToSet: { favourites: recipeObjectId } }
  
  return await User.findByIdAndUpdate(userId, updateOperation, { new: true })
    .populate('favourites', 'name')
}
catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}

