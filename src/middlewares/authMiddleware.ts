import { type Request, type Response, type NextFunction } from 'express'
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { ERROR_MESSAGES } from '../constants/messages.ts'
const JWT_SECRET = process.env.JWT_KEY
if (!JWT_SECRET) {
  throw new Error(ERROR_MESSAGES.JWT_UNDEFINED)
}

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; email: string }
    }
  }
}

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: ERROR_MESSAGES.NOT_LOGGED_IN })
  }

  const token  = authHeader.split(' ')[1] || "";

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload
    req.user = { id: decoded.id as string, email: decoded.email as string }
    next()
  } catch (err) {
    return res.status(401).json({ message: ERROR_MESSAGES.SESSION_INVALID })
  }
}
