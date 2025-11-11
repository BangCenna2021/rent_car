// app/settings/page.js
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DashboardLayout from "@/components/DashboardLayout";

export default async function SettingsPage() {
	const session = await getServerSession(authOptions);
	if (!session) redirect("/login");

	const { name, email, profile_picture } = session.user;
	const userData = {
		name: name,
		email: email,
		profile_picture: profile_picture,
	};

	return (
		<DashboardLayout user={userData}>
			<div className="space-y-6">
				{/* Page Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-3xl font-bold" style={{ color: "#5D768B" }}>
							Settings
						</h1>
						<p className="mt-2 opacity-70" style={{ color: "#5D768B" }}>
							Configure your application settings
						</p>
					</div>
					<button
						className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
						style={{ background: "#5D768B", color: "#F8EFE5" }}
					>
						Save Changes
					</button>
				</div>

				{/* Simple Content */}
				<div
					className="rounded-xl p-8 shadow-md text-center"
					style={{ background: "#FFFFFF" }}
				>
					<div className="text-6xl mb-4">⚙️</div>
					<h2 className="text-2xl font-bold mb-2" style={{ color: "#5D768B" }}>
						Settings Page
					</h2>
					<p className="opacity-70" style={{ color: "#5D768B" }}>
						This page will show application settings. Coming soon!
					</p>
				</div>
			</div>
		</DashboardLayout>
	);
}
