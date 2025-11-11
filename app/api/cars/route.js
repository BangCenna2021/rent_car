// app/api/cars/route.js
import { turso } from "@/lib/turso";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		// 🧾 Get all cars
		const carsResult = await turso.execute({
			sql: `SELECT * FROM tbl_cars ORDER BY id DESC`,
		});
		const cars = carsResult.rows || [];

		if (cars.length === 0) {
			return NextResponse.json({ ok: true, cars: [] });
		}

		// 🖼️ Get all images in one query
		const carIds = cars.map((c) => c.id).join(",");
		const imagesResult = await turso.execute({
			sql: `SELECT car_id, image_url FROM tbl_car_images WHERE car_id IN (${carIds})`,
		});

		const imageMap = {};
		for (const img of imagesResult.rows) {
			if (!imageMap[img.car_id]) imageMap[img.car_id] = [];
			imageMap[img.car_id].push(img.image_url);
		}

		// 🧩 Merge image URLs into cars
		const combined = cars.map((car) => ({
			...car,
			images: imageMap[car.id] || [],
			thumbnail: imageMap[car.id]?.[0] || null, // show first image
		}));

		return NextResponse.json({ ok: true, cars: combined });
	} catch (err) {
		console.error("❌ Error loading cars:", err);
		return NextResponse.json({ ok: false, error: err.message });
	}
}
