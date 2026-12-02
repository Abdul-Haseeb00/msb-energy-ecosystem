import { useState, useRef } from "react"
import Swal from "sweetalert2"

const ContactForm = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	})

	const formRef = useRef(null)

	const handleChange = (e) => {
		const { name, value } = e.target
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}))
	}

	const handleSubmit = async (e) => {
		e.preventDefault()

		const formElement = formRef.current
		const formDataObj = new FormData(formElement)
		formDataObj.append("access_key", "34ab48aa-2d80-479c-9b98-6fbfb586e645")

		const object = Object.fromEntries(formDataObj)
		const json = JSON.stringify(object)

		try {
			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: json,
			}).then((res) => res.json())

			if (res.success) {
				Swal.fire({
					title: "Success!",
					text: "Thank you for your message. Our customer relation officer will contact you within 24 hours.",
					icon: "success",
					confirmButtonColor: "#1e3a8a",
				})
				setFormData({ name: "", email: "", message: "" })
				formRef.current.reset()
			} else {
				throw new Error("Form submission failed")
			}
		} catch (error) {
			Swal.fire({
				icon: "error",
				title: "Oops...",
				text: "Something went wrong! Please try again later.",
				confirmButtonColor: "#1e3a8a",
			})
		}
	}

	const inputClasses =
		"w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white text-gray-800"
	const labelClasses = "block text-sm font-semibold text-gray-700 mb-2 ml-1"

	return (
		<div className="w-full">
			<form onSubmit={handleSubmit} ref={formRef} className="space-y-6">
				{/* Name Input */}
				<div>
					<label htmlFor="name" className={labelClasses}>
						Full Name
					</label>
					<input
						type="text"
						id="name"
						name="name"
						placeholder="John Doe"
						value={formData.name}
						onChange={handleChange}
						className={inputClasses}
						required
					/>
				</div>

				{/* Email Input */}
				<div>
					<label htmlFor="email" className={labelClasses}>
						Email Address
					</label>
					<input
						type="email"
						id="email"
						name="email"
						placeholder="john@example.com"
						value={formData.email}
						onChange={handleChange}
						className={inputClasses}
						required
					/>
				</div>

				{/* Message Input */}
				<div>
					<label htmlFor="message" className={labelClasses}>
						Your Message
					</label>
					<textarea
						id="message"
						name="message"
						rows="5"
						placeholder="How can we help you?"
						value={formData.message}
						onChange={handleChange}
						className={`${inputClasses} resize-none`}
						required
					/>
				</div>

				{/* Submit Button */}
				<button
					type="submit"
					className="w-full py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
				>
					<span>Send Message</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						className="h-5 w-5 group-hover:translate-x-1 transition-transform"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M14 5l7 7m0 0l-7 7m7-7H3"
						/>
					</svg>
				</button>
			</form>
		</div>
	)
}

export default ContactForm
