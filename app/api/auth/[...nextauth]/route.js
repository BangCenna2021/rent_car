// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import cloudinary from "@/lib/cloudinary";
import { turso } from "@/lib/turso";

// ====== LOGIN PAGE UPDATE ======
// Change this in your LoginPage component:
// FROM: signIn("google", { callbackUrl: "/dashboard" });
// TO:   signIn("google");

export const authOptions = {
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET,
		}),
	],
	pages: {
		signIn: "/login",
	},
	secret: process.env.NEXTAUTH_SECRET,
	callbacks: {
		async signIn({ profile }) {
			try {
				// Check if user already exists
				const existing = await turso.execute({
					sql: "SELECT profile_picture FROM tbl_users WHERE google_id = ?",
					args: [profile.sub],
				});

				let imageUrl;
				if (existing.rows.length === 0) {
					// New user → upload photo to Cloudinary
					const upload = await cloudinary.uploader.upload(profile.picture, {
						folder: "rentcar/users",
						public_id: profile.sub,
						resource_type: "image",
						overwrite: true,
					});
					imageUrl = upload.secure_url;
				} else {
					// Existing user → reuse old URL
					imageUrl = existing.rows[0].profile_picture;
				}

				// Save or update in Turso
				await turso.execute({
					sql: `
						INSERT INTO tbl_users (google_id, email, name, profile_picture, role)
						VALUES (?, ?, ?, ?, 'user')
						ON CONFLICT(google_id) DO UPDATE SET
							email = excluded.email,
							name = excluded.name,
							profile_picture = excluded.profile_picture
					`,
					args: [profile.sub, profile.email, profile.name, imageUrl],
				});

				return true;
			} catch (error) {
				console.error("❌ signIn error:", error);
				return false;
			}
		},

		// 🧩 Attach Turso data into JWT
		async jwt({ token }) {
			if (token.email) {
				const res = await turso.execute({
					sql: "SELECT * FROM tbl_users WHERE email = ?",
					args: [token.email],
				});
				if (res.rows.length > 0) {
					token.user = res.rows[0];
				}
			}
			return token;
		},

		// 🧠 Send full user info to session
		async session({ session, token }) {
			if (token.user) {
				session.user = token.user;
			}
			return session;
		},

		// 🔀 Redirect based on role
		async redirect({ url, baseUrl }) {
			// Get the user's role from the session
			const sessionUrl = `${baseUrl}/api/auth/session`;

			try {
				const response = await fetch(sessionUrl);
				const session = await response.json();

				if (session?.user?.role === "admin") {
					return `${baseUrl}/dashboard`;
				} else {
					return `${baseUrl}/main_page`;
				}
			} catch (error) {
				// Fallback to user page if there's an error
				return `${baseUrl}/main_page`;
			}
		},
	},
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
