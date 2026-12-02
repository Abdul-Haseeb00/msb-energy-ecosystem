import React from "react"
import Attock from "../assets/Attock.webp"
import Burshane from "../assets/Burshane.webp"
import FonGas from "../assets/FonGas.webp"
import JJVL from "../assets/JJVL.webp"
import Parco from "../assets/Parco.webp"
import Shell from "../assets/Shell.webp"
import MainLayout from "../Layouts/Layout.jsx"
import { Helmet } from "react-helmet-async"

const About = () => {


	const logos = [Attock, Burshane, FonGas, JJVL, Parco, Shell]

	return (<>	
<Helmet>
				<title>MSB Energy - About Us</title>
				<meta name="description" content="Learn about MSB Energy, our mission, vision, and commitment to providing reliable energy solutions." />
			</Helmet>	

		<div className="bg-gray-50 min-h-screen font-sans">
			{/* Hero Section */}
			<div className="relative bg-blue-900 text-white py-20 px-6 overflow-hidden">
				<div className="max-w-6xl mx-auto relative z-10">
					<h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
						Powering Progress Through Energy
					</h1>
					<p className="text-xl text-blue-100 max-w-2xl">
						Econ LPG - Delivering reliable energy solutions since the 2020s
					</p>
				</div>
				{/* Decorative Pattern Overlay */}
				<div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
			</div>

			<div className="max-w-6xl mx-auto px-6 py-12 space-y-20">
				{/* Mission & Vision */}
				<div className="grid md:grid-cols-2 gap-8">
					{[
						{
							title: "Our Mission",
							desc: "To provide LPG to every household in the most economical way, ensuring affordability and accessibility.",
							icon: (
								<path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
							),
							color: "bg-blue-600",
						},
						{
							title: "Our Vision",
							desc: "Expand LPG import from international vendors by 2024 to ensure consistent quality supply and reduced consumer cost.",
							icon: (
								<>
									<path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
									<path
										fillRule="evenodd"
										d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z"
										clipRule="evenodd"
									/>
								</>
							),
							color: "bg-green-600",
						},
					].map((item, idx) => (
						<div
							key={idx}
							className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
						>
							<div
								className={`w-14 h-14 ${item.color} text-white rounded-full flex items-center justify-center mb-6`}
							>
								<svg
									className="w-8 h-8"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									{item.icon}
								</svg>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-3">
								{item.title}
							</h3>
							<p className="text-gray-600 leading-relaxed">{item.desc}</p>
						</div>
					))}
				</div>

				{/* Company Overview */}
				<section>
					<div className="flex items-center gap-4 mb-8">
						<div className="h-1 w-12 bg-blue-600 rounded-full"></div>
						<h2 className="text-3xl font-bold text-gray-900">
							Company Overview
						</h2>
					</div>
					<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
						{[
							{ label: "Founded", value: "Late 2020s" },
							{ label: "Employees", value: "35+" },
							{ label: "Industry", value: "Energy & Petroleum" },
							{ label: "Headquarters", value: "Rawalpindi, PK" },
						].map((stat, i) => (
							<div
								key={i}
								className="bg-white p-6 rounded-xl border border-gray-100 text-center"
							>
								<span className="block text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2">
									{stat.label}
								</span>
								<span className="text-lg font-bold text-gray-800">
									{stat.value}
								</span>
							</div>
						))}
					</div>
				</section>

				{/* Services & Goals */}
				<div className="grid lg:grid-cols-2 gap-12">
					{/* Services */}
					<div className="space-y-6">
						<div className="flex items-center gap-4">
							<div className="h-1 w-12 bg-blue-600 rounded-full"></div>
							<h2 className="text-3xl font-bold">Our Services</h2>
						</div>
						<div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
							<p className="text-gray-600 mb-6">
								Specializing in the distribution of LPG for:
							</p>
							<div className="space-y-4">
								{["Domestic Use", "Commercial Use", "Industrial Use"].map(
									(service, i) => (
										<div
											key={i}
											className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
										>
											<div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
												<svg
													className="w-5 h-5"
													fill="currentColor"
													viewBox="0 0 24 24"
												>
													<path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
												</svg>
											</div>
											<span className="font-semibold text-gray-700">
												{service}
											</span>
										</div>
									),
								)}
							</div>
						</div>
					</div>

					{/* Goals */}
					<div className="space-y-6">
						<div className="flex items-center gap-4">
							<div className="h-1 w-12 bg-blue-600 rounded-full"></div>
							<h2 className="text-3xl font-bold">Strategic Goals</h2>
						</div>
						<div className="relative border-l-2 border-blue-100 ml-4 pl-8 space-y-8">
							{[
								{
									year: "2024",
									task: "Start LPG imports",
									desc: "Begin imports from global vendors.",
								},
								{
									year: "2025",
									task: "Market expansion",
									desc: "Expand reach across Pakistan.",
								},
								{
									year: "20Yr",
									task: "Customer experience",
									desc: "Continuously enhance service.",
								},
							].map((goal, i) => (
								<div key={i} className="relative">
									<div className="absolute -left-[41px] top-0 w-5 h-5 bg-blue-600 rounded-full border-4 border-white"></div>
									<span className="text-blue-600 font-bold text-sm uppercase tracking-tighter">
										{goal.year}
									</span>
									<h4 className="text-xl font-bold text-gray-900">
										{goal.task}
									</h4>
									<p className="text-gray-500 text-sm">{goal.desc}</p>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Trusted Customers Section (Ticker) */}
				<section className="py-12 bg-white rounded-3xl border border-gray-100 overflow-hidden">
					<h2 className="text-center text-3xl font-bold mb-10">
						Our Trusted Customers
					</h2>
					<div className="flex overflow-hidden">
						<div className="flex animate-infinite-scroll gap-12 items-center whitespace-nowrap">
							{[...logos, ...logos].map((logo, index) => (
								<div
									key={index}
									className="flex-shrink-0 w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300"
								>
									<img
										src={logo}
										alt="Client"
										className="w-full h-full object-contain"
									/>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Contact Information */}
				<section className="bg-blue-900 text-white rounded-3xl p-8 md:p-12 overflow-hidden relative">
					<div className="grid md:grid-cols-2 gap-12 relative z-10">
						<div className="space-y-8">
							<h2 className="text-3xl font-bold">Contact Information</h2>
							<div className="space-y-6">
								<div className="flex items-center gap-4">
									<div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
										<svg
											className="w-6 h-6"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
										</svg>
									</div>
									<div>
										<p className="text-blue-300 text-sm">Email</p>
										<a
											href="mailto:coordination@msb.com.pk"
											className="font-bold hover:text-blue-200 transition"
										>
											coordination@msb.com.pk
										</a>
									</div>
								</div>
								<div className="flex items-center gap-4">
									<div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
										<svg
											className="w-6 h-6"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" />
										</svg>
									</div>
									<div>
										<p className="text-blue-300 text-sm">Phone</p>
										<p className="font-bold">+92-51-8359276</p>
									</div>
								</div>
							</div>
						</div>

						<div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
							<h4 className="text-xl font-bold mb-4">Visit Our Headquarters</h4>
							<p className="text-blue-100 leading-relaxed">
								78-Al Razzaq Plaza First Floor <br />
								Near Domino's Pizza Commercial Area <br />
								Chaklala Scheme 3, Rawalpindi, Pakistan
							</p>
						</div>
					</div>
				</section>
			</div>
		</div>
		</>
		
	)
}

export default About
