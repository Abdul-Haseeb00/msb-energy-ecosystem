const errorHandler = (error, req, res, next) => {
	const code = error.status || 500

	res.status(code).json({
		code,
		success: false,
		message: error.message,
		stack: error.stack,
	})
}

export default errorHandler
