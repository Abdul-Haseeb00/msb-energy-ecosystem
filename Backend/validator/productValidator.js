import { body } from "express-validator"

export const productValidationRules = [
	body("name")
		.notEmpty()
		.withMessage("Product name is required")
		.isString()
		.withMessage("Product name must be a string"),

	body("category")
		.notEmpty()
		.withMessage("Category is required")
		.isIn(["Domestic", "Commercial", "Industrial"])
		.withMessage("Category must be Domestic, Commercial, or Industrial"),

	body("capacityKg")
		.notEmpty()
		.withMessage("Capacity is required")
		.isNumeric()
		.withMessage("Capacity must be a number"),

	body("cylinderPrice")
		.notEmpty()
		.withMessage("Cylinder price is required")
		.isFloat({ min: 0 })
		.withMessage("Cylinder price must be a positive number"),

	body("refillPrice")
		.optional()
		.isFloat({ min: 0 })
		.withMessage("Refill price must be a positive number"),

	body("exchangePrice")
		.optional()
		.isFloat({ min: 0 })
		.withMessage("Exchange price must be a positive number"),

	body("sku")
		.notEmpty()
		.withMessage("SKU is required")
		.isString()
		.withMessage("SKU must be a string"),

	body("stockFull")
		.optional()
		.isInt({ min: 0 })
		.withMessage("Stock full must be a non-negative integer"),

	body("stockEmpty")
		.optional()
		.isInt({ min: 0 })
		.withMessage("Stock empty must be a non-negative integer"),

	body("images")
		.optional()
		.isArray()
		.withMessage("Images must be an array of URLs"),
]

export const updateProductValidationRules = [
	body("cylinderPrice")
		.optional()
		.isFloat({ min: 0 })
		.withMessage("Cylinder price must be a positive number"),

	body("refillPrice")
		.optional()
		.isFloat({ min: 0 })
		.withMessage("Refill price must be a positive number"),

	body("exchangePrice")
		.optional()
		.isFloat({ min: 0 })
		.withMessage("Exchange price must be a positive number"),

	body("stockFull")
		.optional()
		.isInt({ min: 0 })
		.withMessage("Stock full must be a non-negative integer"),

	body("stockEmpty")
		.optional()
		.isInt({ min: 0 })
		.withMessage("Stock empty must be a non-negative integer"),

	body("status")
		.optional()
		.isIn(["Available", "Out of Stock", "Discontinued"])
		.withMessage("Status must be Available, Out of Stock, or Discontinued"),

	body("isActive")
		.optional()
		.isBoolean()
		.withMessage("isActive must be true or false"),

	body("description")
		.optional()
		.isString()
		.withMessage("Description must be a string"),
]
