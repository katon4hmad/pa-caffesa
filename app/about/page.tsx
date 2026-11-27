import Link from "next/link";
import Navbar from "@/componets/navbar";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-[#2c1a12]">
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">
          Tentang saya
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Profil & portofolio</h1>
        <div className="mt-10 rounded-3xl bg-white p-7 shadow-sm md:p-10">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-100 text-3xl font-bold text-amber-900">
            <Image
            src="/image/gw.png"
            alt="Foto profil"
            width={96}
            height={96}
            className="h-24 w-24 rounded-full object-cover"
            />
          </div>
          <h2 className="mt-6 text-2xl font-bold">Katon Achmad Baskara</h2>
          <p className="mt-4 max-w-3xl leading-8 text-stone-700">
            perjalanan saya sebagai siswa biasa, ngoding juga masih di bantu ai, jadi rispek lah ya.
          </p>
        </div>
        <div className="mt-10">
          <h2 className="text-2xl font-bold">Portofolio</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-amber-900/15 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">
                Proyek 01
              </p>
              <h3 className="mt-3 text-xl font-bold">Caffesa</h3>
              <p className="mt-2 leading-7 text-stone-700">
                sebuah platform website yang menyediakan berbagai macam kopi dan minuman lainnya. Saya bertanggung jawab dalam pengembangan front-end menggunakan React dan Next.js, serta memastikan pengalaman pengguna yang optimal.
              </p>
            </article>
            <article className="rounded-2xl border border-amber-900/15 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">
                Proyek 02
              </p>
              <h3 className="mt-3 text-xl font-bold">belum ada</h3>
              <p className="mt-2 leading-7 text-stone-700">
                proyek akan dilanjutkan di semester 2, jadi tunggu aja ya.
              </p>
            </article>
          </div>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Sertifikat</h2>
          <figure className="mt-5 overflow-hidden rounded-2xl border border-amber-900/15 bg-white p-3 shadow-sm md:p-5">
            <Image
              src="/image/sertif.png"
              alt="Sertifikat Katon Ahmad Baskara sebagai Sie Perlengkapan dalam acara Pondok Ramadan SMK Telkom Malang"
              width={1600}
              height={1131}
              className="h-auto w-full rounded-xl"
              sizes="(max-width: 768px) 100vw, 900px"
            />
            <figcaption className="px-2 pt-4 text-sm leading-6 text-stone-600">
              Sertifikat Sie Perlengkapan dalam acara Pondok Ramadan SMK Telkom
              Malang.
            </figcaption>
          </figure>
        </section>
        <Link
          href="/contact"
          className="mt-9 inline-flex rounded-full bg-[#704214] px-6 py-3 font-semibold text-white transition hover:bg-[#56320f]"
        >
          Hubungi saya
        </Link>
      </section>
    </main>
  );
}
