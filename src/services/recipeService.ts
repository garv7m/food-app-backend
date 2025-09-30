import * as recipeRepository from '../repositories/recipeRepository.ts'
import { type RecipeBody } from '../models/recipeModel.ts'

export const getAllRecipes = async (): Promise<RecipeBody[]> => {
  const recipes = await recipeRepository.getAllRecipes()
  return recipes
}
