// components/BookingClient.jsx
"use client";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
	Car,
	Calendar,
	User,
	Clock,
	DollarSign,
	MapPin,
	Phone,
	Mail,
	CheckCircle,
	XCircle,
	AlertCircle,
	Search,
} from "lucide-react";

export default function BookingClient() {
	const [activeTab, setActiveTab] = useState("rent"); // 'rent' or 'byrent'
	const [bookings, setBookings] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [showModal, setShowModal] = useState(false);

	useEffect(() => {
		loadBookings();
	}, []);

	const loadBookings = async () => {
		try {
			const res = await fetch("/api/bookings");
			const data = await res.json();
			if (data.ok) {
				setBookings(data.bookings || []);
			}
		} catch (err) {
			console.error("Error loading bookings:", err);
		} finally {
			setLoading(false);
		}
	};

	const rentCarBookings = bookings.filter((b) => b.is_byrent === 0);
	const byRentBookings = bookings.filter((b) => b.is_byrent === 1);

	const currentBookings =
		activeTab === "rent" ? rentCarBookings : byRentBookings;
	const filteredBookings = currentBookings.filter(
		(booking) =>
			booking.user_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			booking.car_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			booking.plate_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			booking.transaction_code
				?.toLowerCase()
				.includes(searchQuery.toLowerCase())
	);

	const getStatusBadge = (status) => {
		const styles = {
			pending: { bg: "#E3C9A4", color: "#5D768B", icon: AlertCircle },
			confirmed: { bg: "#5D768B", color: "#F8EFE5", icon: CheckCircle },
			active: { bg: "#22c55e", color: "#ffffff", icon: CheckCircle },
			completed: { bg: "#C8B39B", color: "#5D768B", icon: CheckCircle },
			cancelled: { bg: "#ef4444", color: "#ffffff", icon: XCircle },
		};
		const style = styles[status] || styles.pending;
		const Icon = style.icon;

		return (
			<span
				className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
				style={{ background: style.bg, color: style.color }}
			>
				<Icon className="w-3.5 h-3.5" />
				{status.charAt(0).toUpperCase() + status.slice(1)}
			</span>
		);
	};

	const [form, setForm] = useState({
		customerName: "",
		email: "",
		startDate: "",
		endDate: "",
		startHour: "",
		endHour: "",
		notes: "",
		rentPrice: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = () => {
		// Simple validation
		if (!form.customerName || !form.email) {
			alert("Please fill in all required fields!");
			return;
		}

		// Call parent handler
		onCreateBooking(form);

		// Reset form & close modal
		setForm({
			customerName: "",
			email: "",
			startDate: "",
			endDate: "",
			startHour: "",
			endHour: "",
			notes: "",
			rentPrice: "",
		});
		setShowModal(false);
	};

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-[#5D768B]">Bookings</h1>
					<p className="mt-2 opacity-70 text-[#5D768B]">
						Manage all rental transactions
					</p>
				</div>
				<button
					className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
					onClick={() => setShowModal(true)}
					style={{ background: "#5D768B", color: "#F8EFE5" }}
				>
					+ New Booking
				</button>
			</div>

			{/* Tabs */}
			<div className="rounded-xl shadow-md bg-white overflow-hidden">
				{/* Tab Headers */}
				<div className="flex border-b" style={{ borderColor: "#F2D9C7" }}>
					<button
						onClick={() => setActiveTab("rent")}
						className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-2 rounded-t-xl ${
							activeTab === "rent"
								? "bg-[#a78359] text-white border-b-4 border-[#a78359]"
								: "hover:bg-[#a78359]/20 text-[#a7835980]"
						}`}
					>
						<Car className="w-5 h-5" />
						Rent Car
						<span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold bg-[#E3C9A4] text-[#a78359]">
							{rentCarBookings.length}
						</span>
					</button>

					<button
						onClick={() => setActiveTab("byrent")}
						className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-2 rounded-t-xl ${
							activeTab === "byrent"
								? "bg-[#a78359] text-white border-b-4 border-[#a78359]"
								: "hover:bg-[#a78359]/20 text-[#a7835980]"
						}`}
					>
						<Calendar className="w-5 h-5" />
						By Rent
						<span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold bg-[#E3C9A4] text-[#a78359]">
							{byRentBookings.length}
						</span>
					</button>
				</div>

				{/* Tab Content */}
				<div className="p-6">
					{activeTab === "rent" ? (
						<RentCarTab
							bookings={filteredBookings}
							loading={loading}
							searchQuery={searchQuery}
							setSearchQuery={setSearchQuery}
							getStatusBadge={getStatusBadge}
						/>
					) : (
						<ByRentTab
							bookings={filteredBookings}
							loading={loading}
							searchQuery={searchQuery}
							setSearchQuery={setSearchQuery}
							getStatusBadge={getStatusBadge}
						/>
					)}
				</div>
			</div>

			{/* Modal */}
			{showModal && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center p-4"
					style={{
						background: "rgba(0, 0, 0, 0.5)",
						backdropFilter: "blur(8px)",
					}}
					onClick={() => setShowModal(false)}
				>
					<div
						className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full"
						onClick={(e) => e.stopPropagation()}
					>
						{/* Modal Header */}
						<div
							className="flex items-center justify-between p-4 border-b-2"
							style={{ borderColor: "#F2D9C7" }}
						>
							<h2 className="text-2xl font-bold text-[#5D768B]">New Booking</h2>
							<button
								onClick={() => setShowModal(false)}
								className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
								style={{ background: "#E3C9A4" }}
							>
								<span className="text-[#5D768B] font-bold text-2xl">×</span>
							</button>
						</div>

						{/* Modal Body - SCROLLABLE */}
						<div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Customer Name
									</label>
									<input
										type="text"
										name="customerName"
										value={form.customerName}
										onChange={handleChange}
										placeholder="Enter customer name"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>

								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Email
									</label>
									<input
										type="email"
										name="email"
										value={form.email}
										onChange={handleChange}
										placeholder="Enter email"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Phone Number
									</label>
									<input
										type="text"
										name="phoneNumber"
										value={form.phoneNumber}
										onChange={handleChange}
										placeholder="Phone Number"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>

								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Address
									</label>
									<input
										type="text"
										name="address"
										value={form.address}
										onChange={handleChange}
										placeholder="Address"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										KTP Number
									</label>
									<input
										type="text"
										name="ktpNumber"
										value={form.ktpNumber}
										onChange={handleChange}
										placeholder="KTP Number"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>

								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										SIM Number
									</label>
									<input
										type="text"
										name="simNumber"
										value={form.simNumber}
										onChange={handleChange}
										placeholder="SIM Number"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Start Date
									</label>
									<input
										type="date"
										name="startDate"
										value={form.startDate}
										onChange={handleChange}
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										End Date
									</label>
									<input
										type="date"
										name="endDate"
										value={form.endDate}
										onChange={handleChange}
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Start Hour
									</label>
									<input
										type="time"
										name="startHour"
										value={form.startHour}
										onChange={handleChange}
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										End Hour
									</label>
									<input
										type="time"
										name="endHour"
										value={form.endHour}
										onChange={handleChange}
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div>
								<label className="block text-sm font-semibold text-[#5D768B] mb-2">
									Rent Duration
								</label>
								<input
									type="text"
									name="rentDuration"
									value={form.rentDuration}
									onChange={handleChange}
									placeholder="e.g., 3 days"
									className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
									style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
								/>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Pick A Car
									</label>
									<input
										type="text"
										name="carName"
										value={form.carName}
										onChange={handleChange}
										placeholder="Select a car"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>

								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Car Plat
									</label>
									<input
										type="text"
										name="carPlat"
										value={form.carPlat}
										onChange={handleChange}
										placeholder="Car Plat Number"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Daily Price
									</label>
									<input
										type="text"
										name="dailyPrice"
										value={form.dailyPrice}
										onChange={handleChange}
										placeholder="Daily Price"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>

								<div>
									<label className="block text-sm font-semibold text-[#5D768B] mb-2">
										Half Day Price
									</label>
									<input
										type="text"
										name="halfDayPrice"
										value={form.halfDayPrice}
										onChange={handleChange}
										placeholder="Half Day Price"
										className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
										style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
									/>
								</div>
							</div>

							<div>
								<label className="block text-sm font-semibold text-[#5D768B] mb-2">
									Rent Price
								</label>
								<input
									type="text"
									name="rentPrice"
									value={form.rentPrice}
									onChange={handleChange}
									placeholder="Total Rent Price"
									className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition"
									style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
								/>
							</div>
						</div>

						{/* Modal Footer - FIXED */}
						<div
							className="flex gap-3 p-4 border-t-2"
							style={{ borderColor: "#F2D9C7" }}
						>
							<button
								onClick={() => setShowModal(false)}
								className="flex-1 px-4 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
								style={{ background: "#E3C9A4", color: "#5D768B" }}
							>
								Cancel
							</button>
							<button
								className="flex-1 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
								style={{ background: "#5D768B", color: "#F8EFE5" }}
							>
								Create Booking
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

// Rent Car Tab - List View
function RentCarTab({
	bookings,
	loading,
	searchQuery,
	setSearchQuery,
	getStatusBadge,
}) {
	return (
		<div className="space-y-4">
			{/* Search */}
			<div className="relative max-w-md">
				<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D768B] opacity-50" />
				<input
					type="text"
					placeholder="Search by customer, car, plate, or code..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="w-full pl-10 pr-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition text-sm"
					style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
				/>
			</div>

			{/* Bookings List */}
			{loading ? (
				<div className="text-center py-16">
					<div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#E3C9A4] border-t-[#5D768B]"></div>
					<p className="text-[#5D768B]/70 mt-4">Loading bookings...</p>
				</div>
			) : bookings.length === 0 ? (
				<div className="text-center py-16">
					<div className="text-6xl mb-4">📅</div>
					<p className="text-xl font-semibold text-[#5D768B] mb-2">
						{searchQuery ? "No bookings found" : "No bookings yet"}
					</p>
					<p className="text-[#5D768B]/70">
						{searchQuery
							? "Try adjusting your search"
							: "Create your first booking to get started"}
					</p>
				</div>
			) : (
				<div className="grid gap-4">
					{bookings.map((booking) => (
						<div
							key={booking.id_transaction}
							className="rounded-xl p-6 border-2 transition-all duration-300 hover:shadow-lg hover:scale-[1.01]"
							style={{ borderColor: "#F2D9C7", background: "#FFFFFF" }}
						>
							<div className="flex items-start justify-between mb-4">
								<div className="flex items-center gap-4">
									<div
										className="w-16 h-16 rounded-lg flex items-center justify-center text-3xl"
										style={{ background: "#F2D9C7" }}
									>
										🚗
									</div>
									<div>
										<h3 className="text-lg font-bold text-[#5D768B]">
											{booking.car_name || "Car Name"}
										</h3>
										<p className="text-sm text-[#5D768B]/70">
											{booking.plate_number || "No Plate"}
										</p>
										<p className="text-xs text-[#5D768B]/50 mt-1">
											Code: {booking.transaction_code}
										</p>
									</div>
								</div>
								{getStatusBadge(booking.status || "pending")}
							</div>

							<div className="grid md:grid-cols-2 gap-4">
								<div className="space-y-2">
									<div className="flex items-center gap-2 text-sm text-[#5D768B]">
										<User className="w-4 h-4 opacity-70" />
										<span className="font-semibold">
											{booking.user_name || "Customer Name"}
										</span>
									</div>
									<div className="flex items-center gap-2 text-sm text-[#5D768B]">
										<Mail className="w-4 h-4 opacity-70" />
										<span>{booking.user_email || "email@example.com"}</span>
									</div>
								</div>

								<div className="space-y-2">
									<div className="flex items-center gap-2 text-sm text-[#5D768B]">
										<Calendar className="w-4 h-4 opacity-70" />
										<span>
											{new Date(booking.start_date).toLocaleDateString("id-ID")}{" "}
											- {new Date(booking.end_date).toLocaleDateString("id-ID")}
										</span>
									</div>
									<div className="flex items-center gap-2 text-sm text-[#5D768B]">
										<Clock className="w-4 h-4 opacity-70" />
										<span>
											{booking.start_hour} - {booking.end_hour}
										</span>
									</div>
									<div className="flex items-center gap-2 text-sm text-[#5D768B]">
										<DollarSign className="w-4 h-4 opacity-70" />
										<span className="font-bold text-base">
											Rp{" "}
											{Number(booking.daily_price || 0).toLocaleString("id-ID")}
										</span>
										<span className="text-xs opacity-70">/day</span>
									</div>
								</div>
							</div>

							{booking.notes && (
								<div
									className="mt-3 p-3 rounded-lg text-sm"
									style={{ background: "#F8EFE5" }}
								>
									<span className="text-[#5D768B]/70">Notes: </span>
									<span className="text-[#5D768B]">{booking.notes}</span>
								</div>
							)}

							<div
								className="flex gap-2 mt-4 pt-4 border-t"
								style={{ borderColor: "#F2D9C7" }}
							>
								<button
									className="flex-1 px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
									style={{ background: "#5D768B", color: "#F8EFE5" }}
								>
									View Details
								</button>
								<button
									className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
									style={{ background: "#E3C9A4", color: "#5D768B" }}
								>
									Edit
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}

// By Rent Tab - Calendar/Timeline View
function ByRentTab({
	bookings,
	loading,
	searchQuery,
	setSearchQuery,
	getStatusBadge,
}) {
	const [selectedDate, setSelectedDate] = useState(
		new Date().toISOString().split("T")[0]
	);

	// Group bookings by date
	const bookingsByDate = bookings.reduce((acc, booking) => {
		const date = new Date(booking.start_date).toISOString().split("T")[0];
		if (!acc[date]) acc[date] = [];
		acc[date].push(booking);
		return acc;
	}, {});

	const dates = Object.keys(bookingsByDate).sort();

	return (
		<div className="space-y-4">
			{/* Search */}
			<div className="flex gap-4">
				<div className="relative flex-1">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D768B] opacity-50" />
					<input
						type="text"
						placeholder="Search bookings..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="w-full pl-10 pr-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition text-sm"
						style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
					/>
				</div>
				<input
					type="date"
					value={selectedDate}
					onChange={(e) => setSelectedDate(e.target.value)}
					className="px-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition text-sm"
					style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
				/>
			</div>

			{/* Timeline View */}
			{loading ? (
				<div className="text-center py-16">
					<div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#E3C9A4] border-t-[#5D768B]"></div>
					<p className="text-[#5D768B]/70 mt-4">Loading bookings...</p>
				</div>
			) : dates.length === 0 ? (
				<div className="text-center py-16">
					<div className="text-6xl mb-4">📆</div>
					<p className="text-xl font-semibold text-[#5D768B] mb-2">
						No rental dates yet
					</p>
					<p className="text-[#5D768B]/70">
						By rent bookings will appear here organized by date
					</p>
				</div>
			) : (
				<div className="space-y-6">
					{dates.map((date) => (
						<div key={date}>
							<div className="flex items-center gap-3 mb-3">
								<div
									className="px-4 py-2 rounded-lg font-bold"
									style={{ background: "#5D768B", color: "#F8EFE5" }}
								>
									{new Date(date).toLocaleDateString("id-ID", {
										weekday: "short",
										day: "numeric",
										month: "short",
										year: "numeric",
									})}
								</div>
								<div
									className="flex-1 h-px"
									style={{ background: "#E3C9A4" }}
								></div>
								<span className="text-sm font-semibold text-[#5D768B]">
									{bookingsByDate[date].length} booking(s)
								</span>
							</div>

							<div className="grid gap-3 ml-4">
								{bookingsByDate[date].map((booking) => (
									<div
										key={booking.id_transaction}
										className="rounded-lg p-4 border-l-4 transition-all duration-300 hover:shadow-md"
										style={{
											borderColor: "#5D768B",
											background: "#F8EFE5",
										}}
									>
										<div className="flex items-start justify-between">
											<div className="flex-1">
												<div className="flex items-center gap-2 mb-2">
													<h4 className="font-bold text-[#5D768B]">
														{booking.car_by_rent || "By Rent Car"}
													</h4>
													{getStatusBadge(
														booking.status_by_rent ||
															booking.status ||
															"pending"
													)}
												</div>
												<div className="grid md:grid-cols-2 gap-2 text-sm text-[#5D768B]">
													<div className="flex items-center gap-2">
														<User className="w-3.5 h-3.5 opacity-70" />
														<span>{booking.user_name}</span>
													</div>
													<div className="flex items-center gap-2">
														<Clock className="w-3.5 h-3.5 opacity-70" />
														<span>
															{booking.start_hour} - {booking.end_hour}
														</span>
													</div>
												</div>
												<p className="text-xs text-[#5D768B]/60 mt-2">
													Code: {booking.transaction_code}
												</p>
											</div>
											<div className="text-right">
												<p className="text-xs text-[#5D768B]/70 mb-1">
													Total Cost
												</p>
												<p className="text-lg font-bold text-[#5D768B]">
													Rp{" "}
													{Number(
														booking.cost_by_rent || booking.price_by_rent || 0
													).toLocaleString("id-ID")}
												</p>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
