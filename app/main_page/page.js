// app/user/page.js
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import LogoutButton from "@/components/LogoutButton";

export default async function UserPage() {
	const session = await getServerSession(authOptions);

	// If not logged in, redirect to home
	if (!session) redirect("/");

	// If user is admin, redirect to dashboard
	if (session.user.role === "admin") redirect("/dashboard");

	const { name, email, profile_picture } = session.user;

	return (
		<div className="p-10 space-y-4">
			<h1 className="text-2xl font-bold">Welcome, {name}</h1>
			<p>Email: {email}</p>
			<img
				src={profile_picture}
				alt={name}
				className="w-20 h-20 rounded-full object-cover border"
			/>
			<LogoutButton />
		</div>
	);
}
