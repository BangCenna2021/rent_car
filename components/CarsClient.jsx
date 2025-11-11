"use client";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
	ChevronLeft,
	ChevronRight,
	Hash,
	DollarSign,
	Eye,
	Edit,
	Trash2,
	X,
	Upload,
} from "lucide-react";

export default function CarsClient() {
	const [cars, setCars] = useState([]);
	const [showModal, setShowModal] = useState(false);
	const [form, setForm] = useState({
		brand: "",
		model: "",
		year: "",
		plate_number: "",
		transmission: "",
		fuel_type: "",
		seats: "",
		color: "",
		price_per_day: "",
		price_per_hour: "",
		half_day_threshold_hours: "",
	});
	const [images, setImages] = useState([]);

	useEffect(() => {
		loadCars();
	}, []);

	const loadCars = async () => {
		try {
			// 🔄 Show loading SweetAlert
			Swal.fire({
				title: "Loading cars...",
				html: "Please wait while we fetch the latest data.",
				allowOutsideClick: false,
				didOpen: () => {
					Swal.showLoading();
				},
			});

			const res = await fetch("/api/cars");
			const data = await res.json();

			// ✅ Close loading modal
			Swal.close();

			if (data.ok) {
				setCars(data.cars);
			} else {
				Swal.fire("❌ Error", data.error || "Failed to load cars", "error");
			}
		} catch (e) {
			console.error("Error loading cars:", e);
			Swal.close();
			Swal.fire("❌ Error", e.message || "Something went wrong", "error");
		}
	};

	const handleChange = (e) =>
		setForm({ ...form, [e.target.name]: e.target.value });

	const handleImageChange = (e) => setImages([...e.target.files]);

	const handleSubmit = async (e) => {
		e.preventDefault();

		const fd = new FormData();
		Object.entries(form).forEach(([key, value]) => fd.append(key, value));
		images.forEach((file) => fd.append("images", file));

		try {
			Swal.fire({
				title: "Uploading...",
				html: "Please wait while we save your car.",
				allowOutsideClick: false,
				didOpen: () => Swal.showLoading(),
			});

			const res = await fetch("/api/cars/new", {
				method: "POST",
				body: fd,
			});

			const data = await res.json();
			Swal.close();

			if (data.ok) {
				setShowModal(false);
				setForm({
					brand: "",
					model: "",
					year: "",
					plate_number: "",
					transmission: "",
					fuel_type: "",
					seats: "",
					color: "",
					price_per_day: "",
					price_per_hour: "",
					half_day_threshold_hours: "",
				});
				setImages([]);
				loadCars();
				Swal.fire("✅ Success", "Car added successfully!", "success");
			} else {
				Swal.fire("❌ Error", data.error || "Failed to add car", "error");
			}
		} catch (err) {
			console.error(err);
			Swal.fire("❌ Error", err.message, "error");
		}
	};

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-[#5D768B]">Cars Management</h1>
					<p className="text-[#5D768B]/70">Manage your fleet of vehicles</p>
				</div>
				<button
					onClick={() => setShowModal(true)}
					className="px-6 py-3 rounded-lg font-semibold hover:scale-105 transition shadow-lg"
					style={{ background: "#5D768B", color: "#F8EFE5" }}
				>
					+ Add New Car
				</button>
			</div>

			{/* Car list */}
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{cars.length === 0 ? (
					<div
						className="col-span-full text-center py-16 rounded-2xl"
						style={{ background: "#FFFFFF" }}
					>
						<div className="text-6xl mb-4">🚗</div>
						<p className="text-xl font-semibold text-[#5D768B] mb-2">
							No cars yet
						</p>
						<p className="text-[#5D768B]/70">
							Add your first car to get started!
						</p>
					</div>
				) : (
					cars.map((car) => (
						<CarCard key={car.id} car={car} loadCars={loadCars} />
					))
				)}
			</div>

			{/* Modal */}
			{showModal && (
				<>
					{/* Backdrop */}
					<div
						className="fixed top-0 left-0 w-screen h-screen bg-black/30 backdrop-blur-md z-40 transition-opacity duration-300"
						onClick={() => setShowModal(false)}
					></div>

					{/* Modal Box */}
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
						<div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-auto max-h-[90vh] overflow-hidden flex flex-col">
							{/* Modal Header */}
							<div
								className="flex items-center justify-between px-4 py-2 border-b"
								style={{ borderColor: "#F2D9C7" }}
							>
								<h2 className="text-2xl font-bold text-[#5D768B]">
									Add New Car
								</h2>
								<button
									onClick={() => setShowModal(false)}
									className="p-2 rounded-full hover:bg-[#F2D9C7] transition-colors"
								>
									<X className="w-5 h-5 text-[#5D768B]" />
								</button>
							</div>

							{/* Modal Body - Scrollable */}
							<form
								onSubmit={handleSubmit}
								className="flex-1 overflow-y-auto p-4 space-y-4"
							>
								{/* Basic Info Section */}
								<div className="space-y-3">
									<h3 className="text-sm font-semibold text-[#5D768B] uppercase tracking-wide">
										Basic Information
									</h3>
									<div className="grid grid-cols-2 gap-2">
										<input
											name="brand"
											value={form.brand}
											onChange={handleChange}
											placeholder="Brand (e.g., Toyota)"
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
											required
										/>
										<input
											name="model"
											value={form.model}
											onChange={handleChange}
											placeholder="Model (e.g., Avanza)"
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
											required
										/>
									</div>
									<div className="grid grid-cols-2 gap-3">
										<input
											name="year"
											value={form.year}
											onChange={handleChange}
											placeholder="Year"
											type="number"
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
										/>
										<input
											name="color"
											value={form.color}
											onChange={handleChange}
											placeholder="Color"
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
										/>
									</div>
									<input
										name="plate_number"
										value={form.plate_number}
										onChange={handleChange}
										placeholder="Plate Number (e.g., B 1234 XYZ)"
										className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
										style={{ borderColor: "#E3C9A4" }}
										required
									/>
								</div>

								{/* Specifications Section */}
								<div className="space-y-3">
									<h3 className="text-sm font-semibold text-[#5D768B] uppercase tracking-wide">
										Specifications
									</h3>
									<div className="grid grid-cols-2 gap-3">
										<select
											name="transmission"
											value={form.transmission}
											onChange={handleChange}
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
										>
											<option value="">Select Transmission</option>
											<option value="Manual">Manual</option>
											<option value="Automatic">Automatic</option>
										</select>
										<select
											name="fuel_type"
											value={form.fuel_type}
											onChange={handleChange}
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
										>
											<option value="">Select Fuel Type</option>
											<option value="Premium">Premium</option>
											<option value="Pertalite">Pertalite</option>
											<option value="Pertamax">Pertamax</option>
											<option value="Hybrid">Hybrid</option>
											<option value="Electric">Electric</option>
										</select>
									</div>
									<input
										name="seats"
										value={form.seats}
										onChange={handleChange}
										placeholder="Number of Seats"
										type="number"
										className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
										style={{ borderColor: "#E3C9A4" }}
									/>
								</div>

								{/* Pricing Section */}
								<div className="space-y-3">
									<h3 className="text-sm font-semibold text-[#5D768B] uppercase tracking-wide">
										Pricing
									</h3>
									<div className="grid grid-cols-2 gap-3">
										<div>
											<label className="block text-xs text-[#5D768B]/70 mb-1">
												Price per Day (Rp)
											</label>
											<input
												name="price_per_day"
												value={form.price_per_day}
												onChange={handleChange}
												placeholder="500000"
												type="number"
												className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
												style={{ borderColor: "#E3C9A4" }}
												required
											/>
										</div>
										<div>
											<label className="block text-xs text-[#5D768B]/70 mb-1">
												Price per Hour (Rp)
											</label>
											<input
												name="price_per_hour"
												value={form.price_per_hour}
												onChange={handleChange}
												placeholder="50000"
												type="number"
												className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
												style={{ borderColor: "#E3C9A4" }}
												required
											/>
										</div>
									</div>
									<div>
										<label className="block text-xs text-[#5D768B]/70 mb-1">
											Half-day Threshold (hours)
										</label>
										<input
											name="half_day_threshold_hours"
											value={form.half_day_threshold_hours}
											onChange={handleChange}
											placeholder="12"
											type="number"
											className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#E3C9A4] outline-none transition text-[#5D768B]"
											style={{ borderColor: "#E3C9A4" }}
										/>
									</div>
								</div>

								{/* Images Section */}
								<div className="space-y-3">
									<h3 className="text-sm font-semibold text-[#5D768B] uppercase tracking-wide">
										Images
									</h3>
									<div className="relative">
										<input
											type="file"
											multiple
											accept="image/*"
											onChange={handleImageChange}
											className="hidden"
											id="car-images"
										/>
										<label
											htmlFor="car-images"
											className="flex items-center justify-center gap-2 w-full border-2 border-dashed rounded-lg p-6 cursor-pointer hover:bg-[#F8EFE5] transition"
											style={{ borderColor: "#E3C9A4" }}
										>
											<Upload className="w-5 h-5 text-[#5D768B]" />
											<span className="text-[#5D768B]">
												{images.length > 0
													? `${images.length} file(s) selected`
													: "Click to upload images"}
											</span>
										</label>
									</div>
								</div>

								{/* Modal Footer - Sticky */}
								<div
									className="flex gap-3 pt-6 border-t sticky bottom-0 bg-white"
									style={{ borderColor: "#F2D9C7" }}
								>
									<button
										type="button"
										onClick={() => setShowModal(false)}
										className="flex-1 py-3 rounded-lg border-2 font-semibold hover:bg-[#F8EFE5] transition"
										style={{ borderColor: "#5D768B", color: "#5D768B" }}
									>
										Cancel
									</button>
									<button
										type="submit"
										className="flex-1 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
										style={{ background: "#5D768B", color: "#F8EFE5" }}
									>
										Save Car
									</button>
								</div>
							</form>
						</div>
					</div>
				</>
			)}
		</div>
	);
}

