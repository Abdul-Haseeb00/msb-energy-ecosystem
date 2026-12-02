import { verifyToken } from "../Helper/jwtConfig.js"
import User from "../models/User.js"
export const isAuthenticated = async (req, res, next) => {
	try {
		// ✅ Read correct cookie
		const token = req.cookies.accessToken

		console.log(token)
		if (!token) {
			return res
				.status(401)
				.json({ message: "Access denied. Please login first." })
		}

		let decoded
		try {
			decoded = verifyToken(token)
		} catch (err) {
			return res
				.status(401)
				.json({ message: "Session expired. Please login again." })
		}

		const user = await User.findById(decoded._id).select("-password")

		if (!user) {
			return res.status(401).json({ message: "User no longer exists." })
		}

		if (!user.isActive) {
			return res.status(403).json({ message: "Your account is deactivated." })
		}

		req.user = user
		next()
	} catch (error) {
		console.error("Protect middleware error:", error)
		return res.status(500).json({ message: "Server error." })
	}
}