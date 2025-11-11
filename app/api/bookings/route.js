// app/api/booking/route.js
import { turso } from "@/lib/turso";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const result = await turso.execute(`
      SELECT 
        t.id_transaction,
        t.transaction_code,
        t.id_user,
        u.name AS user_name,
        u.email AS user_email,
        t.id_car,
        c.car_name,
        c.plate_number,
        t.start_date,
        t.end_date,
        t.start_hour,
        t.end_hour,
        t.daily_price,
        t.half_day_price,
        t.date_car_back,
        t.time_car_back,
        t.pic_1,
        t.pic_2,
        t.pic_3,
        t.pic_4,
        t.pic_5,
        t.status,
        t.is_byrent,
        t.car_by_rent,
        t.price_by_rent,
        t.cost_by_rent,
        t.status_by_rent,
        t.notes,
        t.created_at
      FROM tbl_transaction t
      LEFT JOIN tbl_users u ON t.id_user = u.id
      LEFT JOIN tbl_cars c ON t.id_car = c.id_car
      ORDER BY t.created_at DESC
    `);

		const bookings = result.rows;
		return NextResponse.json({ ok: true, bookings });
	} catch (err) {
		console.error("❌ Error fetching bookings:", err);
		return NextResponse.json({ ok: false, error: err.message });
	}
}
