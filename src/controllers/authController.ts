import { type Request, type Response, type NextFunction } from 'express'
import * as authService from '../services/authService.ts'
import { RegisterDto, LoginDto } from '../dtos/authDtos.ts'
import { SUCCESS_MESSAGES } from '../constants/messages.ts'

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const dto : RegisterDto = req.body
    const { user, token } = await authService.register(dto)
    res.status(201).json({
      success: true,
      message: SUCCESS_MESSAGES.REGISTRATION_SUCCESS,
      user: {
        userId: user._id,
        userName: user.userName,
        email: user.email,
        phone: user.phone,
        place: user.place,
        gender: user.gender,
        favourites: user.favourites
      },
      token
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const dto : LoginDto = req.body
    const { user, token } = await authService.login(dto)
    res.status(200).json({
      success: true,
      message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
      user: {
        userId: user._id,
        userName: user.userName,
        email: user.email,
        phone: user.phone,
        place: user.place,
        gender: user.gender,
        favourites: user.favourites
      },
      token
    })
  } catch (error) {
    next(error)
  }
}
