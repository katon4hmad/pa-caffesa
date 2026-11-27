export type PilihanMenu = {
  nama: string;
  hargaK: number;
};

export type Produk = {
  id: string;
  nama: string;
  deskripsi: string;
  gambar: string;
  gambarKafe: string;
  kategori: string;
  lokasi: string;
  mapsUrl: string;
  pilihan: PilihanMenu[];
};

function buatPilihan(namaMenu: string[]): PilihanMenu[] {
  return namaMenu.map((nama, index) => ({
    nama,
    hargaK: nama === "Pizza" ? 60 : 20 + (index % 16),
  }));
}

export const produk: Produk[] = [
  {
    id: "bento",
    nama: "Bento Kopi",
    deskripsi: "Menu minuman, rice bowl, snack, roti bakar, dan Indomie Bento.",
    gambar: "/kopi/pro-bento.png",
    gambarKafe: "/kafe/bento.png",
    kategori: "Minuman & Makanan",
    lokasi: "Bento Kopi Plus Klojen",
    mapsUrl: "https://maps.app.goo.gl/XSWn9NvTywRTkvRaA",
    pilihan: buatPilihan([
      "Coffee Based - Coffee Milk",
      "Coffee Based - Coffee Aren",
      "Coffee Based - Americano",
      "Coffee Based - Espresso",
      "Coffee Based - Hazelnut",
      "Coffee Based - Vanilla",
      "Coffee Based - Caramel",
      "Coffee Based - Pandan",
      "Coffee Based - Latte",
      "Coffee Based - Mocha",
      "Mocktail - Black Berry",
      "Mocktail - Ocean Blue",
      "Milk Based - Vanilla Milk",
      "Milk Based - Matcha Milk",
      "Milk Based - Lemon Milk",
      "Milk Based - Caramel Milk",
      "Milk Based - Strawberry Milk",
      "Milk Based - Hazelnut Milk",
      "Chocolate Based - Choco Original",
      "Chocolate Based - Choco Vanilla",
      "Chocolate Based - Choco Strawberry",
      "Chocolate Based - Choco Avocado",
      "Chocolate Based - Choco Matcha",
      "Fruit Juices - Avocado",
      "Fruit Juices - Strawberry",
      "Fruit Juices - Mango",
      "Non Coffee - Red Velvet",
      "Non Coffee - Taro",
      "Non Coffee - Matcha",
      "Fruit Smoothies - Strawberry",
      "Fruit Smoothies - Blueberry",
      "Fruit Smoothies - Mango",
      "Traditional Based - Kopi Tubruk",
      "Traditional Based - Kopi Susu",
      "Traditional Based - Kopi Jahe",
      "Traditional Based - Kopi Sanger",
      "Artisan Tea - Tea",
      "Artisan Tea - Lemon Tea",
      "Artisan Tea - Caramel Tea",
      "Artisan Tea - Jasmine Tea",
      "Artisan Tea - Strawberry Tea",
      "Artisan Tea - Vanilla Tea",
      "Squash - Lemon",
      "Squash - Strawberry",
      "Squash - Lychee",
      "Squash - Blackcurrant",
      "Squash - Blue Curacao",
      "Ricebowl Bento - Chicken Egg Sambal",
      "Ricebowl Bento - Chicken Egg Sambal Matah",
      "Ricebowl Bento - Chicken Egg Teriyaki",
      "Ricebowl Bento - Chicken Egg Blackpepper",
      "Ricebowl Bento - Chicken Egg Saus Mentai",
      "Signature Bento - Nasi Telur Sambal Lamongan",
      "Signature Bento - Nasi Telur Sambal Geprek",
      "Signature Bento - Nasi Telur Sambal Bawang",
      "Signature Bento - Nasi Telur Sambal Matah",
      "Signature Bento - Nasi Telur Sambal Penyet",
      "Snack - Mendoan",
      "Snack - Tahu Walik",
      "Snack - Singkong Goreng",
      "Snack - French Fries",
      "Snack - Tahu Bakso",
      "Snack - Jamur Enoki",
      "Snack - Pisang Goreng",
      "Snack - Banana Crispy",
      "Snack - Cireng",
      "Roti Bakar - Cokelat",
      "Roti Bakar - Green Tea",
      "Roti Bakar - Keju",
      "Indomie - Mie Goreng",
      "Indomie - Mie Rebus",
      "Indomie - Mie Goreng Special",
      "Indomie - Mie Goreng Rendang",
    ]),
  },
  {
    id: "belikopi",
    nama: "Belikopi",
    deskripsi: "Pilihan roti bakar dan kopi dengan cita rasa khas Indonesia.",
    gambar: "/kopi/pro-belikopi.png",
    gambarKafe: "/kafe/belikopi.png",
    kategori: "Roti Bakar & Kopi Indonesia",
    lokasi: "BELIKOPI Malang Sukun",
    mapsUrl: "https://maps.app.goo.gl/6erC2QVfnCTuFtaS9",
    pilihan: buatPilihan([
      "Roti Bakar - Keju",
      "Roti Bakar - Susu",
      "Roti Bakar - Cokelat",
      "Kopi Tubruk",
      "Kopi Susu",
      "Kopi Gula Aren",
      "Kopi Jahe",
    ]),
  },
  {
    id: "chatten",
    nama: "Chatten",
    deskripsi: "Milk tea, teh, kopi, camilan, dan pizza.",
    gambar: "/kopi/pro-chatten.png",
    gambarKafe: "/kafe/chatten.png",
    kategori: "Minuman & Makanan",
    lokasi: "Chatten Cafe",
    mapsUrl: "https://maps.app.goo.gl/qURpozAvQcRNCJQMA",
    pilihan: buatPilihan([
      "Milk Tea",
      "Croissant",
      "Tea",
      "Green Tea",
      "Matcha",
      "Milk Shake",
      "Espresso",
      "Cappuccino",
      "Pizza",
    ]),
  },
  {
    id: "kopistudio",
    nama: "Kopi Studio 24",
    deskripsi: "Roti bakar tujuh rasa dan kopi Americano atau espresso.",
    gambar: "/kopi/pro-kopstud.png",
    gambarKafe: "/kafe/kopstud.png",
    kategori: "Roti Bakar & Kopi",
    lokasi: "Kopi Studio 24 Sawojajar",
    mapsUrl: "https://maps.app.goo.gl/XghipDbVbhTzDhW68",
    pilihan: buatPilihan([
      "Roti Bakar - Matcha",
      "Roti Bakar - Taro",
      "Roti Bakar - Cokelat",
      "Roti Bakar - Susu",
      "Roti Bakar - Keju",
      "Roti Bakar - Pisang",
      "Roti Bakar - Red Velvet",
      "Kopi - Americano",
      "Kopi - Espresso",
    ]),
  },
];

export function cariProduk(id: string) {
  return produk.find((item) => item.id === id);
}
