// src/components/Modals/VerifyEmailModal.jsx
import React, { useState, useEffect, useRef } from "react"
import { useLocation } from "react-router-dom" // Added for mobile state handling
import ModalCard from "../Modals/AuthModalCard"
import { verifyOtp, resendOtp } from "../../API/authApi.js"
import VerificationSuccessModal from "../Modals/successModal.jsx"
import { useIsMobile } from "../../hooks/useIsMobile" // Assuming you have this hook

export default function VerifyEmailModal({
	onClose,
	isPage: propIsPage = false,
	email: propEmail,
	onVerified,
}) {
	const isMobile = useIsMobile()
	const location = useLocation()

	// Determine if we should render as a full page (Mobile or explicit prop)
	const isPage = propIsPage || isMobile

	// Get email from props or from navigation state (passed via navigate('/verify-email', {state: {email}}))
	const email = propEmail || location.state?.email

	const [isSuccess, setIsSuccess] = useState(false)
	const [otp, setOtp] = useState(["", "", "", "", "", ""])
	const [error, setError] = useState("")
	const [loading, setLoading] = useState(false)

	// Resend States
	const [resendLoading, setResendLoading] = useState(false)
	const [resendTimer, setResendTimer] = useState(0)

	const inputs = useRef([])

	// Resend Timer Logic
	useEffect(() => {
		let interval
		if (resendTimer > 0) {
			interval = setInterval(() => {
				setResendTimer((prev) => prev - 1)
			}, 1000)
		}
		return () => clearInterval(interval)
	}, [resendTimer])

	// Close on Escape
	useEffect(() => {
		if (isPage) return
		const handler = (e) => {
			if (e.key === "Escape") onClose()
		}
		window.addEventListener("keydown", handler)
		return () => window.removeEventListener("keydown", handler)
	}, [onClose, isPage])

	// Body scroll lock
	useEffect(() => {
		if (isPage) return
		document.body.style.overflow = "hidden"
		return () => {
			document.body.style.overflow = ""
		}
	}, [isPage])

	// Focus first input
	useEffect(() => {
		inputs.current[0]?.focus()
	}, [])

	const handleChange = (val, i) => {
		if (!/^\d*$/.test(val)) return
		const next = [...otp]
		next[i] = val.slice(-1)
		setOtp(next)
		setError("")
		if (val && i < 5) inputs.current[i + 1]?.focus()
	}

	const handleKeyDown = (e, i) => {
		if (e.key === "Backspace" && !otp[i] && i > 0) {
			inputs.current[i - 1]?.focus()
		}
	}

	const handlePaste = (e) => {
		const pasted = e.clipboardData
			.getData("text")
			.replace(/\D/g, "")
			.slice(0, 6)
		if (pasted.length === 6) {
			setOtp(pasted.split(""))
			inputs.current[5]?.focus()
		}
	}

	const handleResendAction = async () => {
		if (resendTimer > 0 || resendLoading) return
		if (!email) {
			setError("Email address missing.")
			return
		}

		setResendLoading(true)
		setError("")
		try {
			await resendOtp(email)
			setResendTimer(30)
		} catch (err) {
			setError(typeof err === "string" ? err : "Failed to resend code.")
		} finally {
			setResendLoading(false)
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		const code = otp.join("")
		if (code.length < 6) {
			setError("Please enter all 6 digits.")
			return
		}
		setLoading(true)
		setError("")
		try {
			await verifyOtp({ email, otp: code })
			setIsSuccess(true)
		} catch (err) {
			setError(err?.response?.data?.message || "Invalid OTP.")
		} finally {
			setLoading(false)
		}
	}

	// ✅ Render Success Screen
	if (isSuccess) {
		return (
			<VerificationSuccessModal
				isPage={isPage}
				onClose={onClose}
				onVerified={onVerified}
			/>
		)
	}

	return (
		<ModalCard isPage={isPage}>
			{/* Show close button only if NOT on mobile/standalone page */}
			{!isPage && (
				<button
					onClick={onClose}
					className="absolute top-0 right-0 text-gray-400 hover:text-gray-800 text-lg p-4 transition-colors z-10"
				>
					✕
				</button>
			)}

			<div className={`flex justify-center mb-4 ${isPage ? "mt-10" : ""}`}>
				<div className="w-16 h-16 rounded-full bg-orange-50 border-2 border-orange-200 flex items-center justify-center">
					<svg
						width="28"
						height="28"
						fill="none"
						stroke="#f97316"
						strokeWidth="2"
						viewBox="0 0 24 24"
					>
						<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
						<polyline points="22,6 12,13 2,6" />
					</svg>
				</div>
			</div>

			<h1 className="text-[26px] font-extrabold text-gray-900 leading-tight mb-1.5 text-center">
				Verify your
				<br />
				email address
			</h1>
			<p className="text-[13.5px] text-gray-500 mb-6 text-center">
				We sent a 6-digit code to{" "}
				<span className="font-semibold text-gray-700">
					{email || "your email"}
				</span>
			</p>

			<form onSubmit={handleSubmit} className="space-y-5">
				<div className="flex justify-between gap-2" onPaste={handlePaste}>
					{otp.map((digit, i) => (
						<input
							key={i}
							ref={(el) => (inputs.current[i] = el)}
							type="text"
							inputMode="numeric"
							maxLength={1}
							value={digit}
							onChange={(e) => handleChange(e.target.value, i)}
							onKeyDown={(e) => handleKeyDown(e, i)}
							className={`w-full h-12 text-center text-lg font-bold rounded-xl border bg-gray-50 outline-none transition-all duration-200
                                ${error ? "border-red-400 bg-red-50" : digit ? "border-orange-400 bg-white" : "border-gray-200"}
                                focus:border-orange-400 focus:bg-white`}
						/>
					))}
				</div>

				{error && (
					<p className="text-red-500 text-xs text-center -mt-2">{error}</p>
				)}

				<button
					type="submit"
					disabled={loading}
					className="w-full h-12 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] disabled:opacity-70 text-white font-bold text-[15px] rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
				>
					{loading ? <Spinner /> : "Verify Email"}
				</button>
			</form>

			<div className="text-center text-[12px] text-gray-400 mt-5">
				Didn't receive the code?{" "}
				<button
					type="button"
					onClick={handleResendAction}
					disabled={resendTimer > 0 || resendLoading}
					className={`font-semibold transition-colors ${
						resendTimer > 0 || resendLoading
							? "text-gray-300 cursor-not-allowed"
							: "text-orange-500 hover:underline"
					}`}
				>
					{resendLoading
						? "Sending..."
						: resendTimer > 0
							? `Resend in ${resendTimer}s`
							: "Resend"}
				</button>
			</div>
		</ModalCard>
	)
}

const Spinner = () => (
	<svg
		className="animate-spin"
		width="16"
		height="16"
		viewBox="0 0 24 24"
		fill="none"
	>
		<circle
			className="opacity-25"
			cx="12"
			cy="12"
			r="10"
			stroke="white"
			strokeWidth="4"
		/>
		<path
			className="opacity-75"
			fill="white"
			d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
		/>
	</svg>
)
