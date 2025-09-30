import { type Request, type Response, type NextFunction } from 'express'
import { validate } from 'class-validator'
import { plainToInstance } from 'class-transformer'
import { ERROR_MESSAGES } from '../constants/messages'

export const validateDto = (dtoClass: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = plainToInstance(dtoClass, req.body)
      const errors = await validate(dto, { whitelist: true, forbidNonWhitelisted: true })

      if (errors.length > 0) {
        const errorMessages = errors.map((error) => {
          return {
            property: error.property,
            constraints: error.constraints
          }
        })

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errorMessages
        })
      }

      req.body = dto
      next()
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: ERROR_MESSAGES.BAD_REQUEST,
        error: error instanceof Error ? error.message : ERROR_MESSAGES.UNEXPECTED_ERROR
      })
    }
  }
}
