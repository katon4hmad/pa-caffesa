"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const router = useRouter();

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSubmitting(true);

		const formData = new FormData(event.currentTarget);
		try {
			const response = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: formData.get("email"),
					password: formData.get("password"),
				}),
			});
			const result = (await response.json()) as { error?: string };

			if (!response.ok) {
				setError(result.error ?? "Gagal masuk. Coba lagi.");
				return;
			}

			router.replace("/");
			router.refresh();
		} catch {
			setError("Tidak dapat terhubung ke server. Coba lagi.");
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f4ef] px-4 py-12 text-[#25251f]">
			<div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#dce8d9] opacity-70 blur-3xl" />
			<div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#f0dfc9] opacity-70 blur-3xl" />

			<section className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_24px_80px_-28px_rgba(47,54,39,0.28)] md:min-h-[620px] md:grid-cols-2">
				<div className="relative hidden flex-col justify-between overflow-hidden bg-[#334b3c] p-12 text-white md:flex">
					<div aria-hidden="true" className="absolute -right-24 top-24 h-80 w-80 rounded-full border border-white/10" />
					<div aria-hidden="true" className="absolute -right-12 top-36 h-56 w-56 rounded-full border border-white/10" />
					<div aria-hidden="true" className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#637b5e]/40 blur-2xl" />

					<Link href="/" className="relative flex items-center gap-3 text-lg font-semibold tracking-wide">
						<span className="grid h-10 w-10 place-items-center rounded-full bg-[#e6b778] text-[#334b3c]" aria-hidden="true">☕</span>
						caffesa
					</Link>

					<div className="relative max-w-sm">
						<p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#e6b778]">A little pause, just for you</p>
						<h1 className="text-4xl font-medium leading-tight tracking-tight">Your favorite corner is waiting.</h1>
						<p className="mt-5 leading-7 text-white/75">Sign in to pick up where you left off and make your next coffee moment yours.</p>
					</div>

					<p className="relative text-sm text-white/55">Good coffee. Good company. Every day.</p>
				</div>

				<div className="flex items-center justify-center px-6 py-12 sm:px-12 md:px-14">
					<div className="w-full max-w-sm">
						<Link href="/" className="mb-10 inline-flex items-center gap-2 text-base font-semibold md:hidden">
							<span className="grid h-9 w-9 place-items-center rounded-full bg-[#334b3c] text-white" aria-hidden="true">☕</span>
							caffesa
						</Link>

						<p className="text-sm font-medium text-[#74816d]">SELAMAT DATANG KEMBALI</p>
						<h2 className="mt-2 text-3xl font-semibold tracking-tight">Masuk ke akun</h2>
						<p className="mt-2 text-sm leading-6 text-[#777a72]">Masukkan email dan kata sandi untuk melanjutkan.</p>

						<form className="mt-8 space-y-5" onSubmit={handleSubmit}>
							<div>
								<label htmlFor="email" className="mb-2 block text-sm font-medium">Alamat email</label>
								<input
									id="email"
									name="email"
									type="email"
									autoComplete="email"
									placeholder="nama@email.com"
									required
									className="h-12 w-full rounded-xl border border-[#e4e5df] bg-white px-4 text-sm outline-none transition placeholder:text-[#a3a59e] focus:border-[#647c5e] focus:ring-4 focus:ring-[#647c5e]/10"
								/>
							</div>

							<div>
								<div className="mb-2 flex items-center justify-between">
									<label htmlFor="password" className="text-sm font-medium">Password</label>
									<span className="text-xs text-[#8b8d85]">Gunakan kata sandi saat mendaftar</span>
								</div>
								<div className="relative">
									<input
										id="password"
										name="password"
										type={showPassword ? "text" : "password"}
										autoComplete="current-password"
										placeholder="Masukkan kata sandi"
										required
										className="h-12 w-full rounded-xl border border-[#e4e5df] bg-white px-4 pr-16 text-sm outline-none transition placeholder:text-[#a3a59e] focus:border-[#647c5e] focus:ring-4 focus:ring-[#647c5e]/10"
									/>
									<button
										type="button"
										onClick={() => setShowPassword((visible) => !visible)}
										aria-label={showPassword ? "Hide password" : "Show password"}
										className="absolute inset-y-0 right-0 px-4 text-xs font-semibold text-[#74816d] hover:text-[#334b3c]"
									>
										{showPassword ? "Sembunyikan" : "Lihat"}
									</button>
								</div>
							</div>

							<button disabled={submitting} type="submit" className="h-12 w-full rounded-xl bg-[#334b3c] text-sm font-semibold text-white transition hover:bg-[#263b2e] focus:outline-none focus:ring-4 focus:ring-[#647c5e]/25 disabled:cursor-wait disabled:opacity-70">
								{submitting ? "Memproses..." : "Masuk"}
							</button>
							{error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm leading-5 text-red-700">{error}</p>}
						</form>

						<p className="mt-7 text-center text-sm text-[#777a72]">
							Belum punya akun? <Link href="/login/register" className="font-semibold text-[#526c4e] hover:text-[#334b3c]">Daftar</Link>
						</p>
					</div>
				</div>
			</section>
		</main>
	);
}
