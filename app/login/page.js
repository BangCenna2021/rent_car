"use client";

import { Car } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
	const router = useRouter();
	const { data: session, status } = useSession();

	// Redirect based on role when session is loaded
	useEffect(() => {
		if (status === "authenticated" && session?.user) {
			if (session.user.role === "admin") {
				router.push("/dashboard");
			} else {
				router.push("/main_page");
			}
		}
	}, [status, session, router]);

	const handleGoogleLogin = () => {
		signIn("google");
	};

	return (
		<div
			className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
			style={{ background: "#F8EFE5" }}
		>
			{/* Decorative Background Elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div
					className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20"
					style={{ background: "#C8B39B" }}
				></div>
				<div
					className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20"
					style={{ background: "#E3C9A4" }}
				></div>
			</div>

			{/* Login Card */}
			<div className="w-full max-w-md relative z-10">
				<div
					className="rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-sm"
					style={{ background: "rgba(255, 255, 255, 0.9)" }}
				>
					{/* Logo & Title */}
					<div className="text-center mb-8">
						<div
							className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
							style={{ background: "#5D768B" }}
						>
							<Car className="w-8 h-8" style={{ color: "#F8EFE5" }} />
						</div>
						<h1
							className="text-3xl font-bold mb-2"
							style={{ color: "#5D768B" }}
						>
							Welcome Back
						</h1>
						<p className="opacity-70" style={{ color: "#5D768B" }}>
							Sign in to continue your journey
						</p>
					</div>

					{/* Google Login Button */}
					<button
						onClick={handleGoogleLogin}
						disabled={status === "loading"}
						className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
						style={{ background: "#5D768B", color: "#F8EFE5" }}
					>
						<svg className="w-6 h-6" viewBox="0 0 24 24">
							<path
								fill="currentColor"
								d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
							/>
							<path
								fill="currentColor"
								d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
							/>
							<path
								fill="currentColor"
								d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
							/>
							<path
								fill="currentColor"
								d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
							/>
						</svg>
						{status === "loading" ? "Loading..." : "Continue with Google"}
					</button>

					{/* Divider */}
					<div className="relative my-8">
						<div className="absolute inset-0 flex items-center">
							<div
								className="w-full border-t"
								style={{ borderColor: "#C8B39B" }}
							></div>
						</div>
						<div className="relative flex justify-center text-sm">
							<span
								className="px-4 text-sm"
								style={{
									background: "rgba(255, 255, 255, 0.9)",
									color: "#5D768B",
								}}
							>
								Quick & Secure Login
							</span>
						</div>
					</div>

					{/* Info Text */}
					<div className="text-center space-y-3">
						<p className="text-sm opacity-70" style={{ color: "#5D768B" }}>
							By signing in, you agree to our Terms of Service and Privacy
							Policy
						</p>

						{/* Back to Home Link */}
						<a
							href="/"
							className="inline-block text-sm font-semibold transition-colors hover:opacity-70"
							style={{ color: "#5D768B" }}
						>
							← Back to Home
						</a>
					</div>

					{/* Features List */}
					<div
						className="mt-8 pt-8 border-t space-y-3"
						style={{ borderColor: "#E3C9A4" }}
					>
						<p
							className="text-sm font-semibold mb-3"
							style={{ color: "#5D768B" }}
						>
							Why sign in?
						</p>
						{[
							"🚗 Access to 500+ premium vehicles",
							"💰 Exclusive member discounts",
							"📱 Manage bookings easily",
							"⭐ Earn rewards on every trip",
						].map((feature, i) => (
							<div key={i} className="flex items-center gap-2">
								<span className="text-base text-gray-500">{feature}</span>
							</div>
						))}
					</div>
				</div>

				{/* Trust Badge */}
				<div className="mt-6 text-center">
					<div
						className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
						style={{ background: "#F2D9C7" }}
					>
						<svg
							className="w-4 h-4"
							style={{ color: "#5D768B" }}
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<path
								fillRule="evenodd"
								d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clipRule="evenodd"
							/>
						</svg>
						<span className="text-sm font-medium" style={{ color: "#5D768B" }}>
							Secure Login Protected
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
