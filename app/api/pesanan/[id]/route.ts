import { NextResponse } from "next/server";
import { getOrder, setOrderPaymentMethod } from "@/app/lib/orders";

type PaymentRequest = {
  metode?: unknown;
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const order = getOrder(id);
  if (!order) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ pesanan: order });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  let body: PaymentRequest;
  try {
    body = (await request.json()) as PaymentRequest;
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  if (body.metode !== "qris" && body.metode !== "cod") {
    return NextResponse.json(
      { error: "Pilih metode pembayaran QRIS atau COD." },
      { status: 400 },
    );
  }

  const order = setOrderPaymentMethod(id, body.metode);
  if (!order) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ pesanan: order });
}
