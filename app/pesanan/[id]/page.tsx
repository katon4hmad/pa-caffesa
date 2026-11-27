import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PaymentMethods from "./PaymentMethods";
import { getOrder } from "@/app/lib/orders";

export default async function DetailPesananPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f7f1e8] text-[#2c1a12]">
          Memuat pesanan...
        </main>
      }
    >
      <OrderDetails params={params} />
    </Suspense>
  );
}

async function OrderDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = /^[0-9a-f-]{36}$/i.test(id) ? getOrder(id) : null;

  if (!order) notFound();

  return (
    <main className="min-h-screen bg-[#f7f1e8] px-6 py-12 text-[#2c1a12] md:py-20">
      <section className="mx-auto max-w-2xl rounded-3xl bg-white p-7 shadow-lg md:p-10">
        <Link href="/menu" className="font-semibold text-amber-900 hover:underline">
          &larr; Kembali ke menu
        </Link>
        <div className="mt-7 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl" aria-hidden="true">
          🛒
        </div>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-amber-800">
          Ringkasan pesanan
        </p>
        <h1 className="mt-2 text-3xl font-bold">Pesanan sedang diproses</h1>

        <dl className="mt-7 space-y-3 rounded-2xl bg-[#f7f1e8] p-5">
          <div className="flex justify-between gap-4">
            <dt className="text-stone-600">Menu</dt>
            <dd className="text-right font-semibold">{order.jenis}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-600">Kafe</dt>
            <dd className="text-right font-semibold">{order.produk}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-600">Jumlah</dt>
            <dd className="font-semibold">{order.jumlah}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-600">Harga satuan</dt>
            <dd className="font-semibold">{order.hargaSatuanK}k</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-amber-900/15 pt-3">
            <dt className="font-bold">Total</dt>
            <dd className="text-xl font-bold text-amber-900">{order.totalHargaK}k</dd>
          </div>
        </dl>

        <PaymentMethods
          orderId={order.id}
          selectedMethod={order.metodePembayaran}
          statusPembayaran={order.statusPembayaran}
        />
      </section>
    </main>
  );
}