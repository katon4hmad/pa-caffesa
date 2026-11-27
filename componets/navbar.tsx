import Image from "next/image";
import Link from "next/link";
import AuthControls from "./auth-controls";

export default function Navbar() {
  return (
    <nav className="bg-[#2c1a12] text-white">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Caffesa, halaman utama">
          <Image
            src="/image/logo.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
          <span className="text-xl font-bold tracking-wide">Caffesa.</span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
          <Link href="/" className="transition hover:text-amber-300">Home</Link>
          <Link href="/menu" className="transition hover:text-amber-300">Menu</Link>
          <Link href="/about" className="transition hover:text-amber-300">About</Link>
          <Link href="/contact" className="transition hover:text-amber-300">Contact</Link>
        </div>
        <AuthControls />
      </div>
    </nav>
  );
}
