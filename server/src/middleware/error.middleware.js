export function notFound(req, res) {
  return res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "The requested resource was not found.",
    },
  });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  // 1. Project API validation errors
  if (error?.issues && Array.isArray(error.issues)) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Request validation failed.",
        details: error.issues,
      },
    });
  }

  // 2. Duplicate Key (Slug)
  if (error?.code === 11000 || error?.code === "DUPLICATE_SLUG") {
    return res.status(409).json({
      success: false,
      error: {
        code: "DUPLICATE_RESOURCE",
        message: "A project with that slug already exists.",
      },
    });
  }

  // 3. Support both error.statusCode (our API) and error.status (Express/Auth)
  const explicitStatus = 
    Number.isInteger(error?.statusCode) ? error.statusCode : 
    Number.isInteger(error?.status) ? error.status : null;

  const status = explicitStatus ?? 500;

  if (status >= 500) {
    console.error(error);
  }

  return res.status(status).json({
    success: false,
    error: {
      code: status >= 500 ? "INTERNAL_SERVER_ERROR" : (error.code ?? "REQUEST_ERROR"),
      message: status >= 500 ? "An unexpected error occurred." : error.message,
    },
  });
}