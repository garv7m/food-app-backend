import { ERROR_MESSAGES } from "../constants/messages";
export default class ApiError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;

    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message: string): ApiError {
    return new ApiError(message, 400);
  }

  static unauthorized(message: string): ApiError {
    return new ApiError(message, 401);
  }

  static forbidden(message: string): ApiError {
    return new ApiError(message, 403);
  }

  static notFound(resource: string): ApiError {
    return new ApiError(`${resource} not found`, 404);
  }

  static conflict(message: string): ApiError {
    return new ApiError(message, 409);
  }

  static missing(message: string): ApiError {
    return new ApiError(message, 400);
  }

}
