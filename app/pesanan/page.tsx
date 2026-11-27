import Link from "next/link";

export default function PesananPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f1e8] px-6 text-[#2c1a12]">
      <section className="max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">
        <div className="text-5xl" aria-hidden="true">🛒</div>
        <h1 className="mt-5 text-2xl font-bold">Pilih pesanan terlebih dahulu</h1>
        <p className="mt-3 leading-7 text-stone-600">
          Pilih menu dan jumlahnya. Setelah pesanan dibuat, Anda bisa memilih
          QRIS atau Cash / COD.
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-flex rounded-full bg-[#704214] px-6 py-3 font-semibold text-white transition hover:bg-[#56320f]"
        >
          Lihat menu
        </Link>
      </section>
    </main>
  );
}
