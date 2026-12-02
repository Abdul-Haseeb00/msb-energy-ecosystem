import React, { useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { resetPassword } from "../API/authApi.js" // Ensure this path is correct
import { Helmet } from "react-helmet-async";

const ResetPassword = () => {
	const [searchParams] = useSearchParams()
	const navigate = useNavigate()
	const token = searchParams.get("token")

	const [formData, setFormData] = useState({ password: "", confirm: "" })
	const [status, setStatus] = useState({
		loading: false,
		error: "",
		success: false,
	})

	const handleSubmit = async (e) => {
		e.preventDefault()
		console.log("Button clicked!")
		if (formData.password !== formData.confirm) {
			return setStatus({ ...status, error: "Passwords do not match" })
		}

		setStatus({ ...status, loading: true, error: "" })
		try {
			// Calls your axiosInstance logic
			await resetPassword(token, formData.password)
			setStatus({ loading: false, error: "", success: true })

			// Redirect to login after 3 seconds
			setTimeout(() => navigate("/login"), 3000)
		} catch (err) {
			setStatus({ loading: false, error: err, success: false })
		}
	}

	return (
		<>
		<Helmet>
			<title>MSB Energy - Reset Password</title>
			<meta name="description" content="Reset your password securely with MSB Energy. Enter your new password and confirm it to regain access to your account." />
		</Helmet>


		/* CONTAINER: Full screen white on mobile | Dimmed background on Desktop */
		<div className="min-h-screen flex items-center justify-center bg-white md:bg-slate-900/40 md:backdrop-blur-sm transition-all">
			{/* THE FORM CARD: Full page on mobile | Rounded popup on Desktop */}
			<div className="w-full h-screen md:h-auto md:max-w-md bg-white p-10 md:rounded-3xl md:shadow-2xl flex flex-col justify-center animate-in fade-in zoom-in duration-300">
				<div className="text-center mb-10">
					<h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
						New Password
					</h2>
					<p className="text-gray-500 mt-2">
						Please enter your new credentials below.
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-6">
					<div className="space-y-1">
						<label className="text-sm font-semibold text-gray-700 ml-1">
							New Password
						</label>
						<input
							type="password"
							placeholder="••••••••"
							className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
							onChange={(e) =>
								setFormData({ ...formData, password: e.target.value })
							}
							required
						/>
					</div>

					<div className="space-y-1">
						<label className="text-sm font-semibold text-gray-700 ml-1">
							Confirm Password
						</label>
						<input
							type="password"
							placeholder="••••••••"
							className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
							onChange={(e) =>
								setFormData({ ...formData, confirm: e.target.value })
							}
							required
						/>
					</div>

					{status.error && (
						<div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center font-medium border border-red-100">
							{status.error}
						</div>
					)}

					<button
						disabled={status.loading}
						className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50"
					>
						{status.loading ? "Updating..." : "Update Password"}
					</button>
				</form>
			</div>

			{/* SUCCESS POPUP (Always a centered overlay) */}
			{status.success && (
				<div className="fixed inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-md z-50 p-6">
					<div className="bg-white p-10 rounded-[2rem] text-center shadow-2xl max-w-sm w-full transform transition-all animate-bounce-in">
						<div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
							✓
						</div>
						<h3 className="text-2xl font-bold text-gray-900">Success!</h3>
						<p className="text-gray-600 mt-3 leading-relaxed">
							Your password has been updated. You'll be redirected to login
							shortly.
						</p>
						<button
							onClick={() => navigate("/login")}
							className="mt-8 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold uppercase tracking-wider text-sm"
						>
							Go to Login Now
						</button>
					</div>
				</div>
			)}
		</div>
		</>
	)
}

export default ResetPassword
