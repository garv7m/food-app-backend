import { type Request, type Response, type NextFunction } from 'express'
import * as recipeService from '../services/recipeService.ts'

export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const recipes = await recipeService.getAllRecipes()
    res.status(200).json({
      success: true,
      data: recipes
    })
  } catch (error) {
    next(error)
  }
}
