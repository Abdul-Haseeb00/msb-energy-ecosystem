// src/pages/Home.jsx
import React from "react"
import HeroSection from "../Components/HeroSection.jsx"
import WhyChooseUs from "../Components/WhyChooseUs.jsx"
import OurApplication from "../Components/OurApplications.jsx"
import { Helmet } from "react-helmet-async"

const Home = () => {
	return (
		<>
			<Helmet>
				<title>MSB Energy - Home</title>
				<meta name="description" content="Welcome to MSB Energy, your trusted partner for reliable energy solutions." />
			</Helmet>

			<HeroSection />
			<WhyChooseUs />
			<OurApplication />
			{/* You can add other sections like "Our Services" or "Why Choose Us" here */}
		</>
	)
}

export default Home
