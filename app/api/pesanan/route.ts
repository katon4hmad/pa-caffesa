import { NextResponse } from "next/server";
import { cariProduk } from "@/app/produk";
import { createOrder } from "@/app/lib/orders";

type PermintaanPesanan = {
  produkId?: unknown;
  jenis?: unknown;
  jumlah?: unknown;
};

export async function POST(request: Request) {
  let data: PermintaanPesanan;

  try {
    data = (await request.json()) as PermintaanPesanan;
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  if (
    typeof data.produkId !== "string" ||
    typeof data.jenis !== "string" ||
    data.jenis.trim().length === 0 ||
    typeof data.jumlah !== "number" ||
    !Number.isInteger(data.jumlah) ||
    data.jumlah < 1 ||
    data.jumlah > 20
  ) {
    return NextResponse.json(
      { error: "Produk, jenis produk, dan jumlah (1–20) harus diisi." },
      { status: 400 },
    );
  }

  const item = cariProduk(data.produkId);
  if (!item) {
    return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 404 });
  }

  const menuTerpilih = item.pilihan.find((opsi) => opsi.nama === data.jenis);
  if (!menuTerpilih) {
    return NextResponse.json({ error: "Jenis produk tidak tersedia." }, { status: 400 });
  }

  const order = createOrder({
    produkId: item.id,
    produk: item.nama,
    jenis: menuTerpilih.nama,
    jumlah: data.jumlah,
    hargaSatuanK: menuTerpilih.hargaK,
  });

  if (!order) {
    return NextResponse.json({ error: "Pesanan gagal disimpan." }, { status: 500 });
  }

  return NextResponse.json({
    pesan: "Pilihan pesanan berhasil diterima.",
    pesanan: order,
  }, { status: 201 });
}
