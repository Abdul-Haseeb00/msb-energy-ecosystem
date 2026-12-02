import { body } from "express-validator"

export const signupValidator = [
	body("fullName")
		.trim()
		.notEmpty()
		.withMessage("Full name is required")
		.isLength({ min: 2, max: 50 })
		.withMessage("Full name must be between 2 and 50 characters"),

	body("email")
		.trim()
		.notEmpty()
		.withMessage("Email is required")
		.isEmail()
		.withMessage("Please provide a valid email")
		.normalizeEmail(),

	body("password")
		.notEmpty()
		.withMessage("Password is required")
		.isLength({ min: 8 })
		.withMessage("Password must be at least 8 characters")
		.matches(/[A-Z]/)
		.withMessage("Password must contain at least one uppercase letter")
		.matches(/[a-z]/)
		.withMessage("Password must contain at least one lowercase letter")
		.matches(/[0-9]/)
		.withMessage("Password must contain at least one number")
		.matches(/[@$!%*?&]/)
		.withMessage(
			"Password must contain at least one special character (@$!%*?&)",
		),
]

export const verifyOtpValidator = [
	body("email")
		.trim()
		.notEmpty()
		.withMessage("Email is required")
		.isEmail()
		.withMessage("Please provide a valid email")
		.normalizeEmail(),

	body("otp")
		.trim()
		.notEmpty()
		.withMessage("OTP is required")
		.isLength({ min: 6, max: 6 })
		.withMessage("OTP must be exactly 6 digits")
		.isNumeric()
		.withMessage("OTP must contain only numbers"),
]

export const loginValidator = [
	body("email")
		.trim()
		.notEmpty()
		.withMessage("Email is required")
		.isEmail()
		.withMessage("Please provide a valid email")
		.normalizeEmail(),

	body("password").notEmpty().withMessage("Password is required"),
]

export const forgotPasswordValidator = [
	body("email")
		.trim()
		.notEmpty()
		.withMessage("Email is required")
		.isEmail()
		.withMessage("Please provide a valid email")
		.normalizeEmail(),
]

export const resetPasswordValidator = [
	body("token").trim().notEmpty().withMessage("Reset token is required"),

	body("newPassword")
		.notEmpty()
		.withMessage("New password is required")
		.isLength({ min: 8 })
		.withMessage("Password must be at least 8 characters")
		.matches(/[A-Z]/)
		.withMessage("Password must contain at least one uppercase letter")
		.matches(/[a-z]/)
		.withMessage("Password must contain at least one lowercase letter")
		.matches(/[0-9]/)
		.withMessage("Password must contain at least one number")
		.matches(/[@$!%*?&]/)
		.withMessage(
			"Password must contain at least one special character (@$!%*?&)",
		),

	// body("confirmPassword")
	// 	.notEmpty()
	// 	.withMessage("Please confirm your password")
	// 	.custom((value, { req }) => {
	// 		if (value !== req.body.newPassword)
	// 			throw new Error("Passwords do not match")
	// 		return true
	// 	}),
]

export const updateProfileValidator = [
  body('fullName')
    .optional()
    .trim()
    .notEmpty().withMessage('Full name cannot be empty if provided')
    .isLength({ min: 2 }).withMessage('Full name must be at least 2 characters'),

  body('phone')
    .optional()
    .trim()
    .isMobilePhone().withMessage('Invalid phone number format'), // adjust locale if needed

  body('profilePhoto')
    .optional()
    .isURL().withMessage('Profile photo must be a valid URL'),

  body('address.street')
    .optional()
    .trim()
    .notEmpty().withMessage('Street cannot be empty if provided'),

  body('address.city')
    .optional()
    .trim()
    .notEmpty().withMessage('City cannot be empty if provided'),

  body('address.country')
    .optional()
    .trim()
    .notEmpty().withMessage('Country cannot be empty if provided'),
];
