// src/components/OurApplication.jsx
import React, { useState } from "react"

const tabs = [
	{
		label: "Hotels",
		image:
			"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
		description:
			"ECON LPG provides efficient solutions for hotels, ensuring consistent heat for hospitality needs.",
		features: [
			"Commercial cooking",
			"Water heating",
			"Cost-effective",
			"Backup energy",
		],
	},
	{
		label: "Homes",
		image:
			"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
		description:
			"ECON LPG delivers safe and affordable energy for households, powering everyday needs efficiently.",
		features: [
			"Home cooking",
			"Water heating",
			"Space heating",
			"Safe storage",
		],
	},
	{
		label: "Bakeries",
		image:
			"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
		description:
			"ECON LPG powers bakeries with consistent, high-performance flame control for perfect baking.",
		features: [
			"Oven heating",
			"Consistent temp",
			"High BTU output",
			"Cost savings",
		],
	},
	{
		label: "Restaurants",
		image:
			"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
		description:
			"Keep restaurant kitchens running at full capacity with reliable high-volume energy.",
		features: [
			"Commercial grills",
			"Deep frying",
			"Continuous supply",
			"Bulk solutions",
		],
	},
	{
		label: "Industry",
		image:
			"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
		description:
			"Supporting industrial operations with bulk supply, powering manufacturing processes cleanly.",
		features: [
			"Bulk supply",
			"Process heating",
			"Power generation",
			"Uninterrupted",
		],
	},
	{
		label: "Agriculture",
		image:
			"https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80",
		description:
			"Empowering agriculture with solutions for crop drying and greenhouse heating.",
		features: [
			"Crop drying",
			"Greenhouses",
			"Irrigation support",
			"Rural supply",
		],
	},
]

export default function OurApplication() {
	const [active, setActive] = useState(0)
	const tab = tabs[active]

	return (
		<section className="w-full py-8 md:py-12 px-4 bg-white overflow-hidden">
			<div className="max-w-5xl mx-auto">
				{/* ── Heading Section ── */}
				<div className="text-center mb-6">
					<h2 className="peer text-2xl md:text-3xl font-extrabold text-gray-900 mb-1 transition-colors hover:text-orange-600 cursor-pointer inline-block">
						Our Application
					</h2>
					<div className="w-10 h-1 bg-orange-500 rounded-full mx-auto mb-3 transition-all duration-500 ease-in-out peer-hover:w-32" />
					<p className="text-gray-600 text-[15px] font-medium max-w-md mx-auto leading-relaxed">
						Discover how ECON LPG serves various sectors with reliable energy
						solutions
					</p>
				</div>

				{/* ── Tabs Navigation ── */}
				<div className="flex flex-wrap justify-center gap-2 mb-8">
					{tabs.map((t, i) => (
						<button
							key={t.label}
							onClick={() => setActive(i)}
							className={`px-5 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
								active === i
									? "bg-orange-500 text-white shadow-md shadow-orange-200"
									: "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-500 border border-gray-100"
							}`}
						>
							{t.label}
						</button>
					))}
				</div>

				{/* ── Content Card ── */}
				<div className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-3xl  p-6 md:p-10 transition-all duration-300">
					{/* Image Column */}
					<div className="rounded-2xl overflow-hidden border-2 border-orange-400 shadow-[0_0_20px_-5px_rgba(249,115,22,0.4)] aspect-video md:aspect-[4/3] relative">
						<img
							key={`img-${active}`}
							src={tab.image}
							alt={tab.label}
							className="w-full h-full object-cover animate-[imgFade_0.4s_ease-out]"
						/>
					</div>

					{/* Text Content Column */}
					<div
						key={`content-${active}`}
						className="animate-[contentFade_0.4s_ease-out]"
					>
						<h3 className="text-2xl font-extrabold text-gray-900 mb-2">
							{tab.label}
						</h3>

						<div className="w-10 h-1 bg-orange-500 rounded-full mb-4" />

						<p className="text-gray-600 text-[15px] font-medium leading-relaxed mb-6">
							{tab.description}
						</p>

						<p className="text-gray-900 font-bold text-sm mb-3">
							Key Features:
						</p>

						<div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-8">
							{tab.features.map((f) => (
								<div key={f} className="flex items-center gap-2">
									<span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
									<span className="text-gray-600 text-sm font-medium">{f}</span>
								</div>
							))}
						</div>

						<button className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-md shadow-orange-100">
							Learn More
						</button>
					</div>
				</div>
			</div>

			<style>{`
        @keyframes imgFade {
          from { opacity: 0; transform: scale(1.02); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes contentFade {
          from { opacity: 0; transform: translateX(10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
		</section>
	)
}
