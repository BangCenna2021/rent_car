// app/api/cars/upload/route.js
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
	try {
		const data = await req.formData();
		const file = data.get("file"); // a blob
		const arrayBuffer = await file.arrayBuffer();
		const buffer = Buffer.from(arrayBuffer);

		const upload = await cloudinary.uploader.upload_stream(
			{
				folder: "rentcar/cars",
				resource_type: "image",
				access_mode: "authenticated",
			},
			(error, result) => {
				if (error) throw error;
				return result;
			}
		);

		return NextResponse.json({ ok: true, url: upload.secure_url });
	} catch (err) {
		return NextResponse.json({ ok: false, error: err.message });
	}
}
