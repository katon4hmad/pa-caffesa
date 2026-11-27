import Navbar from "@/componets/navbar";
import MenuBrowser from "./MenuBrowser";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      <Navbar />
      <section className="mx-auto max-w-[1440px] px-4 py-10 md:px-8">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Pilihan Caffesa
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">Cari produk atau lokasi</h1>
          <p className="mt-2 text-stone-600">
            Pilih kategori pencarian, lalu jelajahi produk promo atau foto kafenya.
          </p>
        </div>
        <MenuBrowser />
      </section>
    </main>
  );
}
