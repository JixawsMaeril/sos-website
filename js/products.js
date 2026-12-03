/**
 * SOS Product Catalog Data
 * ---------------------------------------------------------------------------
 * Skema mengacu pada PRD.md FR-04:
 * - id           : string unik (wajib)
 * - name         : string nama produk (wajib)
 * - price        : number dalam IDR | null (isi angka jika harga sudah final)
 * - images       : string[] minimal 1 path gambar (wajib)
 * - description  : string deskripsi / filosofi edisi
 * - batch        : string | null (opsional — metadata sekunder, bukan navigasi)
 * - availability : string | null (HANYA diisi jika status stok terverifikasi)
 * - sizeOptions  : string[] | null (opsional)
 * - orderMessage : string | null (opsional, override pesan WhatsApp khusus produk)
 * - isPlaceholder: boolean
 */
window.SOS_PRODUCTS = [
  {
    id: "sos-xxix",
    name: "Edisi XXIX",
    price: 75000,
    images: ["assets/images/products/XXIX.webp"],
    description:
      "Refleksi tentang keterasingan dan kerentanan di tengah bisingnya dunia—ketika seruan paling jujur justru lahir dari ruang sunyi.",
    batch: null,
    availability: null,
    sizeOptions: null,
    orderMessage: null,
    isPlaceholder: false,
  },
  {
    id: "sos-xxiv",
    name: "Edisi XXIV",
    price: 75000,
    images: ["assets/images/products/XXIV.webp"],
    description:
      "Manifestasi pergulatan batin, kecemasan, dan malam-malam panjang yang kerap disembunyikan—mengubah beban pikiran menjadi pernyataan yang berani dipakai.",
    batch: null,
    availability: null,
    sizeOptions: null,
    orderMessage: null,
    isPlaceholder: false,
  },
  {
    id: "sos-iv",
    name: "Edisi IV",
    price: 75000,
    images: ["assets/images/products/IV.webp"],
    description:
      "Seruan inti dari Save Our Souls: tetap berdiri dan menjaga jati diri di tengah pusaran kekacauan yang terus berputar.",
    batch: null,
    availability: null,
    sizeOptions: null,
    orderMessage: null,
    isPlaceholder: false,
  },
  {
    id: "sos-xi",
    name: "Edisi XI",
    price: 75000,
    images: ["assets/images/products/XI.webp"],
    description:
      "Simbol energi mentah, kesadaran yang menyala, dan denyut hidup yang terus mengalir—pengingat bahwa di balik tubuh yang rapuh selalu ada daya untuk bangkit.",
    batch: null,
    availability: null,
    sizeOptions: null,
    orderMessage: null,
    isPlaceholder: false,
  },
];
