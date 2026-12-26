// Layanan spesifik (/layanan/[id]) selain 3 layanan utama di servicePages.ts.
// Hanya pekerjaan yang ada di proyek, katalog, atau brosur AKAA. Tanpa harga/garansi karangan.
// File ini tidak boleh mengimpor data lain: dibaca langsung oleh scripts/og-images.mjs.

export type SpecialtyGroup = 'bangun' | 'interior' | 'material';

export type Specialty = {
  slug: string;
  group: SpecialtyGroup;
  name: string;
  /** Judul h1 */
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Foto kepala halaman & gambar share (path di public/) */
  image: string;
  scopeTitle: string;
  scope: readonly string[];
  checksTitle: string;
  checks: readonly { title: string; text: string }[];
  /** Slug proyek nyata yang relevan */
  projects: readonly string[];
  faqs: readonly { q: string; a: string }[];
  /** Slug layanan lain (utama atau spesifik) */
  related: readonly string[];
  /** Slug panduan terkait */
  guide?: string;
  /** Lanjutan kalimat "saya ingin tanya soal ..." di pesan WhatsApp */
  ask: string;
};

export const specialtyGroups: Record<SpecialtyGroup, string> = {
  bangun: 'Bangun & renovasi',
  interior: 'Interior',
  material: 'Material & bongkaran',
};

const foto = (slug: string, n: string) => `/images/proyek/${slug}/${n}.webp`;

