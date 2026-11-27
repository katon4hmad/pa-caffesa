"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { produk } from "@/app/produk";

type Kategori = "produk" | "lokasi";

export default function MenuBrowser() {
  const [kategori, setKategori] = useState<Kategori>("produk");
  const [pencarian, setPencarian] = useState("");
  const [pilihanTerbuka, setPilihanTerbuka] = useState(false);

  const hasil = useMemo(() => {
    const kataKunci = pencarian.trim().toLocaleLowerCase("id");
    if (!kataKunci) return produk;

    return produk.filter((item) =>
      `${item.nama} ${item.deskripsi} ${item.kategori} ${item.lokasi}`
        .toLocaleLowerCase("id")
        .includes(kataKunci),
    );
  }, [pencarian]);

  return (
    <>
      <div className="relative z-10 mb-9 max-w-2xl">
        <div className="flex items-center gap-2 rounded-2xl border border-stone-300 bg-white p-2 shadow-sm focus-within:border-amber-700">
          <span aria-hidden="true" className="pl-3 text-xl text-stone-500">
            ⌕
          </span>
          <input
            type="search"
            value={pencarian}
            onChange={(event) => setPencarian(event.target.value)}
            placeholder={
              kategori === "produk" ? "Cari produk kopi..." : "Cari lokasi kafe..."
            }
            aria-label={`Cari ${kategori}`}
            className="min-w-0 flex-1 bg-transparent px-2 py-3 outline-none placeholder:text-stone-400"
          />
          <div className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={pilihanTerbuka}
              onClick={() => setPilihanTerbuka((terbuka) => !terbuka)}
              className="whitespace-nowrap rounded-xl bg-[#2c1a12] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#56320f]"
            >
              {kategori === "produk" ? "Produk" : "Lokasi"} <span aria-hidden="true">⌄</span>
            </button>
            {pilihanTerbuka && (
              <div
                role="listbox"
                aria-label="Pilih pencarian"
                className="absolute right-0 top-full mt-2 w-40 overflow-hidden rounded-xl border border-stone-200 bg-white py-1 shadow-lg"
              >
                {(["produk", "lokasi"] as const).map((opsi) => (
                  <button
                    key={opsi}
                    type="button"
                    role="option"
                    aria-selected={kategori === opsi}
                    onClick={() => {
                      setKategori(opsi);
                      setPilihanTerbuka(false);
                      setPencarian("");
                    }}
                    className="block w-full px-4 py-3 text-left text-sm capitalize hover:bg-amber-50"
                  >
                    {opsi}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {hasil.length > 0 ? (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {hasil.map((item) => {
            const gambar = kategori === "produk" ? item.gambar : item.gambarKafe;
            const konten = (
              <>
                <div className="relative aspect-[1.9/1] overflow-hidden rounded-xl bg-stone-100">
                  <Image
                    src={gambar}
                    alt={kategori === "produk" ? `Promo ${item.nama}` : item.nama}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  {kategori === "produk" && (
                    <span className="absolute left-0 top-3 rounded-r bg-green-600 px-2 py-1 text-xs font-bold text-white shadow">
                      Promo
                    </span>
                  )}
                </div>
                <p className="mt-3 flex items-center gap-2 text-sm text-green-700">
                  <span
                    aria-hidden="true"
                    className="grid h-4 w-4 place-items-center rounded-full bg-green-600 text-[10px] font-bold text-white"
                  >
                    ✓
                  </span>
                  {kategori === "produk" ? "Produk pilihan" : "Lokasi kafe"}
                </p>
                <h2 className="mt-2 text-lg font-bold leading-6 group-hover:text-amber-800">
                  {item.nama}
                </h2>
                <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">
                  {kategori === "produk"
                    ? item.deskripsi
                    : item.lokasi}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-stone-100 pt-3 text-sm">
                  <span className="text-stone-600">
                    {kategori === "produk" ? item.kategori : "Info lokasi"}
                  </span>
                  {kategori === "produk" && (
                    <span className="font-semibold text-amber-900">Pilih menu&nbsp; →</span>
                  )}
                </div>
                {kategori === "lokasi" && (
                  <span className="mt-3 inline-flex rounded-full bg-[#2c1a12] px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-[#56320f]">
                    Buka di Google Maps ↗
                  </span>
                )}
              </>
            );

            return kategori === "produk" ? (
              <Link
                key={item.id}
                href={`/pembelian/${item.id}`}
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
              >
                {konten}
              </Link>
            ) : (
              <a
                key={item.id}
                href={item.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka lokasi ${item.lokasi} di Google Maps`}
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
              >
                {konten}
              </a>
            );
          })}
        </div>
      ) : (
        <p className="rounded-2xl bg-stone-50 px-6 py-10 text-center text-stone-600">
          Tidak ada {kategori === "produk" ? "produk" : "lokasi"} yang cocok dengan
          pencarian “{pencarian}”.
        </p>
      )}
    </>
  );
}
