import { ZodError } from "zod";

export function notFoundHandler(req, res) {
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

  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Request validation failed.",
        details: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  // Duplicate key (slug) — set by Mongo or by Project post-save hook
  if (error?.code === 11000 || error?.code === "DUPLICATE_SLUG") {
    return res.status(409).json({
      success: false,
      error: {
        code: "DUPLICATE_RESOURCE",
        message: "A project with that slug already exists.",
      },
    });
  }

  // Support BOTH status (Express convention) and statusCode (our httpError helper)
  const explicitStatus =
    Number.isInteger(error?.statusCode) ? error.statusCode :
    Number.isInteger(error?.status) ? error.status : null;

  const status = explicitStatus ?? 500;
  const code = status >= 500 ? "INTERNAL_SERVER_ERROR" : (error.code ?? "REQUEST_ERROR");

  if (status >= 500) {
    console.error(error);
  }

  const body = {
    success: false,
    error: {
      code,
      message: status >= 500 ? "An unexpected error occurred." : error.message,
    },
  };

  // Surface validation issues when controller passes them through
  if (Array.isArray(error?.issues) && error.issues.length) {
    body.error.details = error.issues;
  }

  return res.status(status).json(body);
}