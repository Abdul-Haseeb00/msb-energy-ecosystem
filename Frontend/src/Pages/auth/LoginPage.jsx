// src/pages/LoginPage.jsx
import React from "react"
import { useNavigate, useNavigate as useNav } from "react-router-dom"
import LoginModal from "../../components/Modals/LoginModal.jsx"

export default function LoginPage() {
	const navigate = useNavigate()
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
			<LoginModal isPage onClose={() => navigate(-1)} />
		</div>
	)
}
