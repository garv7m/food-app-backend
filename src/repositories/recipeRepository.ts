import Recipe, { type RecipeBody } from '../models/recipeModel.ts'
import ApiError from '../utils/apiError.ts'
import { ERROR_MESSAGES } from '../constants/messages.ts'

export const getAllRecipes = async (): Promise<RecipeBody[]> => {
  try {
    return await Recipe.find()
  } catch (error) {
    console.error(error)
    throw new ApiError(ERROR_MESSAGES.UNEXPECTED_ERROR)
  }
}
