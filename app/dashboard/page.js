// app/dashboard/page.js
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DashboardLayout from "@/components/DashboardLayout";

export default async function DashboardPage() {
	const session = await getServerSession(authOptions);

	// If not logged in, redirect to login
	if (!session) redirect("/login");

	// If user is not admin, redirect to user page
	if (session.user.role !== "admin") redirect("/main_page");

	const { name, email, profile_picture } = session.user;

	// Extract only plain data to pass to Client Component
	const userData = {
		name: name,
		email: email,
		profile_picture: profile_picture,
	};

	return (
		<DashboardLayout user={userData}>
			{/* Main Content Area */}
			<div className="space-y-6">
				{/* Welcome Section */}
				<div
					className="rounded-2xl p-6 shadow-lg"
					style={{ background: "#F2D9C7" }}
				>
					<h1 className="text-3xl font-bold mb-2" style={{ color: "#5D768B" }}>
						Welcome back, {name}! 👋
					</h1>
					<p className="opacity-80" style={{ color: "#5D768B" }}>
						Here's what's happening with your car rental business today.
					</p>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{[
						{
							label: "Total Bookings",
							value: "284",
							icon: "📅",
							change: "+12%",
						},
						{ label: "Active Rentals", value: "45", icon: "🚗", change: "+8%" },
						{ label: "Revenue", value: "$12,450", icon: "💰", change: "+23%" },
						{
							label: "Available Cars",
							value: "167",
							icon: "✅",
							change: "-5%",
						},
					].map((stat, i) => (
						<div
							key={i}
							className="rounded-xl p-6 shadow-md transition-all duration-300 hover:scale-105"
							style={{ background: "#FFFFFF" }}
						>
							<div className="flex items-center justify-between mb-3">
								<span className="text-3xl">{stat.icon}</span>
								<span
									className={`text-sm font-semibold px-2 py-1 rounded-full ${
										stat.change.startsWith("+")
											? "bg-green-100 text-green-600"
											: "bg-red-100 text-red-600"
									}`}
								>
									{stat.change}
								</span>
							</div>
							<h3
								className="text-3xl font-bold mb-1"
								style={{ color: "#5D768B" }}
							>
								{stat.value}
							</h3>
							<p className="text-sm opacity-70" style={{ color: "#5D768B" }}>
								{stat.label}
							</p>
						</div>
					))}
				</div>

				{/* Recent Activity & Quick Actions */}
				<div className="grid lg:grid-cols-2 gap-6">
					{/* Recent Bookings */}
					<div
						className="rounded-xl p-6 shadow-md"
						style={{ background: "#FFFFFF" }}
					>
						<h2 className="text-xl font-bold mb-4" style={{ color: "#5D768B" }}>
							Recent Bookings
						</h2>
						<div className="space-y-3">
							{[
								{
									customer: "John Doe",
									car: "Tesla Model 3",
									date: "Today, 10:30 AM",
									status: "Confirmed",
								},
								{
									customer: "Jane Smith",
									car: "BMW X5",
									date: "Today, 09:15 AM",
									status: "Pending",
								},
								{
									customer: "Mike Wilson",
									car: "Mercedes C-Class",
									date: "Yesterday",
									status: "Completed",
								},
							].map((booking, i) => (
								<div
									key={i}
									className="flex items-center justify-between p-3 rounded-lg transition-colors hover:opacity-80"
									style={{ background: "#F8EFE5" }}
								>
									<div className="flex-1">
										<p className="font-semibold" style={{ color: "#5D768B" }}>
											{booking.customer}
										</p>
										<p
											className="text-sm opacity-70"
											style={{ color: "#5D768B" }}
										>
											{booking.car} • {booking.date}
										</p>
									</div>
									<span
										className="px-3 py-1 rounded-full text-xs font-semibold"
										style={{
											background:
												booking.status === "Confirmed"
													? "#C8B39B"
													: booking.status === "Pending"
													? "#E3C9A4"
													: "#5D768B",
											color:
												booking.status === "Completed" ? "#F8EFE5" : "#5D768B",
										}}
									>
										{booking.status}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Quick Actions */}
					<div
						className="rounded-xl p-6 shadow-md"
						style={{ background: "#FFFFFF" }}
					>
						<h2 className="text-xl font-bold mb-4" style={{ color: "#5D768B" }}>
							Quick Actions
						</h2>
						<div className="grid grid-cols-2 gap-3">
							{[
								{ label: "Add New Car", icon: "➕" },
								{ label: "View Reports", icon: "📊" },
								{ label: "Manage Users", icon: "👥" },
								{ label: "Settings", icon: "⚙️" },
							].map((action, i) => (
								<button
									key={i}
									className="flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-300 hover:scale-105"
									style={{ background: "#F2D9C7" }}
								>
									<span className="text-2xl mb-2">{action.icon}</span>
									<span
										className="text-sm font-semibold"
										style={{ color: "#5D768B" }}
									>
										{action.label}
									</span>
								</button>
							))}
						</div>
					</div>
				</div>

				{/* Chart Section */}
				<div
					className="rounded-xl p-6 shadow-md"
					style={{ background: "#FFFFFF" }}
				>
					<h2 className="text-xl font-bold mb-4" style={{ color: "#5D768B" }}>
						Revenue Overview
					</h2>
					<div className="h-64 flex items-end justify-around gap-2">
						{[65, 80, 45, 90, 70, 85, 95].map((height, i) => (
							<div key={i} className="flex-1 flex flex-col items-center">
								<div
									className="w-full rounded-t-lg transition-all duration-300 hover:opacity-80"
									style={{
										background: "#5D768B",
										height: `${height}%`,
									}}
								></div>
								<span
									className="text-xs mt-2 opacity-70"
									style={{ color: "#5D768B" }}
								>
									{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</DashboardLayout>
	);
}
