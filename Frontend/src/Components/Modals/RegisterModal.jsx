import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import ModalCard from "../Modals/AuthModalCard"
import VerifyEmailModal from "./veriFyEmailModal"
import { signupUser } from "../../API/authApi.js"
import { googleAuthAPI } from "../../API/authApi.js"
import { useAuth } from "../../context/authContext.jsx"
import { useGoogleLogin } from "@react-oauth/google"
import { useIsMobile } from "../../hooks/useIsMobile"

// ── Validation helpers ───────────────────────────────
const validate = ({ fullName, email, password }) => {
	const errors = {}

	if (!fullName.trim()) {
		errors.fullName = "Full name is required."
	} else if (fullName.trim().length < 3) {
		errors.fullName = "Name must be at least 3 characters."
	} else if (!/^[a-zA-Z\s]+$/.test(fullName.trim())) {
		errors.fullName = "Name can only contain letters."
	}

	if (!email.trim()) {
		errors.email = "Email is required."
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		errors.email = "Enter a valid email address."
	}

	if (!password) {
		errors.password = "Password is required."
	} else if (password.length < 8) {
		errors.password = "Password must be at least 8 characters."
	} else if (!/[A-Z]/.test(password)) {
		errors.password = "Must include at least one uppercase letter."
	} else if (!/[0-9]/.test(password)) {
		errors.password = "Must include at least one number."
	} else if (!/[^a-zA-Z0-9]/.test(password)) {
		errors.password = "Must include at least one special character."
	}

	return errors
}

// ── Password strength ────────────────────────────────
const getStrength = (pw) => {
	let score = 0
	if (pw.length >= 8) score++
	if (/[A-Z]/.test(pw)) score++
	if (/[0-9]/.test(pw)) score++
	if (/[^a-zA-Z0-9]/.test(pw)) score++
	return score
}

const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"]
const strengthColor = [
	"",
	"bg-red-400",
	"bg-yellow-400",
	"bg-blue-400",
	"bg-green-500",
]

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

