import { type Request, type Response, type NextFunction } from 'express'
import * as userService from '../services/userService.ts'
import ApiError from '../utils/apiError.ts'
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants/messages.ts'

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await userService.listUsers()
    res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_RETRIEVED,
      data: users
    })
  } catch (error) {
    next(error)
  }
}


export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await userService.createNewUser(req.body)
    res.status(201).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_CREATED,
      data: user
    })
  } catch (error) {
    next(error)
  }
}

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    if (!id) {
    return ApiError.missing(ERROR_MESSAGES.MISSING_ID)
}
    const updatedUser = await userService.updateExistingUser(id, req.body)
    res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_UPDATED,
      data: updatedUser
    })
  } catch (error) {
    next(error)
  }
}

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    if (!id) {
    return ApiError.missing(ERROR_MESSAGES.MISSING_ID)
    }
    const deleted = await userService.deleteExistingUser(id)
    res.status(200).json({
      success: true,
      message: deleted ? SUCCESS_MESSAGES.USER_DELETED : ERROR_MESSAGES.USER_NOT_FOUND
    })
  } catch (error) {
    next(error)
  }
}

export const getUserFavourites = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    if (!id) {
    return ApiError.missing(ERROR_MESSAGES.MISSING_ID)
    }
    const user = await userService.getUserFavourites(id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: ERROR_MESSAGES.USER_NOT_FOUND
      })
    }
    res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGES.FAVOURITES_RETRIEVED,
      data: user.favourites
    })
  } catch (error) {
    next(error)
  }
}

export const toggleFavourite = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id: userId, recipeId } = req.params
    if (!userId || !recipeId  ) {
    return ApiError.missing(ERROR_MESSAGES.MISSING_ID)
}
    const user = await userService.toggleFavourite(userId, recipeId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: ERROR_MESSAGES.USER_NOT_FOUND
      })
    }
    res.status(200).json({
      success: true,
      data: user.favourites
    })
  } catch (error) {
    next(error)
  }
}

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    if (!id) {
    return ApiError.missing(ERROR_MESSAGES.MISSING_ID)
}
    const user = await userService.getUserById(id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: ERROR_MESSAGES.USER_NOT_FOUND
      })
    }
    res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_RETRIEVED,
      data: user
    })
  } catch (error) {
    next(error)
  }
}
