// components/LogoutButton.jsx
"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
	return (
		<button
			onClick={() => signOut({ callbackUrl: "/" })}
			className="mt-5 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition w-full"
		>
			Logout
		</button>
	);
}
