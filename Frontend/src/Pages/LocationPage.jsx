import React, { useState } from "react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"

// LocationCard component logic integrated for single-file use
const LocationCard = ({ title, address, tel, emails, isActive }) => (
	<div
		className={`p-6 rounded-xl border transition-all duration-300 h-full ${
			isActive
				? "bg-blue-900 border-orange-500 shadow-xl scale-[1.02]"
				: "bg-white border-gray-100 hover:border-orange-200 hover:shadow-md"
		}`}
	>
		<h3
			className={`text-xl font-bold mb-3 pb-2 border-b-2 ${
				isActive
					? "text-white border-orange-500"
					: "text-gray-900 border-orange-500"
			}`}
		>
			{title}
		</h3>
		<div className="space-y-3">
			<div className="flex items-start gap-3">
				<svg
					className={`w-5 h-5 mt-1 shrink-0 ${isActive ? "text-orange-400" : "text-blue-900"}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
					/>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
					/>
				</svg>
				<p
					className={`text-sm leading-relaxed ${isActive ? "text-blue-50" : "text-gray-600"}`}
				>
					{address}
				</p>
			</div>

			<div className="flex items-center gap-3">
				<svg
					className={`w-5 h-5 shrink-0 ${isActive ? "text-orange-400" : "text-blue-900"}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
					/>
				</svg>
				<p
					className={`text-sm font-medium ${isActive ? "text-white" : "text-gray-800"}`}
				>
					{tel}
				</p>
			</div>

			<div className="flex items-start gap-3">
				<svg
					className={`w-5 h-5 mt-1 shrink-0 ${isActive ? "text-orange-400" : "text-blue-900"}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
					/>
				</svg>
				<div className="space-y-1">
					{emails.map((email, i) => (
						<p
							key={i}
							className={`text-xs ${isActive ? "text-blue-100" : "text-gray-500"}`}
						>
							{email}
						</p>
					))}
				</div>
			</div>
		</div>
	</div>
)

const Locations = () => {
	const [activeLocation, setActiveLocation] = useState(0)

	const locations = [
		{
			id: 1,
			title: "Head Office",
			address:
				"78-Al Razzaq Plaza First Floor Near Domino's Pizza Commercial Area Chaklala Scheme 3, Rawalpindi",
			tel: "+92-51-8359276",
			emails: ["info@msb.com.pk", "coordination@msb.com.pk"],
			mapUrl:
				"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.5815349549925!2d73.0841!3d33.5891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzIwLjgiTiA3M8KwMDUnMDIuOCJF!5e0!3m2!1sen!2spk!4v1625000000000!5m2!1sen!2spk",
		},
		{
			id: 2,
			title: "LPG Plant",
			address:
				"Mohri Phattak Near Hameeda Police Chowki Fatah Jang Road Rawalpindi",
			tel: "+92-51-8359276",
			emails: ["info@msb.com.pk", "coordination@msb.com.pk"],
			mapUrl:
				"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.123456789!2d72.8!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM2JzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2spk!4v1625000000000!5m2!1sen!2spk",
		},
		{
			id: 3,
			title: "Plant Office",
			address:
				"Mohri Phattak Near Hameeda Police Chowki Fatah Jang Road Rawalpindi",
			tel: "+92-51-8359276",
			emails: ["info@msbenergys.com", "coordination@msb.com.pk"],
			mapUrl:
				"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.123456789!2d72.8!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM2JzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2spk!4v1625000000000!5m2!1sen!2spk",
		},
	]

	return (
		<>
			<Helmet>
				<title>MSB Energy - Our Locations</title>
				<meta name="description" content="Discover MSB Energy's locations across Pakistan, including our head office and LPG plant. Find addresses, contact details, and get directions." />
			</Helmet>

		<div className="bg-gray-50 min-h-screen font-sans">
			{/* Header Section */}
			<div className="bg-gradient-to-r from-orange-500 to-blue-900 py-16 px-6 text-center shadow-lg">
				<h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-wider mb-4">
					Our Locations
				</h1>
				<p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto font-medium">
					Find our offices and facilities across Pakistan
				</p>
			</div>

			<div className="max-w-7xl mx-auto px-6 py-12">
				<div className="flex flex-col lg:flex-row gap-8">
					{/* Sidebar Cards */}
					<div className="lg:w-1/3 flex flex-col gap-6">
						{locations.map((loc, index) => (
							<div
								key={loc.id}
								onClick={() => setActiveLocation(index)}
								className="cursor-pointer"
							>
								<LocationCard {...loc} isActive={activeLocation === index} />
							</div>
						))}
					</div>

					{/* Map Display Area */}
					<div className="lg:w-2/3 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col">
						<div className="relative h-[400px] md:h-[500px] bg-gray-200">
							<iframe
								title="Google Maps"
								src={locations[activeLocation].mapUrl}
								className="w-full h-full border-0 grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
								allowFullScreen=""
								loading="lazy"
							></iframe>
						</div>

						{/* Map Info Bar */}
						<div className="p-8 border-t-4 border-orange-500">
							<div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
								<div className="max-w-xl">
									<h3 className="text-2xl font-bold text-gray-900 mb-2">
										{locations[activeLocation].title}
									</h3>
									<p className="text-gray-600 leading-relaxed">
										{locations[activeLocation].address}
									</p>
								</div>
								<div className="shrink-0">
									<a
										href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(locations[activeLocation].address)}`}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-500/30 transition-all hover:-translate-y-1"
									>
										<span>Get Directions</span>
										<svg
											className="w-5 h-5"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth="2"
												d="M13 7l5 5m0 0l-5 5m5-5H6"
											/>
										</svg>
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Footer Prompt */}
				<div className="mt-12 text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
					<p className="text-gray-600 text-lg">
						Have questions about our locations?{" "}
						<Link
							to="/contact"
							className="text-orange-500 font-bold hover:underline ml-1"
						>
							Contact Us
						</Link>
					</p>
				</div>
			</div>
		</div>
		</>
	)
}

export default Locations
