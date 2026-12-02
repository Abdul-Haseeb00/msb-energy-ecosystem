import bcrypt from "bcrypt"

export const hashedPassword = async (password) => {
	const saltRounds = 12

	try {
		const hashedpassword = await bcrypt.hash(password, saltRounds)
		return hashedPassword
	} catch (error) {
		console.log(error)
	}
}

export const comparePassword = async (password, hashedpassword) => {
	try {
		return await bcrypt.compare(password, hashPassword)
	} catch (error) {
		console.log(error)
	}
}
