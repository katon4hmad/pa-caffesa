"use client";

import Image from "next/image";
import { useState } from "react";

type PaymentMethod = "qris" | "cod";

type PaymentMethodsProps = {
  orderId: string;
  selectedMethod: PaymentMethod | null;
  statusPembayaran: string;
};

export default function PaymentMethods({
  orderId,
  selectedMethod,
  statusPembayaran,
}: PaymentMethodsProps) {
  const [selected, setSelected] = useState(selectedMethod);
  const [status, setStatus] = useState(statusPembayaran);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function pilihMetode(method: PaymentMethod) {
    setError("");
    setSaving(true);

    try {
      const response = await fetch(`/api/pesanan/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metode: method }),
      });
      const result = (await response.json()) as {
        error?: string;
        pesanan?: { metodePembayaran: PaymentMethod; statusPembayaran: string };
      };

      if (!response.ok || !result.pesanan) {
        setError(result.error ?? "Metode pembayaran tidak dapat disimpan.");
        return;
      }

      setSelected(result.pesanan.metodePembayaran);
      setStatus(result.pesanan.statusPembayaran);
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold">Pilih metode pembayaran</h2>
      <div className="mt-4 grid gap-3">
        <button
          type="button"
          onClick={() => pilihMetode("qris")}
          disabled={saving}
          aria-pressed={selected === "qris"}
          className={`rounded-2xl border p-4 text-left transition disabled:opacity-60 ${
            selected === "qris"
              ? "border-[#704214] bg-amber-50 ring-2 ring-[#704214]/20"
              : "border-stone-200 hover:border-amber-700"
          }`}
        >
          <span className="font-bold">QRIS</span>
          <Image
            src="/image/qris.png"
            alt="Logo QRIS"
            width={160}
            height={80}
            className="mt-2 h-16 w-full object-contain"
          />
          <span className="mt-2 block text-sm text-stone-600">
            Pilih untuk pembayaran QRIS
          </span>
        </button>
        <button
          type="button"
          onClick={() => pilihMetode("cod")}
          disabled={saving}
          aria-pressed={selected === "cod"}
          className={`rounded-2xl border p-4 text-left transition disabled:opacity-60 ${
            selected === "cod"
              ? "border-[#704214] bg-amber-50 ring-2 ring-[#704214]/20"
              : "border-stone-200 hover:border-amber-700"
          }`}
        >
          <span className="font-bold">Cash / COD</span>
          <Image
            src="/image/cod.png"
            alt="Ilustrasi pembayaran tunai"
            width={160}
            height={80}
            className="mt-2 h-16 w-full object-contain"
          />
          <span className="mt-2 block text-sm text-stone-600">
            Bayar tunai saat pesanan diterima
          </span>
        </button>
      </div>

      {saving && <p className="mt-4 text-sm text-stone-600">Menyimpan pilihan...</p>}
      {error && <p role="alert" className="mt-4 text-sm font-medium text-red-700">{error}</p>}
      {selected && !saving && (
        <div role="status" className="mt-5 rounded-xl bg-amber-50 p-4">
          <p className="font-semibold">
            Metode dipilih: {selected === "qris" ? "QRIS" : "Cash / COD"}
          </p>
          <p className="mt-1 text-sm text-stone-700">{status}.</p>
          {selected === "qris" ? (
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Gambar QRIS di situs saat ini hanya logo, bukan kode pembayaran
              yang bisa dipindai. Minta kode QRIS resmi dari penjual sebelum
              membayar. Status pembayaran belum terverifikasi.
            </p>
          ) : (
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Siapkan pembayaran tunai sebesar total pesanan saat pesanan
              diterima. Konfirmasi pengantaran perlu dilakukan dengan penjual.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