// ── Component ────────────────────────────────────────
export default function RegisterModal({
	onClose,
	onSwitchToLogin,
	isPage = false,
	noOverlay = false,
}) {
	const isMobile = useIsMobile()
	const navigate = useNavigate()
	const { login } = useAuth()
	const [showPassword, setShowPassword] = useState(false)
	const [remember, setRemember] = useState(false)
	const [fullName, setFullName] = useState("")
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [errors, setErrors] = useState({})
	const [apiError, setApiError] = useState("")
	const [loading, setLoading] = useState(false)
	const [showVerify, setShowVerify] = useState(false)

	const strength = getStrength(password)

	// ── Escape key – disabled while loading ──────────────
	useEffect(() => {
		if (isPage) return
		const handler = (e) => {
			if (e.key === "Escape") {
				if (loading) return     // ← prevent dismiss when loading
				onClose()
			}
		}
		window.addEventListener("keydown", handler)
		return () => window.removeEventListener("keydown", handler)
	}, [onClose, isPage, loading])   // ← added loading dependency

	// ── Prevent background scroll ────────────────────────
	useEffect(() => {
		if (isPage || noOverlay) return
		document.body.style.overflow = "hidden"
		return () => {
			document.body.style.overflow = ""
		}
	}, [isPage, noOverlay])

	const clearError = (field) =>
		setErrors((prev) => {
			const e = { ...prev }
			delete e[field]
			return e
		})

	const handleSuccess = async (user) => {
		await login(user)
		if (isPage) {
			navigate("/")
		} else {
			onClose?.()
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setApiError("")
		const errs = validate({ fullName, email, password })
		if (Object.keys(errs).length) {
			setErrors(errs)
			return
		}
		setErrors({})
		setLoading(true)
		try {
			await signupUser({
				fullName: fullName.trim(),
				email: email.trim(),
				password,
			})
			if (isMobile) {
				navigate("/verify-email", { state: { email: email.trim() } })
			} else {
				setShowVerify(true)
			}
		} catch (err) {
			setApiError(
				typeof err === "string"
					? err
					: "Something went wrong. Please try again.",
			)
		} finally {
			setLoading(false)
		}
	}

	// ── Google Sign Up ───────────────────────────────────
	const signupWithGoogle = useGoogleLogin({
		onSuccess: async (codeResponse) => {
			try {
				setLoading(true)
				setApiError("")
				const response = await googleAuthAPI(codeResponse.code)
				if (response.user) {
					await handleSuccess(response.user)
				}
			} catch (err) {
				setApiError("Google signup failed. Please try again.")
			} finally {
				setLoading(false)
			}
		},
		flow: "auth-code",
	})

	if (showVerify && !isMobile) {
		return (
			<VerifyEmailModal
				isPage={isPage}
				email={email}
				onClose={onClose}
				onVerified={() => {
					onClose()
				}}
			/>
		)
	}

	// ── Content (shared between standalone & nested) ───
	const content = (
		<div className="flex flex-col flex-1 w-full">
			{/* Close button – disabled while loading */}
			{!isPage && !noOverlay && (
				<button
					onClick={() => {
						if (!loading) onClose?.()      // ← guard
					}}
					disabled={loading}
					aria-label="Close"
					className="absolute top-0 right-0 text-gray-400 hover:text-gray-800 text-lg leading-none transition-colors p-4 z-10 disabled:opacity-30 disabled:cursor-not-allowed"
				>
					✕
				</button>
			)}

			<h1 className="text-[26px] font-extrabold text-gray-900 leading-tight mb-1.5">
				Create new
				<br />
				account
			</h1>
			<p className="text-[13.5px] text-gray-500 mb-6">
				Already have an account?{" "}
				{onSwitchToLogin ? (
					<button
						onClick={onSwitchToLogin}
						className="text-orange-500 font-semibold hover:underline"
					>
						Login
					</button>
				) : (
					<Link
						to="/login"
						className="text-orange-500 font-semibold hover:underline"
					>
						Login
					</Link>
				)}
			</p>

			{apiError && (
				<div className="mb-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-medium">
					{apiError}
				</div>
			)}

			<form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
				{/* Full Name */}
				<div>
					<div className="relative">
						<span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500">
							<svg
								width="16"
								height="16"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								viewBox="0 0 24 24"
							>
								<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
								<circle cx="12" cy="7" r="4" />
							</svg>
						</span>
						<input
							type="text"
							value={fullName}
							onChange={(e) => {
								setFullName(e.target.value)
								clearError("fullName")
							}}
							placeholder="Enter your full name"
							className={`w-full h-12 pl-10 pr-4 rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:bg-white transition-colors
								${errors.fullName ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-orange-400"}`}
						/>
					</div>
					{errors.fullName && (
						<p className="text-red-500 text-[11px] mt-1 ml-1">
							{errors.fullName}
						</p>
					)}
				</div>

				{/* Email */}
				<div>
					<div className="relative">
						<span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500">
							<svg
								width="16"
								height="16"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								viewBox="0 0 24 24"
							>
								<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
								<polyline points="22,6 12,13 2,6" />
							</svg>
						</span>
						<input
							type="email"
							value={email}
							onChange={(e) => {
								setEmail(e.target.value)
								clearError("email")
							}}
							placeholder="Enter your email"
							className={`w-full h-12 pl-10 pr-4 rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:bg-white transition-colors
								${errors.email ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-orange-400"}`}
						/>
					</div>
					{errors.email && (
						<p className="text-red-500 text-[11px] mt-1 ml-1">{errors.email}</p>
					)}
				</div>

				{/* Password */}
				<div>
					<div className="relative">
						<span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">
							<svg
								width="16"
								height="16"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								viewBox="0 0 24 24"
							>
								<rect x="3" y="11" width="18" height="11" rx="2" />
								<path d="M7 11V7a5 5 0 0 1 10 0v4" />
							</svg>
						</span>
						<input
							type={showPassword ? "text" : "password"}
							value={password}
							onChange={(e) => {
								setPassword(e.target.value)
								clearError("password")
							}}
							placeholder="Enter your password"
							className={`w-full h-12 pl-10 pr-11 rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder-gray-300 outline-none focus:bg-white transition-colors
								${errors.password ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-orange-400"}`}
						/>
						<button
							type="button"
							onClick={() => setShowPassword((p) => !p)}
							className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
							aria-label="Toggle password"
						>
							{showPassword ? (
								<svg
									width="16"
									height="16"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									viewBox="0 0 24 24"
								>
									<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
									<circle cx="12" cy="12" r="3" />
								</svg>
							) : (
								<svg
									width="16"
									height="16"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									viewBox="0 0 24 24"
								>
									<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
									<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
									<line x1="1" y1="1" x2="23" y2="23" />
								</svg>
							)}
						</button>
					</div>

					{/* Strength bar */}
					<div className="mt-2 h-[28px]">
						{password && (
							<>
								<div className="flex gap-1 mb-1">
									{[1, 2, 3, 4].map((s) => (
										<div
											key={s}
											className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength >= s ? strengthColor[strength] : "bg-gray-200"}`}
										/>
									))}
								</div>
								<p
									className={`text-[11px] font-medium ${["", "text-red-400", "text-yellow-500", "text-blue-500", "text-green-500"][strength]}`}
								>
									{strengthLabel[strength]}
								</p>
							</>
						)}
					</div>

					{errors.password && (
						<p className="text-red-500 text-[11px] ml-1">{errors.password}</p>
					)}
				</div>

				{/* Remember me */}
				<div className="flex items-center gap-2">
					<input
						type="checkbox"
						id="reg-remember"
						checked={remember}
						onChange={(e) => setRemember(e.target.checked)}
						className="w-4 h-4 accent-orange-500 cursor-pointer"
					/>
					<label
						htmlFor="reg-remember"
						className="text-[13px] text-gray-500 cursor-pointer select-none"
					>
						Remember me
					</label>
				</div>

				<button
					type="submit"
					disabled={loading}
					className="w-full h-12 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-[15px] rounded-xl transition-all duration-200 tracking-wide flex items-center justify-center gap-2"
				>
					{loading ? (
						<>
							<Spinner /> Creating account...
						</>
					) : (
						"Sign up"
					)}
				</button>
			</form>

			<div className="flex items-center gap-3 my-5">
				<div className="flex-1 h-px bg-gray-100" />
				<span className="text-xs text-gray-400 whitespace-nowrap">
					or sign up with
				</span>
				<div className="flex-1 h-px bg-gray-100" />
			</div>

			{/* Google Sign Up Button */}
			<button
				type="button"
				onClick={() => signupWithGoogle()}
				disabled={loading}
				className="w-full h-12 flex items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-gray-200 hover:border-orange-400 hover:bg-orange-50 text-[14px] font-semibold text-gray-700 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
			>
				{loading ? (
					<Spinner />
				) : (
					<>
						<svg width="18" height="18" viewBox="0 0 24 24">
							<path
								d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
								fill="#4285F4"
							/>
							<path
								d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
								fill="#34A853"
							/>
							<path
								d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
								fill="#FBBC05"
							/>
							<path
								d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
								fill="#EA4335"
							/>
						</svg>
						Sign up with Google
					</>
				)}
			</button>

			<p className="text-center text-[11.5px] text-gray-400 mt-5 leading-relaxed">
				By clicking "Sign Up" you agree to our{" "}
				<Link
					to="/terms"
					onClick={!isPage ? onClose : undefined}
					className="text-orange-500 font-semibold hover:underline"
				>
					Terms of Use
				</Link>{" "}
				and{" "}
				<Link
					to="/privacy"
					onClick={!isPage ? onClose : undefined}
					className="text-orange-500 font-semibold hover:underline"
				>
					Privacy Policy
				</Link>
			</p>
		</div>
	)

	// When nested inside LoginModal, skip the inner ModalCard to avoid double cards
	if (noOverlay) return content

	return (
		<ModalCard isPage={isPage}>
			{content}
		</ModalCard>
	)
}