function CarCard({ car, loadCars }) {
	const [index, setIndex] = useState(0);
	const images = car.images || [];

	const nextImage = () => setIndex((prev) => (prev + 1) % images.length);
	const prevImage = () =>
		setIndex((prev) => (prev - 1 + images.length) % images.length);

	const handleDelete = async () => {
		const result = await Swal.fire({
			title: "Delete Car?",
			text: `Are you sure you want to delete ${car.brand} ${car.model}?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#ef4444",
			cancelButtonColor: "#5D768B",
			confirmButtonText: "Yes, delete it!",
			cancelButtonText: "Cancel",
		});

		if (result.isConfirmed) {
			try {
				const res = await fetch(`/api/cars/${car.id}`, { method: "DELETE" });
				const data = await res.json();

				if (data.ok) {
					Swal.fire("Deleted!", "Car has been deleted.", "success");
					loadCars();
				} else {
					Swal.fire("Error", data.error || "Failed to delete car", "error");
				}
			} catch (err) {
				Swal.fire("Error", err.message, "error");
			}
		}
	};

	return (
		<div
			className="rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
			style={{ background: "#FFFFFF" }}
		>
			{/* Image Section with Gradient Overlay */}
			<div className="relative w-full h-64 overflow-hidden group">
				<img
					src={images[index] || "/no-car.png"}
					alt={`${car.model} image`}
					className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
				/>

				{/* Gradient Overlay */}
				<div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>

				{/* Navigation Arrows */}
				{images.length > 1 && (
					<>
						<button
							onClick={prevImage}
							className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
							style={{ background: "rgba(93, 118, 139, 0.8)" }}
						>
							<ChevronLeft className="w-5 h-5" style={{ color: "#F8EFE5" }} />
						</button>
						<button
							onClick={nextImage}
							className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
							style={{ background: "rgba(93, 118, 139, 0.8)" }}
						>
							<ChevronRight className="w-5 h-5" style={{ color: "#F8EFE5" }} />
						</button>
					</>
				)}

				{/* Image Counter Badge */}
				{images.length > 0 && (
					<div
						className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
						style={{ background: "rgba(93, 118, 139, 0.9)", color: "#F8EFE5" }}
					>
						{index + 1} / {images.length}
					</div>
				)}

				{/* Status Badge */}
				<div
					className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
					style={{ background: "rgba(227, 201, 164, 0.95)", color: "#5D768B" }}
				>
					Available
				</div>

				{/* Dots Indicator */}
				{images.length > 1 && (
					<div
						className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 backdrop-blur-sm p-2 rounded-full"
						style={{ background: "rgba(0, 0, 0, 0.3)" }}
					>
						{images.map((_, i) => (
							<button
								key={i}
								onClick={() => setIndex(i)}
								className={`transition-all duration-300 rounded-full ${
									i === index ? "w-6 h-2" : "w-2 h-2"
								}`}
								style={{
									background:
										i === index ? "#E3C9A4" : "rgba(255, 255, 255, 0.5)",
								}}
							></button>
						))}
					</div>
				)}
			</div>

			{/* Content Section */}
			<div className="p-5 space-y-4">
				{/* Car Title */}
				<div>
					<h3 className="text-xl font-bold mb-1" style={{ color: "#5D768B" }}>
						{car.brand} {car.model}
					</h3>
					<div className="flex items-center gap-2">
						<span
							className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
							style={{ background: "#F2D9C7", color: "#5D768B" }}
						>
							{car.year || "2024"}
						</span>
						<span
							className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
							style={{ background: "#F2D9C7", color: "#5D768B" }}
						>
							{car.transmission || "Auto"}
						</span>
						{car.fuel_type && (
							<span
								className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
								style={{ background: "#F2D9C7", color: "#5D768B" }}
							>
								{car.fuel_type}
							</span>
						)}
					</div>
				</div>

				{/* Car Details */}
				<div className="space-y-2">
					<div
						className="flex items-center gap-2 text-sm"
						style={{ color: "#5D768B" }}
					>
						<Hash className="w-4 h-4 opacity-70" />
						<span className="opacity-70">Plate:</span>
						<span className="font-semibold">{car.plate_number}</span>
					</div>
					<div
						className="flex items-center gap-2 text-sm"
						style={{ color: "#5D768B" }}
					>
						<DollarSign className="w-4 h-4 opacity-70" />
						<span className="opacity-70">Price:</span>
						<span className="font-bold text-lg">
							Rp {Number(car.price_per_day).toLocaleString()}
						</span>
						<span className="opacity-70 text-xs">/day</span>
					</div>
				</div>

				{/* Divider */}
				<div className="border-t" style={{ borderColor: "#F2D9C7" }}></div>

				{/* Action Buttons */}
				<div className="grid grid-cols-3 gap-2">
					<button
						className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105"
						style={{ background: "#F2D9C7", color: "#5D768B" }}
					>
						<Eye className="w-4 h-4" />
						View
					</button>
					<button
						className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105"
						style={{ background: "#5D768B", color: "#F8EFE5" }}
					>
						<Edit className="w-4 h-4" />
						Edit
					</button>
					<button
						onClick={handleDelete}
						className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 bg-red-500 text-white"
					>
						<Trash2 className="w-4 h-4" />
						Delete
					</button>
				</div>
			</div>
		</div>
	);
}
