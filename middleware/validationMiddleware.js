import { body, validationResult } from "express-validator";
import { BadRequestError } from "../error/customErrors.js";

const sections = {
  vehicleData: ["activity", "type", "fuel", "unit", "distance"],
  energyData: ["activity", "unit", "amount"],
};

// This middleware uses validationResult() from express-validator 
// to handle request validation errors before proceeding.
//
// express-validator (n.d.) express-validator – Server-side validation middleware.
// Available at: https://www.npmjs.com/package/express-validator
// (Accessed: 1 March 2026).

const withValidationErrors = (validateValues) => {
  return [
    validateValues,
    (req, res, next) => {
      console.log("Incoming data:", req.body);
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);
        throw new BadRequestError(errorMessages);
      }
      next();
    },
  ];
};

 export const validateRegisterInput = withValidationErrors([
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 5 })
    .withMessage("Password must be at least 5 characters long"),
]);

export const validateLoginInput = withValidationErrors([
  body("userId")
    .notEmpty()
    .withMessage("UserId is required")
    .isUUID()
    .withMessage("Invalid user id format"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 5 })
    .withMessage("Password must be at least 5 characters long"),
]);