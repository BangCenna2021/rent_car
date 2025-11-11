// components/CustomerClient.jsx
"use client";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
	Search,
	ChevronLeft,
	ChevronRight,
	ChevronsLeft,
	ChevronsRight,
	User,
	Mail,
	Phone,
	MapPin,
	CreditCard,
	FileText,
} from "lucide-react";

export default function CustomerClient() {
	const [customers, setCustomers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [itemsPerPage, setItemsPerPage] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		loadCustomers();
	}, []);

	const loadCustomers = async () => {
		try {
			Swal.fire({
				title: "Please Wait",
				text: "Fetching customer data...",
				allowOutsideClick: false,
				didOpen: () => Swal.showLoading(),
			});
			const res = await fetch("/api/customers");
			const data = await res.json();
			Swal.close();
			if (data.ok) {
				setCustomers(data.customers);
			} else {
				Swal.fire("Error", data.error || "Failed to load customers.", "error");
			}
		} catch (err) {
			Swal.fire("Error", err.message, "error");
		} finally {
			setLoading(false);
		}
	};

	// Filter customers based on search
	const filteredCustomers = customers.filter(
		(customer) =>
			customer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			customer.phone_number?.includes(searchQuery) ||
			customer.ktp_number?.includes(searchQuery)
	);

	// Pagination calculations
	const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

	// Pagination handlers
	const goToFirstPage = () => setCurrentPage(1);
	const goToPreviousPage = () =>
		setCurrentPage((prev) => Math.max(prev - 1, 1));
	const goToNextPage = () =>
		setCurrentPage((prev) => Math.min(prev + 1, totalPages));
	const goToLastPage = () => setCurrentPage(totalPages);

	// Reset to page 1 when search or items per page changes
	useEffect(() => {
		setCurrentPage(1);
	}, [searchQuery, itemsPerPage]);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-[#5D768B]">Customers</h1>
					<p className="mt-2 opacity-70 text-[#5D768B]">
						Manage your customer database
					</p>
				</div>
				<button
					className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
					style={{ background: "#5D768B", color: "#F8EFE5" }}
				>
					+ Add Customer
				</button>
			</div>

			{/* Table Controls */}
			<div className="rounded-xl p-4 shadow-md bg-white">
				<div className="flex items-center justify-between gap-4 mb-4">
					{/* Show entries dropdown */}
					<div className="flex items-center gap-2">
						<span className="text-sm text-[#5D768B]">Show</span>
						<select
							value={itemsPerPage}
							onChange={(e) => setItemsPerPage(Number(e.target.value))}
							className="px-3 py-2 rounded-lg border-2 outline-none focus:ring-2 transition text-sm font-medium"
							style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
						>
							<option value={5}>5</option>
							<option value={10}>10</option>
							<option value={25}>25</option>
							<option value={50}>50</option>
							<option value={100}>100</option>
						</select>
						<span className="text-sm text-[#5D768B]">entries</span>
					</div>

					{/* Search */}
					<div className="relative">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5D768B] opacity-50" />
						<input
							type="text"
							placeholder="Search customers..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-10 pr-4 py-2 rounded-lg border-2 outline-none focus:ring-2 transition text-sm w-64"
							style={{ borderColor: "#E3C9A4", color: "#5D768B" }}
						/>
					</div>
				</div>

				{/* Customer Table */}
				<div className="overflow-x-auto">
					{loading ? (
						<div className="text-center py-16">
							<div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#E3C9A4] border-t-[#5D768B]"></div>
							<p className="text-[#5D768B]/70 mt-4">Loading customers...</p>
						</div>
					) : currentCustomers.length === 0 ? (
						<div className="text-center py-16">
							<div className="text-6xl mb-4">👥</div>
							<p className="text-xl font-semibold text-[#5D768B] mb-2">
								{searchQuery ? "No customers found" : "No customers yet"}
							</p>
							<p className="text-[#5D768B]/70">
								{searchQuery
									? "Try adjusting your search"
									: "Add your first customer to get started"}
							</p>
						</div>
					) : (
						<table className="min-w-full text-sm text-left text-[#5D768B]">
							<thead className="border-b-2" style={{ borderColor: "#E3C9A4" }}>
								<tr>
									<th className="py-4 px-4 font-bold text-[#5D768B]">#</th>
									<th className="py-4 px-4 font-bold text-[#5D768B]">
										Customer
									</th>
									<th className="py-4 px-4 font-bold text-[#5D768B]">
										Contact
									</th>
									<th className="py-4 px-4 font-bold text-[#5D768B]">
										Address
									</th>
									<th className="py-4 px-4 font-bold text-[#5D768B]">
										Documents
									</th>
									<th className="py-4 px-4 font-bold text-[#5D768B] text-right">
										Joined
									</th>
								</tr>
							</thead>
							<tbody>
								{currentCustomers.map((c, i) => (
									<tr
										key={c.id}
										className="border-b transition-colors hover:bg-[#F8EFE5]/50"
										style={{ borderColor: "#F2D9C7" }}
									>
										<td className="py-4 px-4 font-medium">
											{startIndex + i + 1}
										</td>
										<td className="py-4 px-4">
											<div className="flex items-center gap-3">
												<img
													src={c.profile_picture || "/no-avatar.png"}
													alt={c.name}
													className="w-12 h-12 rounded-full object-cover border-2"
													style={{ borderColor: "#E3C9A4" }}
												/>
												<div>
													<p className="font-semibold text-[#5D768B]">
														{c.name}
													</p>
												</div>
											</div>
										</td>
										<td className="py-4 px-4">
											<div className="space-y-1">
												<div className="flex items-center gap-2">
													<Mail className="w-3.5 h-3.5 text-[#5D768B]/50" />
													<span className="text-sm">{c.email}</span>
												</div>
												{c.phone_number && (
													<div className="flex items-center gap-2">
														<Phone className="w-3.5 h-3.5 text-[#5D768B]/50" />
														<span className="text-sm">{c.phone_number}</span>
													</div>
												)}
											</div>
										</td>
										<td className="py-4 px-4">
											<div className="flex items-start gap-2 max-w-xs">
												<MapPin className="w-3.5 h-3.5 text-[#5D768B]/50 mt-0.5 shrink-0" />
												<span className="text-sm line-clamp-2">
													{c.address || "-"}
												</span>
											</div>
										</td>
										<td className="py-4 px-4">
											<div className="space-y-1">
												{c.ktp_number && (
													<div className="flex items-center gap-2">
														<CreditCard className="w-3.5 h-3.5 text-[#5D768B]/50" />
														<span
															className="text-xs font-mono px-2 py-0.5 rounded"
															style={{ background: "#F2D9C7" }}
														>
															KTP: {c.ktp_number}
														</span>
													</div>
												)}
												{c.sim_number && (
													<div className="flex items-center gap-2">
														<FileText className="w-3.5 h-3.5 text-[#5D768B]/50" />
														<span
															className="text-xs font-mono px-2 py-0.5 rounded"
															style={{ background: "#F2D9C7" }}
														>
															SIM: {c.sim_number}
														</span>
													</div>
												)}
											</div>
										</td>
										<td className="py-4 px-4 text-right">
											<span className="text-sm font-medium">
												{new Date(c.created_at).toLocaleDateString("id-ID", {
													day: "numeric",
													month: "short",
													year: "numeric",
												})}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					)}
				</div>

				{/* Table Footer - Showing info & Pagination */}
				{!loading && currentCustomers.length > 0 && (
					<div
						className="flex items-center justify-between mt-4 pt-4 border-t"
						style={{ borderColor: "#F2D9C7" }}
					>
						{/* Showing info */}
						<div className="text-sm text-[#5D768B]">
							Showing <span className="font-semibold">{startIndex + 1}</span> to{" "}
							<span className="font-semibold">
								{Math.min(endIndex, filteredCustomers.length)}
							</span>{" "}
							of{" "}
							<span className="font-semibold">{filteredCustomers.length}</span>{" "}
							entries
							{searchQuery && (
								<span className="ml-2 text-[#5D768B]/70">
									(filtered from {customers.length} total)
								</span>
							)}
						</div>

						{/* Pagination */}
						<div className="flex items-center gap-2">
							<button
								onClick={goToFirstPage}
								disabled={currentPage === 1}
								className="p-2 rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
								style={{
									background: currentPage === 1 ? "#F2D9C7" : "#5D768B",
									color: currentPage === 1 ? "#5D768B" : "#F8EFE5",
								}}
							>
								<ChevronsLeft className="w-4 h-4" />
							</button>

							<button
								onClick={goToPreviousPage}
								disabled={currentPage === 1}
								className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
								style={{
									background: currentPage === 1 ? "#F2D9C7" : "#5D768B",
									color: currentPage === 1 ? "#5D768B" : "#F8EFE5",
								}}
							>
								<ChevronLeft className="w-4 h-4" />
								Previous
							</button>

							<div
								className="px-4 py-2 rounded-lg font-semibold"
								style={{ background: "#E3C9A4", color: "#5D768B" }}
							>
								{currentPage} / {totalPages}
							</div>

							<button
								onClick={goToNextPage}
								disabled={currentPage === totalPages}
								className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
								style={{
									background:
										currentPage === totalPages ? "#F2D9C7" : "#5D768B",
									color: currentPage === totalPages ? "#5D768B" : "#F8EFE5",
								}}
							>
								Next
								<ChevronRight className="w-4 h-4" />
							</button>

							<button
								onClick={goToLastPage}
								disabled={currentPage === totalPages}
								className="p-2 rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
								style={{
									background:
										currentPage === totalPages ? "#F2D9C7" : "#5D768B",
									color: currentPage === totalPages ? "#5D768B" : "#F8EFE5",
								}}
							>
								<ChevronsRight className="w-4 h-4" />
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
