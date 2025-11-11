// app/api/customers/route.js
import { turso } from "@/lib/turso";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const result = await turso.execute(`
			SELECT 
				u.id,
				u.name,
				u.email,
				u.profile_picture,
				d.phone_number,
				d.address,
				d.ktp_number,
				d.sim_number,
				d.created_at
			FROM tbl_users u
			LEFT JOIN tbl_user_details d ON u.id = d.user_id
			WHERE u.role = 'user'
			ORDER BY u.created_at DESC
		`);

		const customers = result.rows;
		return NextResponse.json({ ok: true, customers });
	} catch (err) {
		console.error("❌ Error fetching customers:", err);
		return NextResponse.json({ ok: false, error: err.message });
	}
}
