/** Wisata Jeep Garut — harga modal vendor; harga jual = modal + markup Nempo. */
export const JEEP_MARKUP = 0.2;

/** Naikkan harga modal dengan markup, dibulatkan ke atas ke kelipatan Rp 5.000. */
export function jeepSellPrice(vendorPrice: number, markup = JEEP_MARKUP) {
  return Math.ceil((vendorPrice * (1 + markup)) / 5000) * 5000;
}

export const formatRupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");

export const jeepGarut = {
  label: "WISATA JEEP GARUT",
  title: "Offroad jeep, pilih trek favoritmu",
  description: "Enam rute jeep di sekitar Garut, dari sunrise Gunung Guntur sampai trek ekstrem Gunung Cikuray. Satu jeep minimal 3 orang.",
  trips: [
    { name: "Sunrise Gunung Guntur", hours: 2, vendor: 170000, description: "Berangkat jam 5 pagi, menunggu sunrise di spot foto pertama Gunung Guntur, lalu keliling trek batu." },
    { name: "Gunung Guntur", hours: 2, vendor: 150000, recommended: true, description: "Fun offroad di lava Gunung Guntur dengan trek bebatuan dan spot foto yang cantik." },
    { name: "Hutan Pinus Cirorek", hours: 3, vendor: 185000, description: "Trek batu menembus hutan pinus Cirorek, udara sejuk dan banyak spot foto." },
    { name: "Curug Cihanyawar", hours: 3, vendor: 190000, description: "Pemandangan kebun teh dan curug, dengan tempat istirahat seperti camp di pinggir sungai." },
    { name: "Situ Cibeureum", hours: 4, vendor: 250000, description: "Danau jernih di ketinggian 2.124 mdpl yang dikelilingi hutan pinus rimbun." },
    { name: "Gunung Cikuray", hours: 4, vendor: 250000, description: "Trek lumayan ekstrem: batu, lumpur, kebun teh, Bukit Teletubbies, kebun jeruk, plus Curug Cihanyawar." },
  ],
  facilities: ["Armada + BBM", "Tiket masuk wisata", "Safety helmet", "Asuransi", "Free video sinematik (lebih dari 5 jeep)"],
  addonsTitle: "Tambahan (opsional)",
  addons: [
    { name: "Snack", note: "minimal 15 orang", vendor: 15000, perPerson: true },
    { name: "Makan", note: "harga mulai dari", vendor: 30000, perPerson: true },
    { name: "Fun game", note: "minimal 15 orang", vendor: 35000, perPerson: true },
    { name: "Fotografer", note: "all in + editing", vendor: 600000, perPerson: false },
    { name: "Fotografer + drone", note: "all in + editing", vendor: 1200000, perPerson: false },
    { name: "Foto + video sinematik", note: "pakai iPhone", vendor: 300000, perPerson: false },
  ],
  minimum: "1 jeep minimal 3 orang",
};
