// app/api/cars/new/route.js
import { turso } from "@/lib/turso";
import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";

// ☁️ Cloudinary setup
cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
	try {
		const formData = await req.formData();
		const carData = Object.fromEntries(formData);
		console.log(carData);
		const images = formData.getAll("images");

		// 🧾 Insert the car record first
		const insertResult = await turso.execute({
			sql: `
        INSERT INTO tbl_cars 
          (brand, model, year, plate_number, transmission, fuel_type, seats, color, price_per_day, price_per_hour)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			args: [
				carData.brand,
				carData.model,
				parseInt(carData.year) || null,
				carData.plate_number,
				carData.transmission.toLowerCase().trim(),
				carData.fuel_type.toLowerCase().trim(),
				parseInt(carData.seats) || null,
				carData.color,
				parseFloat(carData.price_per_day),
				parseFloat(carData.price_per_hour),
			],
		});

		const carId = insertResult.lastInsertRowid;
		if (!carId) throw new Error("Failed to insert car");

		// ☁️ Upload each image directly from memory to Cloudinary
		for (const file of images) {
			const arrayBuffer = await file.arrayBuffer();
			const buffer = Buffer.from(arrayBuffer);

			// Convert buffer → base64
			const base64 = buffer.toString("base64");
			const dataUri = `data:${file.type};base64,${base64}`;

			const uploaded = await cloudinary.uploader.upload(dataUri, {
				folder: "rentcar/cars", // no per-plate folder
			});

			// 💾 Save image URL in the DB
			await turso.execute({
				sql: `INSERT INTO tbl_car_images (car_id, image_url) VALUES (?, ?)`,
				args: [carId, uploaded.secure_url],
			});
		}

		return NextResponse.json({
			ok: true,
			message: "Car and images saved successfully!",
		});
	} catch (err) {
		console.error("❌ Error:", err);
		return NextResponse.json({ ok: false, error: err.message });
	}
}
