// src/pages/LoginPage.jsx
import React from "react"
import { useNavigate, useNavigate as useNav } from "react-router-dom"
import ForgotPasswordModal from "../../components/Modals/ForgetPassword"

export default function ForgetPassword() {
	const navigate = useNavigate()
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
			<ForgotPasswordModal isPage onClose={() => navigate(-1)} />
		</div>
	)
}
