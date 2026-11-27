"use client";

import { FormEvent, useState } from "react";
import type { PilihanMenu } from "@/app/produk";
import { useRouter } from "next/navigation";

type PurchaseFormProps = {
  produkId: string;
  namaProduk: string;
  pilihan: PilihanMenu[];
};

export default function PurchaseForm({
  produkId,
  namaProduk,
  pilihan,
}: PurchaseFormProps) {
  const [jenis, setJenis] = useState(pilihan[0]?.nama ?? "");
  const [jumlah, setJumlah] = useState(1);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [mengirim, setMengirim] = useState(false);
  const menuTerpilih = pilihan.find((opsi) => opsi.nama === jenis);
  const totalHargaK = (menuTerpilih?.hargaK ?? 0) * jumlah;
  const router = useRouter();

  async function kirimPesanan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("");
    setMengirim(true);

    try {
      const response = await fetch("/api/pesanan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          produkId,
          jenis,
          jumlah,
        }),
      });
      const result = (await response.json()) as {
        error?: string;
        pesan?: string;
        pesanan?: { id: string };
      };

      if (!response.ok) {
        setError(result.error ?? "Pesanan tidak dapat diproses.");
        return;
      }

      if (result.pesanan) {
        router.push(`/pesanan/${result.pesanan.id}`);
      }
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
    } finally {
      setMengirim(false);
    }
  }

  return (
    <form onSubmit={kirimPesanan} className="mt-8 space-y-6">
      <div>
        <label htmlFor="jenis" className="mb-2 block font-semibold">
          Pilih menu {namaProduk}
        </label>
        <select
          id="jenis"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-amber-700"
        >
          {pilihan.map((opsi) => (
            <option key={opsi.nama} value={opsi.nama}>
              {opsi.nama} — {opsi.hargaK}k
            </option>
          ))}
        </select>
        {menuTerpilih && (
          <p className="mt-2 text-sm text-stone-600">
            Harga satuan: <span className="font-semibold">{menuTerpilih.hargaK}k</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="jumlah" className="mb-2 block font-semibold">
          Jumlah
        </label>
        <input
          id="jumlah"
          type="number"
          min={1}
          max={20}
          value={jumlah}
          onChange={(event) => setJumlah(Number(event.target.value))}
          className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-700"
        />
      </div>

      <div className="rounded-xl bg-amber-50 p-4">
        <p className="text-sm text-stone-600">Total harga</p>
        <p className="mt-1 text-2xl font-bold text-[#704214]">{totalHargaK}k</p>
        <p className="mt-1 text-sm text-stone-600">
          {menuTerpilih?.hargaK ?? 0}k × {jumlah}
        </p>
      </div>

      <p className="text-sm leading-6 text-stone-600">
        Total bertambah sesuai jumlah menu yang dipesan. Pesanan menunggu
        konfirmasi dan belum merupakan pembayaran.
      </p>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      {status && <p role="status" className="text-sm font-medium text-green-800">{status}</p>}
      <button
        type="submit"
        disabled={mengirim || !menuTerpilih || jumlah < 1 || jumlah > 20}
        className="rounded-full bg-[#704214] px-6 py-3 font-semibold text-white transition hover:bg-[#56320f] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {mengirim ? "Menyimpan pesanan..." : "Pesan sekarang"}
      </button>
    </form>
  );
}
