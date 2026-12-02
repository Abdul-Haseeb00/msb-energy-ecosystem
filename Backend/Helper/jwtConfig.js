import jwt from "jsonwebtoken"

export const generateTokens = async (user) => {
	const accessToken = jwt.sign(
		{
			_id: user._id,
			name: user.name,
			email: user.email,
			role: user.role,
		},
		process.env.JWT_SECRET,
		{ expiresIn: "15m" },
	)

	const refreshToken = jwt.sign(
		{
			_id: user._id,
		},
		process.env.JWT_REFRESH_SECRET,
		{ expiresIn: "7d" },
	)

	return { accessToken, refreshToken }
}

export const verifyToken = (token) => {
	return jwt.verify(token, process.env.JWT_SECRET)
}
