"use client";

import { useState, useEffect } from "react";
import {
	Car,
	MapPin,
	Calendar,
	Shield,
	ChevronRight,
	Menu,
	X,
	Star,
	Clock,
	Award,
} from "lucide-react";

export default function Home() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 50);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const cars = [
		{
			name: "Tesla Model 3",
			type: "Electric",
			price: 89,
			image: "🚗",
			rating: 4.9,
		},
		{ name: "BMW X5", type: "SUV", price: 129, image: "🚙", rating: 4.8 },
		{
			name: "Mercedes C-Class",
			type: "Luxury",
			price: 149,
			image: "🚘",
			rating: 5.0,
		},
	];

	const features = [
		{ icon: Shield, title: "Fully Insured", desc: "All vehicles covered" },
		{ icon: Clock, title: "24/7 Support", desc: "Always here for you" },
		{ icon: Award, title: "Best Prices", desc: "Guaranteed lowest rates" },
		{ icon: MapPin, title: "Multiple Locations", desc: "Pick up anywhere" },
	];

	return (
		<div className="min-h-screen" style={{ background: "#F8EFE5" }}>
			{/* Navbar */}
			<nav
				className={`fixed w-full z-50 transition-all duration-300 ${
					scrolled ? "shadow-lg" : ""
				}`}
				style={{ background: scrolled ? "#5D768B" : "transparent" }}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-20">
						<div className="flex items-center space-x-2">
							<Car className="w-8 h-8" style={{ color: "#C8B39B" }} />
							<span className="text-2xl font-bold" style={{ color: "#C8B39B" }}>
								DriveEasy
							</span>
						</div>

						<div className="hidden md:flex space-x-8">
							{["Home", "Cars", "About", "Contact"].map((item) => (
								<a
									key={item}
									href="#"
									className="transition-colors duration-200 hover:opacity-80"
									style={{ color: "#C8B39B" }}
								>
									{item}
								</a>
							))}
						</div>

						<a
							href="/login"
							className="hidden md:block px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:scale-105 shadow-lg text-center"
							style={{ background: "#E3C9A4", color: "#5D768B" }}
						>
							Sign In
						</a>

						<button
							className="md:hidden"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
						>
							{isMenuOpen ? (
								<X style={{ color: "#F2D9C7" }} />
							) : (
								<Menu style={{ color: "#F2D9C7" }} />
							)}
						</button>
					</div>
				</div>

				{isMenuOpen && (
					<div className="md:hidden" style={{ background: "#5D768B" }}>
						<div className="px-4 pt-2 pb-6 space-y-3">
							{["Home", "Cars", "About", "Contact"].map((item) => (
								<a
									key={item}
									href="#"
									className="block py-2 transition-colors"
									style={{ color: "#F2D9C7" }}
								>
									{item}
								</a>
							))}
							<a
								href="/login"
								className="w-full block py-2.5 rounded-full font-semibold mt-4 text-center"
								style={{ background: "#E3C9A4", color: "#5D768B" }}
							>
								Sign In
							</a>
						</div>
					</div>
				)}
			</nav>

			{/* Hero Section */}
			<section className="pt-32 pb-20 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12 items-center">
						<div className="space-y-8 animate-fade-in">
							<div
								className="inline-block px-4 py-2 rounded-full text-sm font-semibold"
								style={{ background: "#E3C9A4", color: "#5D768B" }}
							>
								🎉 Limited Offer - 20% Off First Ride
							</div>

							<h1
								className="text-5xl md:text-6xl font-bold leading-tight"
								style={{ color: "#5D768B" }}
							>
								Your Journey Starts Here
							</h1>

							<p className="text-xl opacity-80" style={{ color: "#5D768B" }}>
								Discover the freedom of the open road with our premium fleet.
								Book your dream car in minutes and drive with confidence.
							</p>

							<div className="flex flex-col sm:flex-row gap-4">
								<button
									className="group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center gap-2"
									style={{ background: "#5D768B", color: "#F8EFE5" }}
								>
									Book Now
									<ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
								</button>
								<button
									className="px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 border-2"
									style={{ borderColor: "#5D768B", color: "#5D768B" }}
								>
									View Fleet
								</button>
							</div>

							<div className="flex gap-8 pt-4">
								<div>
									<div
										className="text-3xl font-bold"
										style={{ color: "#5D768B" }}
									>
										500+
									</div>
									<div className="opacity-70" style={{ color: "#5D768B" }}>
										Premium Cars
									</div>
								</div>
								<div>
									<div
										className="text-3xl font-bold"
										style={{ color: "#5D768B" }}
									>
										50K+
									</div>
									<div className="opacity-70" style={{ color: "#5D768B" }}>
										Happy Customers
									</div>
								</div>
								<div>
									<div
										className="text-3xl font-bold"
										style={{ color: "#5D768B" }}
									>
										4.9
									</div>
									<div className="opacity-70" style={{ color: "#5D768B" }}>
										Rating
									</div>
								</div>
							</div>
						</div>

						<div className="relative">
							<div
								className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
								style={{ background: "#C8B39B" }}
							></div>
							<div
								className="relative rounded-3xl p-8 shadow-2xl backdrop-blur-sm"
								style={{ background: "rgba(255, 255, 255, 0.5)" }}
							>
								<div className="text-8xl text-center mb-4">🚗</div>
								<div className="space-y-4">
									<div
										className="flex items-center gap-3 p-4 rounded-xl"
										style={{ background: "#F2D9C7" }}
									>
										<MapPin className="w-5 h-5" style={{ color: "#5D768B" }} />
										<input
											type="text"
											placeholder="Pick-up location"
											className="bg-transparent outline-none flex-1"
											style={{ color: "#5D768B" }}
										/>
									</div>
									<div
										className="flex items-center gap-3 p-4 rounded-xl"
										style={{ background: "#F2D9C7" }}
									>
										<Calendar
											className="w-5 h-5"
											style={{ color: "#5D768B" }}
										/>
										<input
											type="date"
											className="bg-transparent outline-none flex-1"
											style={{ color: "#5D768B" }}
										/>
									</div>
									<button
										className="w-full py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
										style={{ background: "#5D768B", color: "#F8EFE5" }}
									>
										Search Available Cars
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features */}
			<section className="py-20 px-4" style={{ background: "#F2D9C7" }}>
				<div className="max-w-7xl mx-auto">
					<h2
						className="text-4xl font-bold text-center mb-16"
						style={{ color: "#5D768B" }}
					>
						Why Choose Us
					</h2>
					<div className="grid md:grid-cols-4 gap-8">
						{features.map((f, i) => (
							<div
								key={i}
								className="text-center p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
								style={{ background: "#F8EFE5" }}
							>
								<div
									className="inline-flex p-4 rounded-full mb-4"
									style={{ background: "#E3C9A4" }}
								>
									<f.icon className="w-8 h-8" style={{ color: "#5D768B" }} />
								</div>
								<h3
									className="text-xl font-bold mb-2"
									style={{ color: "#5D768B" }}
								>
									{f.title}
								</h3>
								<p className="opacity-70" style={{ color: "#5D768B" }}>
									{f.desc}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Featured Cars */}
			<section className="py-20 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
						<h2
							className="text-4xl font-bold mb-4"
							style={{ color: "#5D768B" }}
						>
							Featured Vehicles
						</h2>
						<p className="text-xl opacity-80" style={{ color: "#5D768B" }}>
							Handpicked selection of premium cars for your journey
						</p>
					</div>
					<div className="grid md:grid-cols-3 gap-8">
						{cars.map((car, i) => (
							<div
								key={i}
								className="rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
								style={{ background: "#FFFFFF" }}
							>
								<div
									className="p-8 text-center text-8xl"
									style={{ background: "#F2D9C7" }}
								>
									{car.image}
								</div>
								<div className="p-6">
									<div className="flex items-center justify-between mb-3">
										<span
											className="px-3 py-1 rounded-full text-sm font-semibold"
											style={{ background: "#E3C9A4", color: "#5D768B" }}
										>
											{car.type}
										</span>
										<div className="flex items-center gap-1">
											<Star
												className="w-4 h-4 fill-current"
												style={{ color: "#C8B39B" }}
											/>
											<span
												className="font-semibold"
												style={{ color: "#5D768B" }}
											>
												{car.rating}
											</span>
										</div>
									</div>
									<h3
										className="text-2xl font-bold mb-2"
										style={{ color: "#5D768B" }}
									>
										{car.name}
									</h3>
									<div className="flex items-end justify-between mt-4">
										<div>
											<span
												className="text-3xl font-bold"
												style={{ color: "#5D768B" }}
											>
												${car.price}
											</span>
											<span className="opacity-70" style={{ color: "#5D768B" }}>
												/day
											</span>
										</div>
										<button
											className="px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:scale-105"
											style={{ background: "#5D768B", color: "#F8EFE5" }}
										>
											Rent Now
										</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 px-4" style={{ background: "#5D768B" }}>
				<div className="max-w-4xl mx-auto text-center space-y-8">
					<h2
						className="text-4xl md:text-5xl font-bold"
						style={{ color: "#F8EFE5" }}
					>
						Ready to Hit the Road?
					</h2>
					<p className="text-xl opacity-90" style={{ color: "#F2D9C7" }}>
						Join thousands of satisfied customers and experience the best car
						rental service
					</p>
					<button
						className="px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl"
						style={{ background: "#E3C9A4", color: "#5D768B" }}
					>
						Get Started Today
					</button>
				</div>
			</section>

			{/* Footer */}
			<footer className="py-12 px-4" style={{ background: "#C8B39B" }}>
				<div className="max-w-7xl mx-auto text-center">
					<div className="flex items-center justify-center space-x-2 mb-4">
						<Car className="w-6 h-6" style={{ color: "#5D768B" }} />
						<span className="text-2xl font-bold" style={{ color: "#5D768B" }}>
							DriveEasy
						</span>
					</div>
					<p className="opacity-80 mb-6" style={{ color: "#5D768B" }}>
						Your trusted partner for premium car rentals
					</p>
					<p className="opacity-60 text-sm" style={{ color: "#5D768B" }}>
						© 2024 DriveEasy. All rights reserved.
					</p>
				</div>
			</footer>
		</div>
	);
}