export const specialties: readonly Specialty[] = [
  {
    slug: 'bangun-villa',
    group: 'bangun',
    name: 'Bangun Villa',
    title: 'Jasa bangun villa Bogor & Jabodetabek',
    metaTitle: 'Jasa Bangun Villa Bogor & Jabodetabek | AKAA Construction',
    metaDescription:
      'Kontraktor villa dengan proyek berjalan di Rancamaya, Bogor. Lihat progres dari struktur sampai atap. Free konsultasi dan survei lahan.',
    intro:
      'Villa sering dibangun saat pemiliknya tinggal di kota lain. Karena itu progres perlu bisa dipantau dari jauh. Pada SN House Villa di Rancamaya, Bogor, setiap tahap kami foto dan bagikan, dari pekerjaan struktur sampai rangka atap.',
    image: foto('sn-house-rancamaya', '15'),
    scopeTitle: 'Pekerjaan pada proyek villa',
    scope: [
      'Pondasi, sloof, dan kolom',
      'Pembesian dan pengecoran dak',
      'Dinding bata dan plester',
      'Rangka dan penutup atap',
      'Instalasi pipa dan kabel',
      'Penggalian area kolam renang',
    ],
    checksTitle: 'Yang dilihat saat survei lahan villa',
    checks: [
      {
        title: 'Kemiringan tanah',
        text: 'Lahan miring memengaruhi bentuk pondasi, kebutuhan dinding penahan, dan posisi lantai terbawah.',
      },
      {
        title: 'Akses kendaraan',
        text: 'Lebar jalan dan tanjakan menentukan apakah truk material dan mixer beton bisa sampai ke lokasi.',
      },
      {
        title: 'Aliran air hujan',
        text: 'Arah air perlu diketahui sejak awal supaya tidak mengarah ke bangunan atau tetangga di bawahnya.',
      },
      {
        title: 'Aturan kawasan',
        text: 'Banyak kawasan villa punya ketentuan sendiri soal ketinggian, fasad, dan jam kerja proyek.',
      },
    ],
    projects: ['sn-house-rancamaya'],
    faqs: [
      {
        q: 'Apakah progres villa bisa dipantau dari luar kota?',
        a: 'Bisa. Progres didokumentasikan dan dibagikan berkala. Contohnya bisa dilihat di halaman proyek SN House Villa, lengkap dengan tanggal tiap tahap.',
      },
      {
        q: 'Apakah kolam renang bisa dikerjakan sekalian?',
        a: 'Pada SN House, area kolam renang ikut dikerjakan bersama bangunannya. Sampaikan kebutuhan kolam sejak awal agar masuk ke gambar dan RAB.',
      },
    ],
    related: ['bangun-rumah', 'beton-readymix', 'kanopi-gazebo'],
    guide: 'cara-membaca-rab',
    ask: 'pembangunan villa',
  },
  {
    slug: 'tambah-lantai',
    group: 'bangun',
    name: 'Tambah Lantai',
    title: 'Jasa tambah lantai & tingkat rumah',
    metaTitle: 'Jasa Tambah Lantai Rumah Cibubur & Jabodetabek | AKAA',
    metaDescription:
      'Rumah satu lantai mau ditingkat? AKAA cek struktur lama dulu, lalu susun RAB. Lihat proyek tambah lantai 2 dan lantai roof kami.',
    intro:
      'Menambah lantai berarti menambah beban pada rumah yang sudah berdiri. Jadi pertanyaan pertama bukan soal denah, melainkan sanggup atau tidaknya pondasi dan kolom yang ada. Kami mulai dari pengecekan itu sebelum bicara desain dan biaya.',
    image: foto('renovasi-rumah-office', '02'),
    scopeTitle: 'Lingkup tambah lantai',
    scope: [
      'Pengecekan struktur yang ada',
      'Perkuatan kolom bila dibutuhkan',
      'Bekisting dan pembesian dak',
      'Pengecoran lantai atas dan roof',
      'Dinding, tangga, dan atap baru',
      'Penyambungan pipa dan listrik',
    ],
    checksTitle: 'Yang menentukan bisa tidaknya rumah ditingkat',
    checks: [
      {
        title: 'Ukuran pondasi dan kolom',
        text: 'Bila gambar rumah lama tidak ada, sebagian pondasi atau kolom mungkin perlu dibuka untuk melihat ukuran sebenarnya.',
      },
      {
        title: 'Letak tangga',
        text: 'Tangga memakan ruang di dua lantai sekaligus, jadi posisinya perlu diputuskan paling awal.',
      },
      {
        title: 'Posisi kamar mandi atas',
        text: 'Paling mudah bila berada di atas kamar mandi bawah, karena jalur pipanya pendek dan gampang dirawat.',
      },
      {
        title: 'Rumah ditempati atau dikosongkan',
        text: 'Saat atap lama dibuka, penghuni sebaiknya tidak berada di area kerja. Ini perlu masuk ke jadwal.',
      },
    ],
    projects: ['renovasi-rumah-office', 'sn-house-rancamaya'],
    faqs: [
      {
        q: 'Apakah semua rumah satu lantai bisa ditingkat?',
        a: 'Tidak selalu. Tergantung pondasi, kolom, dan kondisi tanah. Karena itu perlu dilihat langsung saat survei, dan bila perlu dihitung oleh ahli struktur.',
      },
      {
        q: 'Apakah tambah lantai perlu izin?',
        a: 'Menambah lantai mengubah struktur bangunan, jadi umumnya perlu Persetujuan Bangunan Gedung (PBG). Pastikan ke dinas setempat sebelum mulai.',
      },
      {
        q: 'Bisakah hanya sebagian yang ditingkat?',
        a: 'Bisa dipertimbangkan, misalnya hanya di atas dapur atau carport. Struktur di bagian itu tetap harus dicek lebih dulu.',
      },
    ],
    related: ['renovasi', 'beton-readymix', 'bongkar-buang-puing'],
    guide: 'cek-sebelum-tambah-lantai',
    ask: 'tambah lantai rumah',
  },
  {
    slug: 'perbaikan-atap-bocor',
    group: 'bangun',
    name: 'Perbaikan Atap Bocor & Rembesan',
    title: 'Jasa perbaikan atap bocor & rembesan',
    metaTitle: 'Jasa Perbaikan Atap Bocor Cibubur & Jabodetabek | AKAA',
    metaDescription:
      'Plafon bernoda, dinding lembap, atau dak merembes? AKAA cari sumber bocornya dulu sebelum memperbaiki. Free survei lokasi.',
    intro:
      'Noda di plafon jarang berada tepat di bawah titik bocor. Air bisa merambat lewat rangka atau dak sebelum menetes di tempat lain. Kami menelusuri sumbernya dulu supaya yang diperbaiki penyebabnya, bukan hanya bekas nodanya.',
    image: foto('perbaikan-kebocoran', '01'),
    scopeTitle: 'Yang bisa kami bantu',
    scope: [
      'Atap dan talang bocor',
      'Rembesan di dak beton',
      'Dinding lembap dan cat mengelupas',
      'Rembesan dari kamar mandi atas',
      'Bukaan perawatan (manhole) pompa air',
      'Perapian plafon setelah perbaikan',
    ],
    checksTitle: 'Cara kami menelusuri bocor',
    checks: [
      {
        title: 'Kapan air muncul',
        text: 'Bocor yang hanya muncul saat hujan mengarah ke atap atau dinding luar. Bila muncul setiap hari, pipa lebih patut dicurigai.',
      },
      {
        title: 'Sambungan dan tepian',
        text: 'Pertemuan atap dengan dinding, sekitar talang, dan tepi dak adalah titik yang paling sering bermasalah.',
      },
      {
        title: 'Kemiringan dak',
        text: 'Dak yang menggenang akan terus mengirim air ke bawah walaupun lapisannya baru.',
      },
      {
        title: 'Kondisi rangka',
        text: 'Kayu lapuk atau besi berkarat perlu ditangani sebelum penutup atap dipasang kembali.',
      },
    ],
    projects: ['perbaikan-kebocoran'],
    faqs: [
      {
        q: 'Apa yang perlu dikirim lewat WhatsApp sebelum survei?',
        a: 'Foto noda atau tetesan, foto atap atau dak di atasnya bila aman diambil, dan keterangan kapan air muncul. Jangan naik ke atap yang licin.',
      },
      {
        q: 'Apakah cukup dilapisi cat antibocor?',
        a: 'Kadang cukup, kadang tidak. Bila penyebabnya retak struktur, talang, atau pipa, pelapisan saja tidak menyelesaikan masalah.',
      },
    ],
    related: ['renovasi', 'cat-washpaint-epoxy', 'tambah-lantai'],
    guide: 'penyebab-atap-bocor',
    ask: 'perbaikan atap bocor atau rembesan',
  },
  {
    slug: 'pasang-lantai-granit',
    group: 'bangun',
    name: 'Pasang Lantai Granit & Marmer',
    title: 'Jasa pasang lantai granit & marmer',
    metaTitle: 'Jasa Pasang Granit & Marmer Bekasi, Jabodetabek | AKAA',
    metaDescription:
      'Pemasangan granit dan marmer untuk lantai, dinding, dan meja dapur. Lihat proyek granit Black Galaxy kami di Bekasi.',
    intro:
      'Granit gelap yang mengilap memantulkan cahaya, sehingga selisih tinggi sekecil apa pun langsung terlihat. Di proyek granit Black Galaxy di Bekasi, kerataan dan garis nat menjadi hal yang paling diperhatikan. Material dan pemasangannya bisa kami bantu sekaligus.',
    image: foto('granit-black-galaxy-bekasi', '01'),
    scopeTitle: 'Yang bisa dikerjakan',
    scope: [
      'Lantai rumah dan koridor gedung',
      'Pelapis dinding',
      'Meja dapur dan backsplash',
      'Pembongkaran lantai lama',
      'Perataan permukaan dasar',
      'Bantuan pilih motif dan ukuran',
    ],
    checksTitle: 'Hal yang dicek sebelum memasang',
    checks: [
      {
        title: 'Kerataan lantai dasar',
        text: 'Permukaan yang bergelombang diratakan dulu. Bila dipaksakan, ubin mudah kopong dan retak.',
      },
      {
        title: 'Tinggi lantai akhir',
        text: 'Lantai baru menambah ketebalan. Pintu, ambang, dan anak tangga pertama perlu ikut dihitung.',
      },
      {
        title: 'Arah potongan',
        text: 'Pola disusun agar potongan kecil jatuh di sisi yang tidak terlihat, bukan di tengah pintu masuk.',
      },
      {
        title: 'Cadangan bahan',
        text: 'Batu alam punya corak berbeda tiap kiriman, jadi bahan dan cadangannya sebaiknya dipesan bersamaan.',
      },
    ],
    projects: ['granit-black-galaxy-bekasi', 'renovasi-harvest-city'],
    faqs: [
      {
        q: 'Bisakah granit dipasang di atas keramik lama?',
        a: 'Pada sebagian kasus bisa, asalkan keramik lama rata, tidak kopong, dan tambahan tingginya tidak mengganggu pintu. Ini dicek saat survei.',
      },
      {
        q: 'Apakah AKAA menyediakan granitnya juga?',
        a: 'Ya, granit dan marmer ada di katalog material kami. Sebutkan motif, ukuran, dan luas area untuk ditanyakan ketersediaannya.',
      },
    ],
    related: ['kitchen-set', 'renovasi', 'cat-washpaint-epoxy'],
    guide: 'memilih-lantai-rumah',
    ask: 'pemasangan granit atau marmer',
  },
  {
    slug: 'cat-washpaint-epoxy',
    group: 'bangun',
    name: 'Cat, Washpaint & Epoxy',
    title: 'Jasa cat rumah, washpaint & lantai epoxy',
    metaTitle: 'Jasa Cat Rumah, Washpaint & Epoxy Bekasi | AKAA',
    metaDescription:
      'Pengecatan rumah dan gedung, dinding washpaint, dan lantai epoxy di Bekasi dan Jabodetabek. Lihat hasil proyek kami, lalu survei gratis.',
    intro:
      'Hasil cat ditentukan sebelum kaleng cat dibuka: dinding yang lembap, berkapur, atau retak akan membuat lapisan baru cepat rusak. Kami sudah mengerjakan dinding washpaint dan lantai epoxy di Bekasi, serta persiapan pengecatan fasad gedung di Sudirman.',
    image: foto('washpaint-epoxy-bekasi', '01'),
    scopeTitle: 'Pilihan pekerjaan',
    scope: [
      'Cat interior dan eksterior',
      'Dinding washpaint',
      'Lantai epoxy',
      'Persiapan fasad panel ACP',
      'Perbaikan retak rambut dan plamir',
      'Perlindungan lantai dan perabot',
    ],
    checksTitle: 'Yang kami lihat pada permukaannya',
    checks: [
      {
        title: 'Kelembapan',
        text: 'Dinding yang masih menyerap air harus dibereskan sumbernya dulu. Cat baru di atas dinding basah akan menggelembung.',
      },
      {
        title: 'Lapisan lama',
        text: 'Cat yang masih menempel kuat bisa ditimpa. Yang sudah mengapur atau mengelupas perlu dikerok.',
      },
      {
        title: 'Kondisi beton untuk epoxy',
        text: 'Lantai beton perlu kering, bersih, dan cukup kasar supaya epoxy bisa melekat.',
      },
      {
        title: 'Akses ketinggian',
        text: 'Fasad tinggi butuh perancah atau alat bantu, dan itu ikut memengaruhi jadwal serta biaya.',
      },
    ],
    projects: ['washpaint-epoxy-bekasi', 'fasad-gedung-sudirman'],
    faqs: [
      {
        q: 'Apa itu lantai epoxy?',
        a: 'Lapisan resin di atas beton yang hasilnya mengilap dan tanpa nat. Sering dipilih untuk koridor, garasi, gudang, atau ruang kerja karena mudah dibersihkan.',
      },
      {
        q: 'Bisakah rumah tetap ditempati saat dicat?',
        a: 'Umumnya bisa bila dikerjakan per ruangan. Untuk epoxy, area harus dikosongkan sampai lapisannya kering.',
      },
    ],
    related: ['renovasi', 'perbaikan-atap-bocor', 'pasang-lantai-granit'],
    guide: 'urutan-renovasi-rumah',
    ask: 'pengecatan, washpaint, atau epoxy',
  },
  {
    slug: 'kanopi-gazebo',
    group: 'bangun',
    name: 'Kanopi & Gazebo',
    title: 'Jasa kanopi, gazebo & pintu sliding',
    metaTitle: 'Jasa Kanopi & Gazebo Jakarta, Cibubur | AKAA Construction',
    metaDescription:
      'Kanopi membran, kanopi bambu, gazebo rangka baja, dan pintu sliding kayu. Lihat proyek AKAA di Jakarta dan minta survei gratis.',
    intro:
      'Teras yang panas atau halaman yang jarang dipakai bisa jadi ruang baru dengan penutup yang tepat. Kami pernah memasang kanopi membran untuk gedung yayasan, kanopi bambu untuk area yoga, dan gazebo rangka baja di taman sebuah kafe.',
    image: foto('gazebo-interior-cafe-jakarta', '01'),
    scopeTitle: 'Yang pernah kami kerjakan',
    scope: [
      'Kanopi membran area parkir',
      'Kanopi bambu area yoga',
      'Gazebo rangka baja di taman',
      'Pintu sliding kayu',
      'Lantai grass block',
      'Lantai deck kayu area luar',
    ],
    checksTitle: 'Pertimbangan sebelum memilih penutup',
    checks: [
      {
        title: 'Arah matahari',
        text: 'Sisi barat menerima panas sore, jadi lebar tritisan dan jenis penutupnya perlu berbeda dari sisi timur.',
      },
      {
        title: 'Buangan air hujan',
        text: 'Air dari kanopi harus jatuh ke talang atau saluran sendiri, bukan ke halaman tetangga.',
      },
      {
        title: 'Titik tumpu',
        text: 'Kanopi yang menempel di dinding perlu dudukan yang kuat. Dinding tipis mungkin butuh tiang tambahan.',
      },
      {
        title: 'Cahaya ke dalam rumah',
        text: 'Penutup yang terlalu rapat bisa membuat ruang tamu gelap di siang hari.',
      },
    ],
    projects: [
      'canopy-pintu-sliding',
      'kitchen-set-canopy-yoga-jakarta',
      'gazebo-interior-cafe-jakarta',
    ],
    faqs: [
      {
        q: 'Apa kelebihan kanopi membran?',
        a: 'Bahannya ringan dan bisa membentang lebar dengan sedikit tiang, sehingga cocok untuk area parkir atau halaman yang perlu tetap lega.',
      },
      {
        q: 'Data apa yang dibutuhkan untuk perkiraan awal?',
        a: 'Ukuran panjang dan lebar area, foto lokasi dari dua sisi, dan jenis penutup yang diinginkan. Ukuran pastinya diambil saat survei.',
      },
    ],
    related: ['renovasi', 'interior-cafe', 'bangun-villa'],
    ask: 'kanopi, gazebo, atau pintu sliding',
  },
  {
    slug: 'kitchen-set',
    group: 'interior',
    name: 'Kitchen Set & Renovasi Dapur',
    title: 'Jasa kitchen set & renovasi dapur',
    metaTitle: 'Jasa Kitchen Set & Renovasi Dapur Cibubur, Bekasi | AKAA',
    metaDescription:
      'Kitchen set custom dan renovasi dapur untuk Cibubur, Cileungsi, Bekasi, dan Jakarta. Lihat dapur yang sudah kami kerjakan. Free survei.',
    intro:
      'Dapur yang enak dipakai dimulai dari kebiasaan memasak, bukan dari warna kabinet. Ada yang butuh meja beton tahan panas seperti di Harvest City, ada juga yang butuh rak tarik karena ruangnya sempit seperti di apartemen. Keduanya sudah pernah kami kerjakan.',
    image: foto('interior-apartemen', '03'),
    scopeTitle: 'Bisa dikerjakan terpisah atau sekaligus',
    scope: [
      'Kitchen set custom sesuai ukuran',
      'Kabinet atas dan rak tarik',
      'Meja beton atau granit',
      'Backsplash granit',
      'Pindah titik air dan listrik',
      'Meja bar dan pencahayaan',
    ],
    checksTitle: 'Yang diukur dan ditanyakan saat survei dapur',
    checks: [
      {
        title: 'Alur kerja',
        text: 'Jarak kompor, bak cuci, dan kulkas diatur supaya tidak bolak-balik saat memasak.',
      },
      {
        title: 'Tinggi pengguna',
        text: 'Tinggi meja mengikuti orang yang paling sering memasak, sehingga punggung tidak cepat pegal.',
      },
      {
        title: 'Titik pipa dan stopkontak',
        text: 'Posisi ini dipastikan sebelum kabinet dibuat, karena memindahkannya setelah terpasang jauh lebih repot.',
      },
      {
        title: 'Buangan asap',
        text: 'Dapur tertutup butuh jendela atau penghisap asap agar kabinet tidak cepat berminyak.',
      },
    ],
    projects: ['renovasi-harvest-city', 'interior-apartemen', 'kitchen-set-canopy-yoga-jakarta'],
    faqs: [
      {
        q: 'Lebih baik meja beton atau granit?',
        a: 'Meja beton kokoh dan bisa dibentuk mengikuti ruang. Granit lebih tahan noda dan mudah dilap. Keduanya bisa digabung, misalnya dasar beton dengan pelapis granit.',
      },
      {
        q: 'Bisakah dapur direnovasi tanpa membongkar rumah lain?',
        a: 'Bisa. Renovasi dapur termasuk pekerjaan yang bisa dikerjakan sendiri. Siapkan dapur sementara selama pengerjaan.',
      },
    ],
    related: ['custom-interior', 'pasang-lantai-granit', 'interior-apartemen'],
    guide: 'tips-renovasi-dapur',
    ask: 'kitchen set atau renovasi dapur',
  },
  {
    slug: 'interior-apartemen',
    group: 'interior',
    name: 'Interior Apartemen',
    title: 'Jasa interior apartemen Bekasi & Jakarta',
    metaTitle: 'Jasa Interior Apartemen Bekasi & Jakarta | AKAA Construction',
    metaDescription:
      'Interior apartemen custom: kitchen set, lemari, headboard, partisi, dan balkon. Lihat unit yang sudah kami kerjakan di Bekasi.',
    intro:
      'Di unit apartemen, beberapa sentimeter bisa menentukan apakah pintu lemari terbuka penuh. Karena itu perabotnya dibuat mengikuti ukuran unit. Contohnya unit di Bekasi yang kami isi dengan kitchen set, lemari, headboard, partisi kisi kayu, sampai lantai deck di balkon.',
    image: foto('interior-apartemen', '01'),
    scopeTitle: 'Bagian unit yang bisa dikerjakan',
    scope: [
      'Kitchen set dan rak tarik',
      'Lemari tanam kamar tidur',
      'Headboard dan partisi kisi kayu',
      'Lantai deck kayu di balkon',
      'Meja kerja dan rak dinding',
      'Moodboard sebelum produksi',
    ],
    checksTitle: 'Yang berbeda dari interior rumah',
    checks: [
      {
        title: 'Izin pengelola gedung',
        text: 'Kebanyakan pengelola mewajibkan surat izin kerja, deposit, dan jam kerja tertentu. Tanyakan ini sebelum menentukan jadwal.',
      },
      {
        title: 'Ukuran lift barang',
        text: 'Perabot besar perlu dibuat dalam beberapa bagian agar muat di lift, lalu dirakit di dalam unit.',
      },
      {
        title: 'Dinding yang tidak boleh dibobok',
        text: 'Dinding struktur dan jalur pipa bersama tidak boleh diubah, sehingga letak dapur mengikuti titik yang ada.',
      },
      {
        title: 'Suara dan debu',
        text: 'Pemotongan sebanyak mungkin dilakukan di luar unit supaya tetangga tidak terganggu.',
      },
    ],
    projects: ['interior-apartemen'],
    faqs: [
      {
        q: 'Apakah unit tipe studio bisa dikerjakan?',
        a: 'Bisa. Unit kecil justru paling terbantu oleh perabot custom. Kirim denah unit atau ukuran kasar untuk mulai konsultasi.',
      },
      {
        q: 'Apa yang perlu disiapkan pemilik unit?',
        a: 'Denah unit, aturan renovasi dari pengelola, daftar kebutuhan penyimpanan, dan beberapa foto gaya yang disukai.',
      },
    ],
    related: ['kitchen-set', 'custom-interior', 'interior-cafe'],
    ask: 'interior apartemen',
  },
  {
    slug: 'interior-cafe',
    group: 'interior',
    name: 'Interior Kafe & Tempat Usaha',
    title: 'Jasa interior kafe & tempat usaha',
    metaTitle: 'Jasa Interior Kafe & Tempat Usaha Jakarta | AKAA',
    metaDescription:
      'Interior kafe, ruang usaha, dan fasilitas hotel di Jakarta dan Jabodetabek. Dari meja kasir sampai gazebo taman. Free konsultasi.',
    intro:
      'Tempat usaha perlu enak dilihat sekaligus lancar dipakai saat ramai. Di sebuah kafe di Jakarta, kami mengerjakan dinding kisi kayu, plafon anyaman, meja kasir, sampai gazebo di tamannya. Kami juga pernah memperbarui area kolam renang sebuah hotel di Kemang.',
    image: foto('gazebo-interior-cafe-jakarta', '02'),
    scopeTitle: 'Lingkup untuk tempat usaha',
    scope: [
      'Meja kasir dan bar',
      'Dinding kisi kayu',
      'Plafon dekoratif',
      'Area duduk luar dan gazebo',
      'Lantai deck kolam atau teras',
      'Perbaikan fasilitas pendukung',
    ],
    checksTitle: 'Yang dibahas sebelum menggambar',
    checks: [
      {
        title: 'Jalur pelanggan dan staf',
        text: 'Antrean kasir sebaiknya tidak berpapasan dengan staf yang membawa pesanan.',
      },
      {
        title: 'Daya listrik',
        text: 'Mesin kopi, pendingin, dan lampu dihitung bersama supaya listrik tidak turun saat jam sibuk.',
      },
      {
        title: 'Aturan pemilik gedung',
        text: 'Untuk tempat sewa, pastikan bagian mana yang boleh diubah dan mana yang harus dikembalikan.',
      },
      {
        title: 'Tanggal buka',
        text: 'Target buka menentukan mana yang harus selesai dulu dan mana yang bisa menyusul.',
      },
    ],
    projects: ['gazebo-interior-cafe-jakarta', 'hotel-kemang', 'canopy-pintu-sliding'],
    faqs: [
      {
        q: 'Bisakah dikerjakan bertahap sambil usaha berjalan?',
        a: 'Bisa dibahas. Area dibagi per bagian atau pekerjaan bising dijadwalkan di luar jam buka, tergantung aturan lokasi.',
      },
      {
        q: 'Apakah AKAA hanya mengerjakan rumah tinggal?',
        a: 'Tidak. Portofolio kami juga mencakup kafe, hotel, gedung yayasan, dan gedung perkantoran.',
      },
    ],
    related: ['kanopi-gazebo', 'custom-interior', 'cat-washpaint-epoxy'],
    guide: 'cara-memilih-kontraktor',
    ask: 'interior kafe atau tempat usaha',
  },
  {
    slug: 'bongkar-buang-puing',
    group: 'material',
    name: 'Bongkar Rumah & Buang Puing',
    title: 'Jasa bongkar rumah & buang puing',
    metaTitle: 'Jasa Bongkar Rumah & Buang Puing Jabodetabek | AKAA',
    metaDescription:
      'Bongkar rumah, ruko, gudang, dan pabrik lengkap dengan excavator, dump truck, dan pembuangan puing. Area Jabodetabek, survei gratis.',
    intro:
      'Lahan harus bersih sebelum bangunan baru dimulai. Kami membongkar bangunan lama dan mengangkut puingnya ke tempat pembuangan resmi, sehingga pemilik tidak perlu mencari truk sendiri. Setelah itu pembangunan bisa langsung diteruskan oleh tim yang sama.',
    image: foto('renovasi-rumah-office', '01'),
    scopeTitle: 'Yang kami tangani',
    scope: [
      'Rumah, ruko, gudang, dan pabrik',
      'Bongkar sebagian untuk renovasi',
      'Excavator untuk lokasi yang bisa diakses',
      'Pengangkutan dengan dump truck',
      'Buang puing ke tempat resmi',
      'Pembersihan lahan setelahnya',
    ],
    checksTitle: 'Yang dicek sebelum pembongkaran',
    checks: [
      {
        title: 'Listrik, air, dan gas',
        text: 'Semua sambungan harus diputus dulu. Pemutusan listrik diajukan pemilik ke PLN.',
      },
      {
        title: 'Dinding yang menempel tetangga',
        text: 'Rumah gandeng dibongkar lebih pelan dan sering kali manual di sisi yang berbatasan.',
      },
      {
        title: 'Akses alat',
        text: 'Lebar jalan menentukan apakah excavator dan truk bisa masuk atau perlu dibongkar dengan tangan.',
      },
      {
        title: 'Barang yang masih dipakai',
        text: 'Kusen, genteng, atau besi yang ingin disimpan perlu ditandai sebelum pekerjaan dimulai.',
      },
    ],
    projects: ['renovasi-rumah-office', 'renovasi-harvest-city'],
    faqs: [
      {
        q: 'Apakah bisa hanya buang puing tanpa pembongkaran?',
        a: 'Bisa. Sebutkan perkiraan jumlah puing, lokasi, dan apakah truk bisa berhenti di depan rumah.',
      },
      {
        q: 'Apa saja yang memengaruhi biaya bongkar?',
        a: 'Luas dan jumlah lantai, jenis struktur, akses alat, serta banyaknya puing. Biayanya disampaikan setelah survei.',
      },
    ],
    related: ['bangun-rumah', 'tambah-lantai', 'bata-merah'],
    guide: 'persiapan-bongkar-rumah',
    ask: 'bongkar bangunan atau buang puing',
  },
  {
    slug: 'beton-readymix',
    group: 'material',
    name: 'Beton Readymix & Concrete Pump',
    title: 'Beton readymix & concrete pump Jabodetabek',
    metaTitle: 'Beton Readymix & Concrete Pump Jabodetabek | AKAA',
    metaDescription:
      'Suplai beton readymix lengkap dengan concrete pump untuk dak, kolom, dan lantai. Hitung kebutuhan m³ di sini, lalu tanya harga via WhatsApp.',
    intro:
      'Pengecoran dak sebaiknya selesai dalam satu kali kerja agar beton menyatu. Readymix membantu karena campurannya datang siap tuang, dan concrete pump mengantarnya ke lantai atas. Kami menyuplai keduanya untuk rumah dan ruko di Jabodetabek.',
    image: foto('renovasi-rumah-office', '03'),
    scopeTitle: 'Cocok untuk',
    scope: [
      'Dak lantai dua dan lantai roof',
      'Kolom dan balok',
      'Lantai dasar dan carport',
      'Pondasi',
      'Rumah tinggal dan ruko',
      'Lokasi yang butuh pompa',
    ],
    checksTitle: 'Yang perlu siap sebelum truk datang',
    checks: [
      {
        title: 'Bekisting dan pembesian',
        text: 'Harus sudah selesai dan dicek. Beton di dalam truk tidak bisa menunggu terlalu lama.',
      },
      {
        title: 'Volume',
        text: 'Hitung panjang × lebar × tebal, lalu tambahkan sedikit cadangan untuk sisa dan ketidakrataan.',
      },
      {
        title: 'Akses truk',
        text: 'Truk mixer lebar dan berat. Jalan sempit atau portal rendah perlu diberitahukan dari awal.',
      },
      {
        title: 'Mutu beton',
        text: 'Mutu mengikuti gambar struktur. Bila belum ada gambarnya, tanyakan dulu ke perencana.',
      },
    ],
    projects: ['renovasi-rumah-office', 'sn-house-rancamaya'],
    faqs: [
      {
        q: 'Bagaimana menghitung kebutuhan beton dak?',
        a: 'Luas dikali tebal. Dak 40 m² dengan tebal 12 cm butuh 40 × 0,12 = 4,8 m³, belum termasuk cadangan. Kalkulatornya ada di halaman panduan pengecoran.',
      },
      {
        q: 'Kapan concrete pump diperlukan?',
        a: 'Saat truk tidak bisa menuang langsung ke titik cor, misalnya untuk lantai dua atau lokasi yang jauh dari jalan.',
      },
    ],
    related: ['tambah-lantai', 'bata-merah', 'bangun-rumah'],
    guide: 'menghitung-beton-dak',
    ask: 'beton readymix dan concrete pump',
  },
  {
    slug: 'bata-merah',
    group: 'material',
    name: 'Bata Merah Jumbo',
    title: 'Jual bata merah jumbo Jabodetabek',
    metaTitle: 'Jual Bata Merah Jumbo Rp1.000/pcs Jabodetabek | AKAA',
    metaDescription:
      'Bata merah jumbo ±22 × 10 × 8 cm, Rp1.000 per pcs belum termasuk ongkir. Kirim se-Jabodetabek. Hitung kebutuhan bata dinding Anda di sini.',
    intro:
      'Bata merah jumbo ukuran ±22 × 10 × 8 cm dengan harga Rp1.000 per pcs, belum termasuk ongkos kirim. Ukurannya yang lebih besar membuat jumlah bata dan adukan per meter persegi dinding lebih sedikit. Pengiriman melayani se-Jabodetabek.',
    image: foto('sn-house-rancamaya', '05'),
    scopeTitle: 'Info produk',
    scope: [
      'Ukuran ±22 × 10 × 8 cm',
      'Rp1.000 per pcs',
      'Harga belum termasuk ongkir',
      'Kirim se-Jabodetabek',
      'Bisa untuk proyek sendiri',
      'Bisa sekalian jasa bangun',
    ],
    checksTitle: 'Sebelum memesan',
    checks: [
      {
        title: 'Hitung luas dinding bersih',
        text: 'Kurangi luas dinding dengan pintu dan jendela supaya tidak memesan terlalu banyak.',
      },
      {
        title: 'Siapkan cadangan',
        text: 'Sebagian bata akan pecah atau dipotong. Cadangan sekitar 5% umumnya dipakai sebagai patokan.',
      },
      {
        title: 'Tempat menumpuk',
        text: 'Bata berat. Tumpuk di tanah yang rata dan dekat titik kerja agar tidak dua kali angkut.',
      },
      {
        title: 'Akses truk',
        text: 'Beri tahu bila jalan ke lokasi sempit, supaya jenis kendaraannya disesuaikan.',
      },
    ],
    projects: ['sn-house-rancamaya', 'renovasi-rumah-office'],
    faqs: [
      {
        q: 'Berapa kebutuhan bata jumbo per meter persegi?',
        a: 'Untuk dinding setebal setengah bata dengan spesi 2 cm, sekitar 42 bata per m². Angka ini dihitung dari ukuran 22 × 8 cm ditambah spesi.',
      },
      {
        q: 'Berapa ongkos kirimnya?',
        a: 'Tergantung jumlah dan lokasi. Kirim jumlah bata serta kecamatan tujuan lewat WhatsApp untuk mendapat total harganya.',
      },
    ],
    related: ['beton-readymix', 'bangun-rumah', 'bongkar-buang-puing'],
    guide: 'menghitung-bata-merah',
    ask: 'pemesanan bata merah jumbo',
  },
];
