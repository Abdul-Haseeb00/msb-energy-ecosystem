// src/pages/RegisterPage.jsx
import React from "react"
import { useNavigate } from "react-router-dom"
import RegisterModal from "../../components/Modals/RegisterModal"

export default function RegisterPage() {
	const navigate = useNavigate()
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
			<RegisterModal isPage onClose={() => navigate(-1)} />
		</div>
	)
}
