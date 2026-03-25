import { ZodError, ZodSchema } from "zod";

export interface ApiError {
  message: string;
  status: number;
  details?: any;
}

export class ApiResponseError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = "ApiResponseError";
  }
}

export const formatApiError = (error: unknown) => {
  if (error instanceof ApiResponseError) {
    return {
      error: error.message,
      status: error.status,
      ...(error.details && { details: error.details }),
    };
  }

  if (error instanceof ZodError) {
    return {
      error: "Invalid request parameters",
      status: 400,
      details: error.errors,
    };
  }

  if (error instanceof Error) {
    return {
      error: error.message,
      status: 500,
    };
  }

  return {
    error: "An unexpected error occurred",
    status: 500,
  };
};

export const validateQuery = <T>(schema: ZodSchema<T>, params: URLSearchParams): T => {
  const queryObject = Object.fromEntries(params.entries());
  return schema.parse(queryObject);
};
