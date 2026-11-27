import Link from "next/link";
import Navbar from "@/componets/navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section
        className="flex min-h-[78vh] items-center bg-cover bg-center px-6 py-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(30, 18, 12, 0.88), rgba(30, 18, 12, 0.28)), url('https://images.unsplash.com/photo-1731141028975-3eb6b91cef4c?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Selamat datang di Caffesa
          </p>
          <h1 className="max-w-2xl text-5xl font-bold leading-tight md:text-7xl">
            Temukan tempat terbaik untuk menikmati kopi pilihan dan produk unggulan pilihan kami.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200">
            Kenali produk kopi pilihan Caffesa dan temukan lokasinya. Detail
            produk pilihan akan diperbarui sesuai dengan produk yang sedang viral atau sedang trending di daerah Anda.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-amber-500 px-7 py-3 font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              Lihat produk
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f1e8] px-6 py-20 text-[#2c1a12]">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div
            role="img"
            aria-label="Foto kopi untuk produk Caffesa"
            className="min-h-80 rounded-3xl bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAdQpF3W4Se6jYQLy9D0jRBbNnxVW4yaz8ADE6f8oxDuTY4h2X4dnzqY4&s=10')",
            }}
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">
              temukan produk trending
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Kopi Caffesa</h2>
            <p className="mt-5 leading-8 text-stone-700">
              Tempat untuk memperkenalkan nama produk, karakter rasa, dan cerita
              di balik kopi Anda.
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-flex font-semibold text-amber-900 underline decoration-amber-500 underline-offset-4"
            >
              Kunjungi menu produk &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#2c1a12] px-6 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
              Kunjungi kami
            </p>
            <h2 className="mt-2 text-3xl font-bold">Caffesa by katon</h2>
          </div>
          <p className="max-w-md leading-7 text-stone-300">
           Update sesuai dengan trend untuk halaman utama
          </p>
        </div>
      </section>
    </main>
  );
}
