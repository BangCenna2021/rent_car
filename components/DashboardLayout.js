"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
	LayoutDashboard,
	Car,
	Calendar,
	Users,
	Settings,
	BarChart3,
	Menu,
	X,
	Bell,
	Search,
	ChevronDown,
} from "lucide-react";
import LogoutButton from "./LogoutButton";

export default function DashboardLayout({ children, user }) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const pathname = usePathname();

	const menuItems = [
		{
			id: "dashboard",
			label: "Dashboard",
			icon: LayoutDashboard,
			href: "/dashboard",
		},
		{ id: "cars", label: "Cars", icon: Car, href: "/cars" },
		{ id: "bookings", label: "Bookings", icon: Calendar, href: "/bookings" },
		{ id: "customers", label: "Customers", icon: Users, href: "/customers" },
		{
			id: "analytics",
			label: "Analytics",
			icon: BarChart3,
			href: "/analytics",
		},
		{ id: "settings", label: "Settings", icon: Settings, href: "/settings" },
	];

	return (
		<div className="min-h-screen" style={{ background: "#F8EFE5" }}>
			{/* Sidebar - Desktop */}
			<aside
				className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col"
				style={{ background: "#5D768B" }}
			>
				<div className="flex flex-col flex-1 min-h-0">
					{/* Logo */}
					<div
						className="flex items-center h-20 px-6 border-b"
						style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
					>
						<Car className="w-8 h-8 mr-3" style={{ color: "#F2D9C7" }} />
						<span className="text-2xl font-bold" style={{ color: "#F8EFE5" }}>
							DriveEasy
						</span>
					</div>

					{/* Navigation */}
					<nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
						{menuItems.map((item) => {
							const Icon = item.icon;
							const isActive = pathname === item.href;
							return (
								<Link
									key={item.id}
									href={item.href}
									className="w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
									style={{
										background: isActive ? "#E3C9A4" : "transparent",
										color: isActive ? "#5D768B" : "#F8EFE5",
									}}
								>
									<Icon className="w-5 h-5 mr-3" />
									<span className="font-medium">{item.label}</span>
								</Link>
							);
						})}
					</nav>

					{/* User Profile in Sidebar */}
					<div
						className="p-4 border-t"
						style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
					>
						<div className="flex items-center mb-3">
							<img
								src={user.profile_picture}
								alt={user.name}
								className="w-10 h-10 rounded-full object-cover border-2"
								style={{ borderColor: "#E3C9A4" }}
							/>
							<div className="ml-3 flex-1 min-w-0">
								<p
									className="text-sm font-semibold truncate"
									style={{ color: "#F8EFE5" }}
								>
									{user.name}
								</p>
								<p className="text-xs truncate" style={{ color: "#C8B39B" }}>
									{user.email}
								</p>
							</div>
						</div>
						<LogoutButton />
					</div>
				</div>
			</aside>

			{/* Mobile Sidebar */}
			{sidebarOpen && (
				<div className="lg:hidden fixed inset-0 z-50 flex">
					{/* Backdrop */}
					<div
						className="fixed inset-0 bg-black/20 backdrop-blur-sm"
						onClick={() => setSidebarOpen(false)}
					></div>

					{/* Sidebar Content */}
					<aside
						className="relative flex-1 flex flex-col max-w-xs w-full"
						style={{ background: "#5D768B" }}
					>
						<div className="absolute top-0 right-0 -mr-12 pt-4">
							<button
								onClick={() => setSidebarOpen(false)}
								className="ml-1 flex items-center justify-center h-10 w-10 rounded-full"
								style={{ background: "#5D768B" }}
							>
								<X className="h-6 w-6" style={{ color: "#F8EFE5" }} />
							</button>
						</div>

						{/* Logo */}
						<div
							className="flex items-center h-20 px-6 border-b"
							style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
						>
							<Car className="w-8 h-8 mr-3" style={{ color: "#F2D9C7" }} />
							<span className="text-2xl font-bold" style={{ color: "#F8EFE5" }}>
								DriveEasy
							</span>
						</div>

						{/* Navigation */}
						<nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
							{menuItems.map((item) => {
								const Icon = item.icon;
								const isActive = pathname === item.href;
								return (
									<Link
										key={item.id}
										href={item.href}
										onClick={() => setSidebarOpen(false)}
										className="w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200"
										style={{
											background: isActive ? "#E3C9A4" : "transparent",
											color: isActive ? "#5D768B" : "#F8EFE5",
										}}
									>
										<Icon className="w-5 h-5 mr-3" />
										<span className="font-medium">{item.label}</span>
									</Link>
								);
							})}
						</nav>

						{/* User Profile */}
						<div
							className="p-4 border-t"
							style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
						>
							<div className="flex items-center mb-1">
								<img
									src={user.profile_picture}
									alt={user.name}
									className="w-10 h-10 rounded-full object-cover border-2"
									style={{ borderColor: "#E3C9A4" }}
								/>
								<div className="ml-3 flex-1 min-w-0">
									<p
										className="text-sm font-semibold truncate"
										style={{ color: "#F8EFE5" }}
									>
										{user.name}
									</p>
									<p className="text-xs truncate" style={{ color: "#C8B39B" }}>
										{user.email}
									</p>
								</div>
							</div>
							<LogoutButton />
						</div>
					</aside>
				</div>
			)}

			{/* Main Content Area */}
			<div className="lg:pl-64 flex flex-col flex-1">
				{/* Top Bar */}
				<header
					className="sticky top-0 z-40 flex h-20 items-center gap-x-4 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8"
					style={{ background: "#FFFFFF" }}
				>
					{/* Mobile menu button */}
					<button
						type="button"
						className="lg:hidden p-2.5 rounded-md"
						onClick={() => setSidebarOpen(true)}
						style={{ color: "#5D768B" }}
					>
						<Menu className="h-6 w-6" />
					</button>

					{/* Search Bar */}
					<div className="flex flex-1 gap-x-4 lg:gap-x-6">
						<div className="relative flex flex-1 max-w-2xl"></div>
					</div>

					{/* Right side items */}
					<div className="flex items-center gap-x-4 lg:gap-x-6">
						{/* Notifications */}
						<button
							className="relative p-2 rounded-full transition-all duration-200 hover:scale-110"
							style={{ background: "#F8EFE5" }}
						>
							<Bell className="h-5 w-5" style={{ color: "#5D768B" }} />
							<span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
						</button>

						{/* User Menu - Desktop Only */}
						<div
							className="hidden lg:flex items-center gap-x-2 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105"
							style={{ background: "#F8EFE5" }}
						>
							<img
								src={user.profile_picture}
								alt={user.name}
								className="h-8 w-8 rounded-full object-cover"
							/>
							<span
								className="text-sm font-semibold"
								style={{ color: "#5D768B" }}
							>
								{user.name.split(" ")[0]}
							</span>
							<ChevronDown className="h-4 w-4" style={{ color: "#5D768B" }} />
						</div>
					</div>
				</header>

				{/* Page Content */}
				<main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
			</div>
		</div>
	);
}
