import { type Request,type Response,type NextFunction } from "express";
import ApiError from "../utils/apiError.ts";
import { ERROR_MESSAGES } from "../constants/messages.ts";

export const errorMiddleware = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = err instanceof ApiError ? err.statusCode : 500;
  const errorMessage = err instanceof ApiError ? err.message : ERROR_MESSAGES.UNEXPECTED_ERROR;

  res.status(status).json({ success: false, message: errorMessage });
};
