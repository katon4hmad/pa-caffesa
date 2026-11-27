import Navbar from "@/componets/navbar";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-[#2c1a12]">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Mari terhubung.</h1>
        <p className="mt-5 leading-8 text-stone-700">
          Tulis pesan atau pertanyaan tentang produk Caffesa melalui formulir ini.
        </p>
        <form className="mt-10 space-y-5 rounded-3xl bg-white p-7 shadow-sm md:p-10">
          <div>
            <label htmlFor="name" className="mb-2 block font-semibold">
              Nama
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-amber-700"
              placeholder="Nama Anda"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-amber-700"
              placeholder="nama@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-semibold">
              Pesan
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-amber-700"
              placeholder="Tulis pesan Anda"
            />
          </div>
          <p className="text-sm leading-6 text-stone-600">
            Formulir ini belum mengirim pesan karena belum terhubung ke email
            atau backend. Tambahkan layanan pengiriman atau alamat email sebelum
            digunakan oleh pengunjung.
          </p>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-full bg-stone-300 px-6 py-3 font-semibold text-stone-600"
          >
            Form belum aktif
          </button>
        </form>
      </section>
    </main>
  );
}
