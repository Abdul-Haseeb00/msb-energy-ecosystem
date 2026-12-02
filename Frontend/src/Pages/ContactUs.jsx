import React from "react"
import ContactForm from "../Components/ContactForm.jsx"
import { Helmet } from "react-helmet-async"

const Contact = () => {
	return (
		<>
			<Helmet>
				<title>MSB Energy - Contact Us</title>
				<meta name="description" content="Get in touch with MSB Energy. Contact us for inquiries, support, or to learn more about our energy solutions." />
			</Helmet>

		<div className="bg-gray-50 min-h-screen font-sans">
			{/* Hero Section */}
			<div className="relative bg-blue-900 h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
				{/* Background Pattern Overlay */}
				<div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_#f97316_0%,_transparent_70%)]"></div>

				<div className="relative z-10 text-center px-6">
					<h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
						Talk to Us, We Value You
					</h1>
					<p className="text-xl text-blue-100 max-w-2xl mx-auto">
						Our customer relation officer will respond within 24 hours
					</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-6 py-16">
				<div className="grid lg:grid-cols-3 gap-8 mb-16">
					{/* Info Cards */}
					<div className="space-y-6 lg:col-span-1">
						{/* Location Card */}
						<div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
							<div className="w-14 h-14 bg-blue-900 text-white rounded-full flex items-center justify-center mb-4">
								<svg
									className="w-7 h-7"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-2">
								Our Location
							</h3>
							<p className="text-gray-600 text-sm leading-relaxed">
								78-Al Razzaq Plaza First Floor Near Domino's Pizza Commercial
								Area Chaklala Scheme 3 Pakistan
							</p>
						</div>

						{/* Email Card */}
						<div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
							<div className="w-14 h-14 bg-blue-900 text-white rounded-full flex items-center justify-center mb-4">
								<svg
									className="w-7 h-7"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
							<a
								href="mailto:info@msb.com.pk"
								className="text-blue-900 font-medium hover:underline"
							>
								info@msb.com.pk
							</a>
							<a
								href="mailto:coordination@msb.com.pk"
								className="text-blue-900 font-medium hover:underline"
							>
								coordination@msb.com.pk
							</a>
						</div>

						{/* Phone Card */}
						<div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
							<div className="w-14 h-14 bg-blue-900 text-white rounded-full flex items-center justify-center mb-4">
								<svg
									className="w-7 h-7"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
							<p className="text-blue-900 font-bold text-lg">+92-51-8359276</p>
						</div>
					</div>

					{/* Form Section */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 h-full">
							<div className="mb-8">
								<h2 className="text-3xl font-bold text-gray-900">
									Send Us a Message
								</h2>
								<p className="text-gray-500 mt-2">
									We're here to answer any questions you may have
								</p>
							</div>
							{/* Updated to use ContactForm */}
							<ContactForm />
						</div>
					</div>
				</div>

				{/* Map Section */}
				<div className="rounded-3xl overflow-hidden shadow-lg border-4 border-white h-[400px] relative">
					<iframe
						title="Company Location"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.585542031154!2d73.08985177626926!3d33.58883584218684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df93563919e1c1%3A0xc01777265a6f2366!2sAl%20Razzaq%20Plaza!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
						className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
						allowFullScreen
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					></iframe>
				</div>
			</div>
		</div>
		</>
	)
}

export default Contact
