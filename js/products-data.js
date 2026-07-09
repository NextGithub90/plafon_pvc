/**
 * PlafonPVC — Products Data Store
 * Tambah produk baru cukup dengan menambah satu object di array ini.
 */
const PRODUCTS_DATA = [
  {
    id: 'plafon-pvc',
    name: 'Plafon PVC Standard',
    category: 'Plafon PVC',
    categoryId: 'plafon-pvc-cat',
    tagline: 'Solusi Plafon Terjangkau, Tahan Lama untuk Hunian & Komersial',
    badge: 'Terlaris',
    badgeColor: '#2563EB',
    image: 'assets/images/hero_bg.jpg',
    imageFallbackGradient: 'linear-gradient(135deg,#2a4a6a,#3a7ab2)',
    gallery: [
      { src: 'assets/images/hero_bg.jpg', alt: 'Plafon PVC Standard tampak depan' },
      { src: 'assets/images/project_interior.jpg', alt: 'Aplikasi interior' },
      { src: 'assets/images/hero_bg.jpg', alt: 'Detail motif' },
    ],
    priceRange: 'Rp 35.000 – Rp 65.000 / lembar',
    priceNote: '*Harga tergantung motif & ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>Plafon PVC Standard dari PlafonPVC adalah pilihan terbaik untuk hunian dan bangunan komersial yang menginginkan tampilan bersih, modern, dan tahan lama. Dibuat dari bahan PVC premium grade-A yang telah melalui uji kualitas ketat.</p>
      <p>Material PVC kami anti-lembab sehingga tidak mudah berjamur, anti-rayap karena tidak mengandung komponen organik, serta ringan sehingga mudah dan cepat dipasang. Tersedia dalam puluhan pilihan motif dan warna mulai dari polos elegan hingga motif dekoratif yang mewah.</p>
      <p>Cocok untuk ruang tamu, kamar tidur, dapur, kamar mandi, toko, kantor, dan berbagai ruang komersial lainnya.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '20 cm × 600 cm' },
      { label: 'Ketebalan', value: '8 mm' },
      { label: 'Berat per Panel', value: '±1.8 kg' },
      { label: 'Material', value: 'PVC Grade-A' },
      { label: 'Finishing', value: 'UV Coating' },
      { label: 'Motif Tersedia', value: '40+ motif' },
      { label: 'Ketahanan Suhu', value: '-10°C s/d 60°C' },
      { label: 'Sertifikasi', value: 'SNI, ISO 9001' },
      { label: 'Garansi Produk', value: '10 Tahun' },
    ],
    installation: `
      <ol>
        <li><strong>Persiapan Rangka:</strong> Pasang rangka besi hollow atau kayu furring setiap 60cm.</li>
        <li><strong>Pemasangan List:</strong> Pasang list tepi (cornice) di seluruh keliling ruangan.</li>
        <li><strong>Pemasangan Panel:</strong> Kunci panel pertama di sudut, lanjutkan dengan sistem klik antar panel.</li>
        <li><strong>Finishing:</strong> Pasang list penutup di ujung dan bersihkan dengan lap kering.</li>
        <li><strong>Waktu Pemasangan:</strong> ±2–4 jam untuk ruangan 20m².</li>
      </ol>
    `,
    features: [
      { icon: 'shield', title: 'Anti Lembab & Jamur', desc: 'Cocok untuk area dapur, kamar mandi, dan iklim tropis.' },
      { icon: 'bolt', title: 'Pemasangan Cepat', desc: 'Sistem klik interlocking, tidak perlu lem atau paku.' },
      { icon: 'palette', title: '40+ Pilihan Motif', desc: 'Dari polos elegan hingga motif kayu dan marmer.' },
      { icon: 'recycle', title: 'Ramah Lingkungan', desc: 'Material daur ulang, bebas formaldehyde.' },
      { icon: 'fire', title: 'Tahan Panas', desc: 'Tidak melengkung hingga suhu 60°C.' },
      { icon: 'star', title: 'Garansi 10 Tahun', desc: 'Jaminan kualitas dari produsen langsung.' },
    ],
    relatedProducts: ['wpc', 'wallboard', 'teak-grain'],
  },
  {
    id: 'wpc',
    name: 'WPC Ceiling Panel',
    category: 'WPC',
    categoryId: 'wpc-cat',
    tagline: 'Tampilan Kayu Alami, Ketahanan Material Modern',
    badge: 'Premium',
    badgeColor: '#7B5E2A',
    image: 'assets/images/wpc_panel.jpg',
    imageFallbackGradient: 'linear-gradient(135deg,#4a3728,#7a5c42)',
    gallery: [
      { src: 'assets/images/wpc_panel.jpg', alt: 'WPC Ceiling Panel tampak depan' },
      { src: 'assets/images/project_interior.jpg', alt: 'Aplikasi interior WPC' },
      { src: 'assets/images/wpc_panel.jpg', alt: 'Detail tekstur kayu' },
    ],
    priceRange: 'Rp 75.000 – Rp 120.000 / lembar',
    priceNote: '*Harga tergantung motif & ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>WPC (Wood Plastic Composite) Ceiling Panel menggabungkan keindahan estetika kayu alami dengan keunggulan material plastik modern. Produk unggulan kami untuk hunian mewah, resort, restoran, dan bangunan komersial premium.</p>
      <p>Dengan teknologi ekstrusi terkini, setiap panel memiliki tekstur serat kayu yang realistis namun bebas dari kekurangan kayu asli seperti retak, lapuk, atau dimakan rayap. Panel WPC kami 100% waterproof, sehingga sempurna untuk area outdoor maupun semi-outdoor.</p>
      <p>Tersedia dalam berbagai tone kayu populer: Natural Oak, Dark Walnut, Teak Brown, Ash Grey, dan banyak lagi.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '15 cm × 290 cm' },
      { label: 'Ketebalan', value: '12 mm' },
      { label: 'Berat per Panel', value: '±2.4 kg' },
      { label: 'Komposisi', value: '60% Wood Fiber + 40% PVC' },
      { label: 'Finishing', value: 'Emboss Wood Texture' },
      { label: 'Motif Tersedia', value: '20+ tone kayu' },
      { label: 'Ketahanan Air', value: '100% Waterproof' },
      { label: 'Sertifikasi', value: 'CE, ISO 9001, SGS' },
      { label: 'Garansi Produk', value: '15 Tahun' },
    ],
    installation: `
      <ol>
        <li><strong>Persiapan Rangka:</strong> Gunakan rangka aluminium khusus WPC atau hollow besi galvanis.</li>
        <li><strong>Pemasangan Clip:</strong> Pasang clip/kancing stainless setiap 40cm pada rangka.</li>
        <li><strong>Pemasangan Panel:</strong> Masukkan panel ke dalam clip dari sisi tepi, tekan hingga bunyi klik.</li>
        <li><strong>Finishing:</strong> Pasang end-cap aluminium di ujung panel untuk tampilan rapi.</li>
        <li><strong>Waktu Pemasangan:</strong> ±3–5 jam untuk ruangan 20m².</li>
      </ol>
    `,
    features: [
      { icon: 'tree', title: 'Tekstur Kayu Realistis', desc: 'Emboss texture yang menyerupai serat kayu asli.' },
      { icon: 'droplet', title: '100% Waterproof', desc: 'Aman untuk area basah, kolam renang, dan outdoor.' },
      { icon: 'shield', title: 'Anti Rayap & Jamur', desc: 'Tidak mengandung bahan organik yang bisa dimakan rayap.' },
      { icon: 'sun', title: 'Tahan UV', desc: 'Warna tidak pudar meski terkena sinar matahari langsung.' },
      { icon: 'leaf', title: 'Eco Friendly', desc: 'Menggunakan wood fiber dari sumber yang berkelanjutan.' },
      { icon: 'star', title: 'Garansi 15 Tahun', desc: 'Garansi terlama di kelasnya.' },
    ],
    relatedProducts: ['plafon-pvc', 'pvc-eksterior', 'teak-grain'],
  },
  {
    id: 'pvc-eksterior',
    name: 'PVC Panel Eksterior',
    category: 'PVC Eksterior',
    categoryId: 'exterior-cat',
    tagline: 'Panel Fasad & Dinding Luar yang Kuat Menghadapi Cuaca Ekstrem',
    badge: 'Outdoor Ready',
    badgeColor: '#3a5a2a',
    image: 'assets/images/vinyl_panel.jpg',
    imageFallbackGradient: 'linear-gradient(135deg,#3a5a2a,#62942a)',
    gallery: [
      { src: 'assets/images/vinyl_panel.jpg', alt: 'PVC Panel Eksterior tampak depan' },
      { src: 'assets/images/hero_bg.jpg', alt: 'Aplikasi fasad eksterior' },
      { src: 'assets/images/vinyl_panel.jpg', alt: 'Detail material' },
    ],
    priceRange: 'Rp 55.000 – Rp 95.000 / lembar',
    priceNote: '*Harga tergantung motif & ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>PVC Panel Eksterior dirancang khusus untuk penggunaan di luar ruangan — fasad bangunan, dinding luar, kanopi, carport, dan berbagai aplikasi eksterior lainnya. Material ini mampu bertahan terhadap cuaca tropis Indonesia yang ekstrem.</p>
      <p>Dilengkapi lapisan UV stabilizer khusus yang mencegah pemudaran warna akibat paparan sinar matahari. Ketebalan panel yang lebih besar dibanding plafon standar membuatnya tahan terhadap benturan dan tekanan angin.</p>
      <p>Proses pemasangan yang mudah dengan sistem interlocking membuat panel ini bisa dipasang dengan cepat tanpa keahlian khusus, menghemat biaya tenaga kerja secara signifikan.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '25 cm × 600 cm' },
      { label: 'Ketebalan', value: '10 mm' },
      { label: 'Berat per Panel', value: '±2.1 kg' },
      { label: 'Material', value: 'PVC UV-Stabilized' },
      { label: 'Finishing', value: 'Anti-UV Coating' },
      { label: 'Motif Tersedia', value: '25+ motif' },
      { label: 'Ketahanan Suhu', value: '-20°C s/d 70°C' },
      { label: 'Sertifikasi', value: 'SNI, ASTM, ISO' },
      { label: 'Garansi Produk', value: '12 Tahun' },
    ],
    installation: `
      <ol>
        <li><strong>Persiapan Dinding:</strong> Pastikan permukaan dinding bersih dan rata. Pasang rangka hollow besi setiap 50cm.</li>
        <li><strong>Pemasangan Starter:</strong> Pasang starter strip di bagian bawah atau tepi sebagai titik awal.</li>
        <li><strong>Pemasangan Panel:</strong> Kunci panel ke starter strip dan lanjutkan ke atas menggunakan sistem interlocking.</li>
        <li><strong>Finishing:</strong> Pasang end cap dan sealant di bagian sambungan untuk mencegah air masuk.</li>
        <li><strong>Waktu Pemasangan:</strong> ±4–6 jam untuk area 20m².</li>
      </ol>
    `,
    features: [
      { icon: 'sun', title: 'Anti UV', desc: 'Lapisan UV stabilizer khusus, warna tahan hingga 12 tahun.' },
      { icon: 'droplet', title: 'Tahan Hujan', desc: 'Sistem interlocking rapat, air tidak meresap.' },
      { icon: 'shield', title: 'Tahan Benturan', desc: 'Material lebih tebal dan rigid untuk area eksterior.' },
      { icon: 'wind', title: 'Tahan Angin', desc: 'Diuji pada beban angin hingga 120 km/jam.' },
      { icon: 'palette', title: '25+ Motif', desc: 'Tersedia motif batu, kayu, polos, dan dekoratif.' },
      { icon: 'star', title: 'Garansi 12 Tahun', desc: 'Garansi khusus untuk pemakaian eksterior.' },
    ],
    relatedProducts: ['wpc', 'plafon-pvc', 'wallboard'],
  },
  {
    id: 'wallboard',
    name: 'Wallboard PVC',
    category: 'Wallboard',
    categoryId: 'wallboard-cat',
    tagline: 'Panel Dinding Interior Premium untuk Tampilan Elegan & Minimalis',
    badge: 'Populer',
    badgeColor: '#6D28D9',
    image: 'assets/images/wallboard_panel.jpg',
    imageFallbackGradient: 'linear-gradient(135deg,#2c2c5e,#4a4aa8)',
    gallery: [
      { src: 'assets/images/wallboard_panel.jpg', alt: 'Wallboard PVC tampak depan' },
      { src: 'assets/images/project_interior.jpg', alt: 'Aplikasi ruang tamu' },
      { src: 'assets/images/wallboard_panel.jpg', alt: 'Detail panel' },
    ],
    priceRange: 'Rp 45.000 – Rp 85.000 / lembar',
    priceNote: '*Harga tergantung motif & ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>Wallboard PVC adalah solusi modern untuk dinding interior yang ingin tampil elegan tanpa biaya cat atau wallpaper yang mahal. Panel dinding ini memberikan tampilan clean dan minimalis yang kini sangat populer di desain interior modern.</p>
      <p>Permukaan wallboard kami tersedia dalam berbagai finish: matte, glossy, dan semi-gloss. Motif beragam mulai dari marble putih mewah, concrete industrial, hingga kayu natural yang hangat. Pemasangan mudah langsung di atas dinding existing tanpa perlu bongkar plester.</p>
      <p>Sangat cocok untuk aksen dinding ruang tamu, headboard kamar tidur, latar belakang TV, dinding toko, reception kantor, dan berbagai aplikasi interior lainnya.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '20 cm × 300 cm' },
      { label: 'Ketebalan', value: '7 mm' },
      { label: 'Berat per Panel', value: '±1.5 kg' },
      { label: 'Material', value: 'PVC High-Gloss Grade' },
      { label: 'Finishing', value: 'Matte / Glossy / Semi-Gloss' },
      { label: 'Motif Tersedia', value: '60+ motif' },
      { label: 'Ketahanan Gores', value: 'Class 3 Scratch Resistant' },
      { label: 'Sertifikasi', value: 'GREENGUARD, ISO 9001' },
      { label: 'Garansi Produk', value: '8 Tahun' },
    ],
    installation: `
      <ol>
        <li><strong>Persiapan Dinding:</strong> Bersihkan permukaan dinding, pastikan kering dan rata.</li>
        <li><strong>Pemasangan Rangka (Opsional):</strong> Bisa langsung di dinding dengan lem konstruksi, atau dengan rangka hollow untuk hasil lebih presisi.</li>
        <li><strong>Pemasangan Panel:</strong> Oleskan lem konstruksi secara zig-zag di belakang panel, tempel dan tekan rata.</li>
        <li><strong>Finishing:</strong> Pasang list sudut aluminium di setiap sudut untuk tampilan profesional.</li>
        <li><strong>Waktu Pemasangan:</strong> ±2–3 jam untuk area 15m².</li>
      </ol>
    `,
    features: [
      { icon: 'sparkles', title: '60+ Pilihan Motif', desc: 'Koleksi terbesar di kelasnya, update motif setiap kuartal.' },
      { icon: 'shield', title: 'Anti Gores Class 3', desc: 'Permukaan tahan goresan untuk pemakaian jangka panjang.' },
      { icon: 'droplet', title: 'Mudah Dibersihkan', desc: 'Cukup lap basah, tidak perlu produk pembersih khusus.' },
      { icon: 'zap', title: 'Pasang Cepat', desc: 'Tidak perlu bongkar dinding existing, hemat waktu & biaya.' },
      { icon: 'volume-x', title: 'Insulasi Suara', desc: 'Membantu meredam kebisingan dari luar ruangan.' },
      { icon: 'star', title: 'Garansi 8 Tahun', desc: 'Termasuk garansi warna dan permukaan panel.' },
    ],
    relatedProducts: ['plafon-pvc', 'granite-dark', 'wpc'],
  },
  {
    id: 'granite-dark',
    name: 'Motif Granite Dark',
    category: 'Plafon PVC',
    categoryId: 'plafon-pvc-cat',
    tagline: 'Keanggunan Granit Hitam untuk Interior Modern & Mewah',
    badge: 'Eksklusif',
    badgeColor: '#1F2937',
    image: null,
    imageFallbackGradient: 'linear-gradient(135deg,#2c2c2c,#4a4a4a)',
    gallery: [],
    priceRange: 'Rp 55.000 – Rp 75.000 / lembar',
    priceNote: '*Harga tergantung ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>Motif Granite Dark menghadirkan nuansa granit hitam yang mewah dan elegan ke dalam ruangan Anda. Dengan teknik cetak digital resolusi tinggi, detail tekstur batu granit terlihat sangat realistis namun dengan bobot yang jauh lebih ringan dan harga yang lebih terjangkau.</p>
      <p>Cocok untuk interior bergaya industrial modern, luxury minimalist, maupun contemporary. Sering digunakan sebagai aksen plafon di ruang meeting, lobi hotel, restoran fine dining, dan showroom premium.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '20 cm × 600 cm' },
      { label: 'Ketebalan', value: '8 mm' },
      { label: 'Material', value: 'PVC Grade-A' },
      { label: 'Finishing', value: 'Digital Print + UV Coating' },
      { label: 'Tone Warna', value: 'Dark Charcoal, Midnight Black' },
      { label: 'Garansi Produk', value: '10 Tahun' },
    ],
    installation: `
      <ol>
        <li>Sama dengan pemasangan Plafon PVC Standard.</li>
        <li>Disarankan pasang di rangka besi hollow untuk hasil terbaik.</li>
        <li>Hindari paparan langsung sinar matahari (untuk area indoor).</li>
      </ol>
    `,
    features: [
      { icon: 'sparkles', title: 'Cetak Digital HD', desc: 'Resolusi tinggi, tekstur granit sangat realistis.' },
      { icon: 'palette', title: 'Tone Gelap Eksklusif', desc: 'Pilihan warna gelap yang sulit ditemukan di pasaran.' },
      { icon: 'shield', title: 'UV Coating', desc: 'Warna tahan lama meski di bawah pencahayaan lampu terang.' },
      { icon: 'star', title: 'Garansi 10 Tahun', desc: 'Termasuk garansi kestabilan warna.' },
    ],
    relatedProducts: ['plafon-pvc', 'teak-grain', 'wallboard'],
  },
  {
    id: 'teak-grain',
    name: 'Motif Teak Grain',
    category: 'Plafon PVC',
    categoryId: 'plafon-pvc-cat',
    tagline: 'Kehangatan Kayu Jati untuk Interior yang Terasa Natural & Nyaman',
    badge: 'Best Seller',
    badgeColor: '#92400E',
    image: null,
    imageFallbackGradient: 'linear-gradient(135deg,#5C3317,#8B5E3C)',
    gallery: [],
    priceRange: 'Rp 50.000 – Rp 70.000 / lembar',
    priceNote: '*Harga tergantung ukuran. Hubungi kami untuk penawaran terbaik.',
    description: `
      <p>Motif Teak Grain menghadirkan kehangatan dan keindahan serat kayu jati yang ikonik. Dengan pola serat kayu yang natural dan warna cokelat hangat yang khas, panel ini menciptakan atmosfer ruangan yang nyaman dan premium.</p>
      <p>Cocok untuk hunian bergaya tropical modern, Scandinavian, Japandi, maupun klasik kontemporer. Banyak digunakan di kamar tidur, ruang keluarga, villa, dan resort yang ingin nuansa alam.</p>
    `,
    specs: [
      { label: 'Ukuran Panel', value: '20 cm × 600 cm' },
      { label: 'Ketebalan', value: '8 mm' },
      { label: 'Material', value: 'PVC Grade-A' },
      { label: 'Finishing', value: 'Emboss Wood + UV Coating' },
      { label: 'Tone Warna', value: 'Natural Teak, Golden Brown, Dark Teak' },
      { label: 'Garansi Produk', value: '10 Tahun' },
    ],
    installation: `
      <ol>
        <li>Sama dengan pemasangan Plafon PVC Standard.</li>
        <li>Perhatikan arah serat kayu agar tampilan konsisten.</li>
        <li>Panel berurutan dari batch yang sama untuk keseragaman warna.</li>
      </ol>
    `,
    features: [
      { icon: 'tree', title: 'Serat Kayu Realistis', desc: 'Emboss texture mengikuti pola serat kayu jati asli.' },
      { icon: 'palette', title: '3 Pilihan Tone', desc: 'Natural, Golden Brown, dan Dark Teak untuk berbagai selera.' },
      { icon: 'shield', title: 'Anti Lembab', desc: 'Tidak seperti kayu asli, tidak lapuk meski di area lembab.' },
      { icon: 'star', title: 'Best Seller', desc: 'Motif paling diminati di seluruh koleksi kami.' },
    ],
    relatedProducts: ['wpc', 'plafon-pvc', 'granite-dark'],
  },
];

/**
 * Helper: cari produk berdasarkan id
 */
function getProductById(id) {
  return PRODUCTS_DATA.find(p => p.id === id) || null;
}

/**
 * Helper: cari beberapa produk berdasarkan array id
 */
function getProductsByIds(ids) {
  return ids.map(id => getProductById(id)).filter(Boolean);
}
