// src/components/Modals/successModal.jsx
import React from "react"
import { useNavigate } from "react-router-dom"
import ModalCard from "../Modals/AuthModalCard.jsx"
import { useIsMobile } from "../../hooks/useIsMobile" // Assuming you have this hook

export default function VerificationSuccessModal({
	isPage: propIsPage = false,
	onClose,
	onVerified,
}) {
	const navigate = useNavigate()
	const isMobile = useIsMobile()

	// Adaptive logic: treat as a full page if on mobile or explicitly passed as a prop
	const isPage = propIsPage || isMobile

	const handleFinalStep = () => {
		// 1. Tell parent verification is done (if parent needs to update state)
		if (onVerified) onVerified()

		// 2. Close the modal (Desktop only)
		if (onClose) onClose()

		// 3. Redirect
		navigate("/dashboard")
	}

	return (
		<ModalCard isPage={isPage}>
			<div
				className={`flex flex-col items-center justify-center text-center ${isPage ? "min-h-[60vh] py-20" : "py-10"}`}
			>
				<div className="relative mb-6">
					<div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-200 animate-bounce">
						<svg
							width="40"
							height="40"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							strokeWidth="4"
						>
							<polyline points="20 6 9 17 4 12" />
						</svg>
					</div>
					<div className="absolute -inset-2 bg-orange-100 rounded-full -z-10 animate-pulse" />
				</div>

				<h2 className="text-2xl font-bold text-gray-900 mb-2">
					Verification Successful!
				</h2>

				<p className="text-sm text-gray-500 max-w-[240px] mb-8">
					Your email has been verified successfully.
				</p>

				<button
					onClick={handleFinalStep}
					className="w-full h-12 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl transition-all active:scale-95"
				>
					Continue to Dashboard
				</button>
			</div>
		</ModalCard>
	)
}
