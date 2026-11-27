import { NextResponse } from "next/server";
import { produk } from "@/app/produk";

export function GET() {
  return NextResponse.json({ produk });
}
