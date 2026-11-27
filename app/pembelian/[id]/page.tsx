import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/componets/navbar";
import { cariProduk, produk } from "@/app/produk";
import PurchaseForm from "./PurchaseForm";

export function generateStaticParams() {
  return produk.map((item) => ({ id: item.id }));
}

export default async function PembelianPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = cariProduk(id);

  if (!item) notFound();

  return (
    <main className="min-h-screen bg-[#f7f1e8] text-[#2c1a12]">
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-12 md:py-20">
        <Link href="/menu" className="font-semibold text-amber-900 hover:underline">
          &larr; Kembali ke menu
        </Link>
        <div className="mt-7 grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-72 md:min-h-full">
            <Image
              src={item.gambar}
              alt={`Promo ${item.nama}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="p-7 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-800">
              {item.kategori}
            </p>
            <h1 className="mt-3 text-3xl font-bold md:text-4xl">{item.nama}</h1>
            <p className="mt-4 leading-7 text-stone-700">{item.deskripsi}</p>
            <PurchaseForm
              produkId={item.id}
              namaProduk={item.nama}
              pilihan={item.pilihan}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
