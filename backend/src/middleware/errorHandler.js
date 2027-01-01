import { env } from '../config/env.js';

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  const message = statusCode >= 500 && env.nodeEnv === 'production'
    ? 'An unexpected server error occurred.'
    : error.message || 'An unexpected server error occurred.';

  if (env.nodeEnv !== 'test') {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(error.details ? { details: error.details } : {}),
  });
}
