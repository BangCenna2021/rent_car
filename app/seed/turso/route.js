// app/seed/turso/route.js
import { turso } from "@/lib/turso";

export async function GET() {
	try {
		// 👤 Users table
		// await turso.execute(`
		// 	CREATE TABLE IF NOT EXISTS tbl_users (
		// 		id INTEGER PRIMARY KEY AUTOINCREMENT,
		// 		google_id TEXT UNIQUE,
		// 		name TEXT NOT NULL,
		// 		email TEXT UNIQUE NOT NULL,
		// 		profile_picture TEXT,
		// 		role TEXT DEFAULT 'user',
		// 		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
		// 	);
		// `);

		// 🚗 Cars table
		// await turso.execute(`
		// 	CREATE TABLE IF NOT EXISTS tbl_cars (
		// 		id INTEGER PRIMARY KEY AUTOINCREMENT,
		// 		brand TEXT NOT NULL,
		// 		model TEXT NOT NULL,
		// 		year INTEGER,
		// 		plate_number TEXT UNIQUE NOT NULL,
		// 		transmission TEXT CHECK(transmission IN ('manual','automatic')),
		// 		fuel_type TEXT CHECK(fuel_type IN ('premium','pertalite','pertamax','hybrid','electric')),
		// 		seats INTEGER,
		// 		color TEXT,
		// 		price_per_day REAL NOT NULL,
		// 		price_per_hour REAL NOT NULL,
		// 		half_day_threshold_hours INTEGER DEFAULT 3,
		// 		status TEXT DEFAULT 'available',
		// 		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
		// 	);
		// `);

		// 🖼️ Car Images table
		// await turso.execute(`
		// 	CREATE TABLE IF NOT EXISTS tbl_car_images (
		// 		id INTEGER PRIMARY KEY AUTOINCREMENT,
		// 		car_id INTEGER NOT NULL,
		// 		image_url TEXT NOT NULL,
		// 		is_primary INTEGER DEFAULT 0, -- 1 = main image, 0 = others
		// 		created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
		// 		FOREIGN KEY (car_id) REFERENCES tbl_cars(id) ON DELETE CASCADE
		// 	);
		// `);

		// 🖼️ User Detail
		// await turso.execute(`
		// 	CREATE TABLE IF NOT EXISTS tbl_user_details (
		// 		id INTEGER PRIMARY KEY AUTOINCREMENT,
		// 		user_id INTEGER NOT NULL,
		// 		real_name TEXT,
		// 		phone_number TEXT,
		// 		address TEXT,
		// 		ktp_number TEXT UNIQUE,
		// 		ktp_image TEXT,
		// 		sim_number TEXT,
		// 		sim_image TEXT,
		// 		created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
		// 		updated_at DATETIME,
		// 		FOREIGN KEY (user_id) REFERENCES tbl_users(id) ON DELETE CASCADE
		// 	);
		// `);

		// 🖼️ User Detail
		await turso.execute(`
			CREATE TABLE tbl_transaction (
				id_transaction INTEGER PRIMARY KEY AUTOINCREMENT,
				transaction_code TEXT NOT NULL UNIQUE,
				id_user INTEGER NOT NULL,
				id_car INTEGER NOT NULL,
				start_date TEXT NOT NULL,
				end_date TEXT NOT NULL,
				start_hour TEXT,
				end_hour TEXT,
				daily_price REAL,
				half_day_price REAL,
				date_car_back TEXT,
				time_car_back TEXT,
				pic_1 TEXT,
				pic_2 TEXT,
				pic_3 TEXT,
				pic_4 TEXT,
				pic_5 TEXT,
				status TEXT DEFAULT 'order',
				is_byrent INTEGER DEFAULT 0,
				car_by_rent TEXT,
				price_by_rent REAL,
				cost_by_rent REAL,
				status_by_rent INTEGER DEFAULT 0,
				notes TEXT,
				created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
				updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
			);
		`);

		return Response.json({
			ok: true,
			message: "✅ Tables created successfully (users, cars, car_images)!",
		});
	} catch (err) {
		console.error("Seeding error:", err);
		return Response.json({
			ok: false,
			error: err.message,
		});
	}
}
