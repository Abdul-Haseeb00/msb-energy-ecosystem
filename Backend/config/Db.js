import mongoose from "mongoose"

const connectDB = async (URL) => {
	try {
		await mongoose.connect(URL)
		console.log("Database connected successfully")
	} catch (error) {
		console.error("Database connection failed:", error.message)
		process.exit(1) // Stop server if DB fails
	}
}

export default connectDB
