import { validationResult } from "express-validator"

const validate = (req, res, next) => {
	const error = validationResult(req)

	if (!error.isEmpty()) {
		return res.status(400).json({
			success: false,
			error: error.array().map((err) => err.msg),
		})
	}
	next()
}
export default validate
