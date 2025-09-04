import Joi from "joi";
import customError from "../utils/customError.js";

const userValidationSchema = Joi.object({
  username: Joi.string().required()
    .pattern(/^[a-zA-Z][a-zA-Z0-9_]{2,29}$/).messages({
      "string.pattern.base":
        "Username must be 3-30 characters long, start with a letter, and contain only alphanumeric characters and underscores.",
    }),
  firstName: Joi.string()
    .max(50)
    .required()
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.pattern.base":
        "First name must contain only alphabetic characters.",
    }),
  lastName: Joi.string()
    .max(50)
    .required()
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.pattern.base":
        "Last name must contain only alphabetic characters.",
    }),
  email: Joi.string().required()
    .pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    .messages({
      "string.pattern.base":
        "Email must be a valid email address.",
    }),
  phoneNumber: Joi.string().required()
    .pattern(/^\+?[0-9]\d{9,15}$/)
    .messages({
      "string.pattern.base":
        "Phone number is not valid!",
    }),
  password: Joi.string()
    .min(8)
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/)
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number.",
    }),
  // role: Joi.string().valid("user", "admin").required(),
  // permissions: Joi.array().items(Joi.string()).optional(),
});

export default async (req) => {
  const userData = req.body;
  try {
    const validations = await userValidationSchema.validateAsync(userData, {
      abortEarly: false,
      allowUnknown: true,
    });
    return validations;
  } catch (error) {
    console.error("Validation error:", error);
    throw new customError(
      400,
      error.details
    )
  }
}


// {"success":false,"statusCode":400,"status":"Client Error","message":{"_original":{"username":"Sabbir215","firstName":"Ibrahim","lastName":"Sabbir","email":"lol@gmail.com","password":"Lol"},"details":[{"message":"\"password\" length must be at least 8 characters long","path":["password"],"type":"string.min","context":{"limit":8,"value":"Lol","label":"password","key":"password"}},{"message":"Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number.","path":["password"],"type":"string.pattern.base","context":{"regex":{},"value":"Lol","label":"password","key":"password"}}]},"isOperational":false,"stack":"Error: ValidationError: \"password\" length must be at least 8 characters long. Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number.\n    at default (file:///Users/sabbir/Desktop/NodeBackend/src/validations/user.validation.js:47:11)\n    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)\n    at async file:///Users/sabbir/Desktop/NodeBackend/src/controllers/user.controller.js:7:5\n    at async file:///Users/sabbir/Desktop/NodeBackend/src/utils/asyncHandler.js:4:13","data":null}