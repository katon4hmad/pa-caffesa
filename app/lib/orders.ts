import "server-only";

import { randomUUID } from "node:crypto";
import { getDatabase } from "@/app/lib/auth";

export type Order = {
  id: string;
  produkId: string;
  produk: string;
  jenis: string;
  jumlah: number;
  hargaSatuanK: number;
  totalHargaK: number;
  metodePembayaran: "qris" | "cod" | null;
  statusPembayaran: string;
  dibuatPada: string;
};

type OrderRow = {
  id: string;
  produk_id: string;
  produk: string;
  jenis: string;
  jumlah: number;
  harga_satuan_k: number;
  total_harga_k: number;
  metode_pembayaran: "qris" | "cod" | null;
  status_pembayaran: string;
  dibuat_pada: string;
};

function ensureOrdersTable() {
  getDatabase().exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      produk_id TEXT NOT NULL,
      produk TEXT NOT NULL,
      jenis TEXT NOT NULL,
      jumlah INTEGER NOT NULL CHECK (jumlah BETWEEN 1 AND 20),
      harga_satuan_k INTEGER NOT NULL CHECK (harga_satuan_k > 0),
      total_harga_k INTEGER NOT NULL CHECK (total_harga_k = harga_satuan_k * jumlah),
      metode_pembayaran TEXT CHECK (metode_pembayaran IN ('qris', 'cod')),
      status_pembayaran TEXT NOT NULL DEFAULT 'menunggu pilihan pembayaran',
      dibuat_pada TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function mapOrder(row: OrderRow | undefined): Order | null {
  if (!row) return null;

  return {
    id: row.id,
    produkId: row.produk_id,
    produk: row.produk,
    jenis: row.jenis,
    jumlah: row.jumlah,
    hargaSatuanK: row.harga_satuan_k,
    totalHargaK: row.total_harga_k,
    metodePembayaran: row.metode_pembayaran,
    statusPembayaran: row.status_pembayaran,
    dibuatPada: row.dibuat_pada,
  };
}

export function createOrder(input: {
  produkId: string;
  produk: string;
  jenis: string;
  jumlah: number;
  hargaSatuanK: number;
}) {
  ensureOrdersTable();
  const id = randomUUID();
  const database = getDatabase();

  database
    .prepare(
      `INSERT INTO orders
        (id, produk_id, produk, jenis, jumlah, harga_satuan_k, total_harga_k)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      input.produkId,
      input.produk,
      input.jenis,
      input.jumlah,
      input.hargaSatuanK,
      input.hargaSatuanK * input.jumlah,
    );

  return getOrder(id);
}

export function getOrder(id: string) {
  ensureOrdersTable();
  const row = getDatabase()
    .prepare(
      `SELECT id, produk_id, produk, jenis, jumlah, harga_satuan_k, total_harga_k,
              metode_pembayaran, status_pembayaran, dibuat_pada
       FROM orders WHERE id = ?`,
    )
    .get(id) as OrderRow | undefined;

  return mapOrder(row);
}

export function setOrderPaymentMethod(id: string, method: "qris" | "cod") {
  ensureOrdersTable();
  const result = getDatabase()
    .prepare(
      `UPDATE orders
       SET metode_pembayaran = ?, status_pembayaran = ?
       WHERE id = ?`,
    )
    .run(
      method,
      method === "qris" ? "menunggu pembayaran QRIS" : "menunggu konfirmasi COD",
      id,
    );

  return result.changes > 0 ? getOrder(id) : null;
}
