// app/customers/page.js
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DashboardLayout from "@/components/DashboardLayout";
import CustomerClient from "@/components/CustomerClient";

export default async function CustomersPage() {
	const session = await getServerSession(authOptions);
	if (!session) redirect("/login");

	const { name, email, profile_picture } = session.user;
	const userData = { name, email, profile_picture };

	return (
		<DashboardLayout user={userData}>
			<CustomerClient />
		</DashboardLayout>
	);
}
