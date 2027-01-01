// Halaman area layanan (/area/[slug]). Proyek dicocokkan dari `location` di projects.ts (lihat lib/area.ts).
// Area tanpa proyek ditulis jujur dan menampilkan proyek terdekat; tidak ada klaim/angka karangan.
// Setiap area WAJIB punya isi sendiri. Jangan menyalin teks area lain lalu mengganti nama kotanya
// (Google menganggapnya halaman pintu/doorway). File ini tidak boleh mengimpor data lain (dibaca og-images.mjs).

export type Area = {
  slug: string;
  name: string;
  /** Pengelompokan di halaman /area */
  region: 'Sekitar kantor' | 'Bogor' | 'Bekasi' | 'Depok & Tangerang' | 'Jakarta';
  /** Kata di `location` proyek yang dianggap masuk area ini */
  match: readonly string[];
  /** true = belum ada proyek tercatat tepat di area ini, daftar berisi proyek terdekat */
  nearby?: boolean;
  intro: string;
  projectsTitle: string;
  /** Wilayah yang tercakup */
  covers: readonly string[];
  /** Kondisi setempat yang berpengaruh ke pekerjaan */
  notes: readonly { title: string; text: string }[];
  faqs: readonly { q: string; a: string }[];
  /** Layanan yang paling relevan (slug /layanan) */
  services: readonly string[];
  neighbors: readonly string[];
  /** Isi tambahan untuk area prioritas pencarian; tetap wajib khas area itu */
  detail?: {
    /** Judul tab browser & hasil Google */
    metaTitle: string;
    description: string;
    /** Judul besar halaman */
    h1: string;
    title: string;
    paragraphs: readonly string[];
    itemsTitle: string;
    items: readonly string[];
    stepsTitle: string;
    steps: readonly { title: string; text: string }[];
  };
};

export const areas: readonly Area[] = [
  {
    slug: 'cibubur',
    name: 'Cibubur',
    region: 'Sekitar kantor',
    match: ['Cileungsi', 'Bogor', 'Bekasi'],
    nearby: true,
    intro:
      'Kantor AKAA Construction ada di Ruko Fresh Market Kota Wisata, Cibubur. Sebagai kontraktor rumah di Cibubur, kami melayani bangun rumah, renovasi, dan custom interior, dengan konsultasi dan survei lokasi gratis.',
    projectsTitle: 'Proyek di sekitar Cibubur',
    covers: [
      'Kelurahan Cibubur',
      'Jalan Alternatif Cibubur',
      'Kota Wisata',
      'Harjamukti',
      'Jatisampurna',
      'Ciangsana',
    ],
    notes: [
      {
        title: 'Satu nama, beberapa wilayah',
        text: 'Yang disebut Cibubur meliputi Jakarta Timur, Depok, Bekasi, dan Kabupaten Bogor. Urusan izin mengikuti alamat di sertifikat, bukan nama perumahannya.',
      },
      {
        title: 'Aturan perumahan',
        text: 'Banyak rumah di Cibubur berada di dalam cluster. Renovasi biasanya perlu surat ke pengelola, dan truk hanya boleh masuk di jam tertentu.',
      },
      {
        title: 'Rumah gandeng dua sisi',
        text: 'Tambah lantai di rumah cluster perlu memperhatikan dinding tetangga dan arah buangan air hujan.',
      },
    ],
    faqs: [
      {
        q: 'Apakah bisa bertemu langsung di kantor?',
        a: 'Bisa. Kantor kami di Ruko Fresh Market FMR2 No. 16, Kota Wisata, buka Senin sampai Sabtu pukul 08.00–17.00 WIB. Kabari dulu lewat WhatsApp agar tim siap menemui.',
      },
      {
        q: 'Apakah survei di Cibubur dikenakan biaya?',
        a: 'Tidak. Konsultasi dan survei lokasi gratis.',
      },
      {
        q: 'Berapa biaya jasa kontraktor di Cibubur?',
        a: 'Tergantung luas, jenis pekerjaan, dan material yang dipilih. Setelah survei, kami menyusun RAB agar Anda tahu rinciannya sebelum pelaksanaan dimulai.',
      },
      {
        q: 'Apakah bisa memakai kontraktor untuk pekerjaan kecil?',
        a: 'Bisa renovasi sebagian, misalnya dapur saja, perbaikan kebocoran, atau tambah satu ruang. Kirim foto kondisinya lewat WhatsApp supaya kami bisa menilai kebutuhannya.',
      },
    ],
    services: ['renovasi', 'tambah-lantai', 'kitchen-set', 'perbaikan-atap-bocor'],
    neighbors: ['kota-wisata', 'cimanggis', 'jatisampurna', 'gunung-putri'],
    detail: {
      metaTitle: 'Kontraktor Cibubur: Jasa Bangun Rumah & Renovasi | AKAA',
      description:
        'Kontraktor di Cibubur dengan kantor di Kota Wisata. Jasa konstruksi rumah, renovasi, tambah lantai, dan interior. Free survei, RAB dibuat di awal.',
      h1: 'Kontraktor Cibubur untuk bangun rumah & renovasi',
      title: 'Jasa konstruksi rumah di Cibubur, dari pondasi sampai interior',
      paragraphs: [
        'Membangun rumah melibatkan banyak pekerjaan yang saling menunggu: struktur, atap, instalasi, lantai, cat, lalu furnitur. AKAA Construction menangani jasa konstruksi, renovasi, dan interior dalam satu tim, jadi Anda cukup membicarakan rencana dengan satu kontraktor.',
        'Karena kantor kami di Cibubur, Anda bisa datang membawa gambar atau foto rumah, lalu melanjutkan dengan survei ke lokasi. Lingkup pekerjaan dan biayanya ditulis dalam RAB sebelum pelaksanaan, dan perkembangannya dibagikan secara berkala.',
      ],
      itemsTitle: 'Pekerjaan yang bisa ditangani',
      items: [
        'Bangun rumah baru dan villa',
        'Renovasi sebagian atau menyeluruh',
        'Tambah lantai dan tambah ruang',
        'Perbaikan atap bocor dan rembesan',
        'Pemasangan lantai granit dan keramik',
        'Cat, washpaint, dan epoxy',
        'Kitchen set dan custom interior',
        'Kanopi, gazebo, dan taman',
      ],
      stepsTitle: 'Cara kerja kami di Cibubur',
      steps: [
        {
          title: '1. Konsultasi',
          text: 'Ceritakan rencana Anda lewat WhatsApp atau di kantor Kota Wisata. Sebutkan juga alamatnya, karena sebagian Cibubur masuk Jakarta Timur, Depok, Bekasi, atau Bogor.',
        },
        {
          title: '2. Survei gratis',
          text: 'Tim melihat lahan atau bangunan, akses jalan material, dan batas dengan rumah tetangga.',
        },
        {
          title: '3. Desain & RAB',
          text: 'Konsep dan rincian biaya disusun, lalu lingkup dan jadwal disepakati bersama.',
        },
        {
          title: '4. Konstruksi & serah terima',
          text: 'Pekerjaan berjalan dengan laporan progress berkala. Hasilnya dicek bersama sebelum diserahterimakan.',
        },
      ],
    },
  },
  {
    slug: 'kota-wisata',
    name: 'Kota Wisata',
    region: 'Sekitar kantor',
    match: ['Cileungsi', 'Bogor', 'Bekasi'],
    nearby: true,
    intro:
      'Kalau rumah Anda di Kota Wisata Cibubur, Anda bertetangga dengan kontraktornya. Kantor AKAA Construction ada di Ruko Fresh Market, Jl. Boulevard Kota Wisata, jadi diskusi renovasi bisa dimulai dengan mampir membawa denah rumah.',
    projectsTitle: 'Proyek terdekat dari Kota Wisata',
    covers: ['Cluster di Kota Wisata', 'Ruko Fresh Market', 'Ciangsana', 'Nagrak', 'Limusnunggal'],
    notes: [
      {
        title: 'Tampak depan cluster',
        text: 'Cluster bertema biasanya punya ketentuan tampak depan. Perubahan warna, pagar, atau atap perlu ditanyakan ke pengelola sebelum digambar.',
      },
      {
        title: 'Rumah yang mulai berumur',
        text: 'Rumah yang sudah ditempati belasan tahun sering butuh pengecekan talang, pipa, dan kabel sebelum mempercantik interior.',
      },
      {
        title: 'Halaman belakang',
        text: 'Sisa lahan belakang sering dipakai untuk dapur atau ruang keluarga. Sisakan jalur cahaya dan resapan air.',
      },
    ],
    faqs: [
      {
        q: 'Di mana kantor AKAA di Kota Wisata?',
        a: 'Ruko Fresh Market FMR2 No. 16, Jl. Boulevard Kota Wisata, Ciangsana, Kec. Gunung Putri.',
      },
      {
        q: 'Apa yang sebaiknya dibawa saat mampir?',
        a: 'Denah rumah bila ada, foto bagian yang ingin diubah, dan aturan renovasi dari pengelola cluster.',
      },
      {
        q: 'Berapa biaya renovasi rumah di Kota Wisata Cibubur?',
        a: 'Setiap rumah berbeda, tergantung luas, bagian yang diubah, dan materialnya. Survei lokasi gratis, lalu biayanya kami tulis dalam RAB sebelum pekerjaan dimulai.',
      },
      {
        q: 'Apakah bisa renovasi sambil rumah tetap ditempati?',
        a: 'Tergantung bagian yang dikerjakan. Untuk dapur atau halaman belakang, pekerjaan bisa dibahas per tahap. Untuk ganti atap atau tambah lantai, sebaiknya siapkan tempat tinggal sementara.',
      },
    ],
    services: ['renovasi', 'custom-interior', 'kanopi-gazebo', 'kitchen-set'],
    neighbors: ['cibubur', 'gunung-putri', 'jatisampurna', 'cileungsi'],
    detail: {
      metaTitle: 'Jasa Renovasi & Bangun Rumah Kota Wisata Cibubur | AKAA',
      description:
        'Jasa renovasi rumah di Kota Wisata Cibubur. Kantor kontraktor di Ruko Fresh Market, dekat dari cluster Anda. Free survei, RAB dibuat di awal.',
      h1: 'Jasa renovasi & bangun rumah Kota Wisata Cibubur',
      title: 'Renovasi rumah di Kota Wisata, kantornya satu kawasan',
      paragraphs: [
        'Renovasi rumah di dalam cluster lebih lancar kalau kontraktornya mudah ditemui. Dari Ruko Fresh Market, tim AKAA bisa datang ke rumah Anda untuk survei, dan Anda bisa mampir ke kantor saat ingin membahas gambar, material, atau perubahan pekerjaan.',
        'Kami mengerjakan renovasi rumah sebagian maupun menyeluruh, bangun rumah baru, sampai interiornya. Jadi dapur, kitchen set, dan kanopi bisa direncanakan bersama, tidak dibongkar dua kali.',
      ],
      itemsTitle: 'Renovasi yang sering dibutuhkan rumah cluster',
      items: [
        'Perluasan dapur dan ruang keluarga ke belakang',
        'Tambah lantai atau tambah kamar',
        'Pembaruan tampak depan sesuai aturan cluster',
        'Perbaikan atap, talang, dan rembesan dinding',
        'Kanopi carport dan gazebo',
        'Ganti lantai granit atau keramik',
        'Kitchen set dan lemari custom',
        'Cat ulang dinding dalam dan luar',
      ],
      stepsTitle: 'Langkah renovasi di Kota Wisata',
      steps: [
        {
          title: '1. Mampir atau kirim foto',
          text: 'Datang ke kantor di Ruko Fresh Market, atau kirim foto dan denah lewat WhatsApp.',
        },
        {
          title: '2. Survei ke rumah',
          text: 'Tim mengukur dan memeriksa kondisi bangunan. Konsultasi dan survei tidak dikenakan biaya.',
        },
        {
          title: '3. RAB & izin cluster',
          text: 'Kami menyusun desain dan RAB. Gambar itu bisa Anda pakai saat menanyakan ketentuan renovasi ke pengelola.',
        },
        {
          title: '4. Pengerjaan',
          text: 'Jadwal kerja dan pengiriman material mengikuti jam yang diizinkan. Progress dibagikan sampai serah terima.',
        },
      ],
    },
  },
  {
    slug: 'gunung-putri',
    name: 'Gunung Putri',
    region: 'Sekitar kantor',
    match: ['Cileungsi', 'Bogor'],
    nearby: true,
    intro:
      'Secara administrasi, kantor AKAA berada di Kecamatan Gunung Putri, Kabupaten Bogor. Kami melayani rumah tinggal di perumahan maupun kampung, juga bongkaran dan suplai material untuk ruko dan gudang di kawasan ini.',
    projectsTitle: 'Proyek terdekat dari Gunung Putri',
    covers: [
      'Ciangsana',
      'Bojong Kulur',
      'Nagrak',
      'Cikeas Udik',
      'Wanaherang',
      'Tlajung Udik',
      'Cicadas',
    ],
    notes: [
      {
        title: 'Hunian dan industri berdampingan',
        text: 'Di jalan yang ramai truk, dinding dan kusen yang rapat membantu mengurangi debu serta suara.',
      },
      {
        title: 'Daerah dekat sungai',
        text: 'Untuk rumah di dekat aliran sungai, tinggi lantai dasar dan saluran air perlu dibahas sebelum desain interior.',
      },
      {
        title: 'Izin lewat Kabupaten Bogor',
        text: 'Pengurusan PBG untuk Gunung Putri masuk ke Pemerintah Kabupaten Bogor.',
      },
    ],
    faqs: [
      {
        q: 'Apakah AKAA melayani gudang dan ruko di Gunung Putri?',
        a: 'Ya, untuk pembongkaran, buang puing, beton readymix, serta renovasi ruko. Sebutkan luas dan akses jalannya saat konsultasi.',
      },
    ],
    services: ['bangun-rumah', 'bongkar-buang-puing', 'beton-readymix', 'bata-merah'],
    neighbors: ['kota-wisata', 'cileungsi', 'cibubur', 'sentul'],
  },
  {
    slug: 'cileungsi',
    name: 'Cileungsi',
    region: 'Sekitar kantor',
    match: ['Cileungsi'],
    intro:
      'Mencari kontraktor di Cileungsi? AKAA Construction melayani bangun rumah, renovasi, dan interior di Cileungsi dan Harvest City, dari survei dan RAB sampai serah terima. Kantor kami di Kota Wisata, Cibubur, tidak jauh dari Cileungsi.',
    projectsTitle: 'Proyek kami di Cileungsi',
    covers: ['Cileungsi Kidul', 'Limusnunggal', 'Pasir Angin', 'Mekarsari', 'Dayeuh', 'Cipenjo'],
    notes: [
      {
        title: 'Rumah tipe kecil',
        text: 'Banyak rumah di perumahan Cileungsi dibeli dalam ukuran standar lalu dikembangkan. Dapur belakang biasanya jadi tahap pertama.',
      },
      {
        title: 'Rencanakan sekali, kerjakan bertahap',
        text: 'Kalau nanti ingin tambah lantai, struktur di bagian belakang bisa disiapkan sejak renovasi dapur.',
      },
      {
        title: 'Jalur truk',
        text: 'Lalu lintas di jalan utama padat pada jam berangkat dan pulang kerja, jadi pengiriman material lebih aman dijadwalkan di luar jam itu.',
      },
    ],
    faqs: [
      {
        q: 'Apakah AKAA pernah mengerjakan rumah di Cileungsi?',
        a: 'Pernah. Salah satunya renovasi rumah di Perumahan Harvest City: dapur dengan meja beton dan backsplash granit, selesai September 2026. Pada Desember 2026 kami juga mengerjakan renovasi dapur dan bench di perumahan yang sama.',
      },
      {
        q: 'Bisakah renovasi dapur dulu, sisanya menyusul?',
        a: 'Bisa. Sampaikan rencana akhirnya sejak awal supaya pekerjaan tahap pertama tidak perlu dibongkar lagi.',
      },
      {
        q: 'Berapa biaya jasa kontraktor rumah di Cileungsi?',
        a: 'Tergantung luas, kondisi bangunan, dan material yang dipilih. Survei ke Cileungsi gratis, lalu rinciannya kami tulis dalam RAB supaya Anda bisa menimbangnya sebelum pekerjaan dimulai.',
      },
      {
        q: 'Rumah saya di dalam perumahan. Apa yang perlu disiapkan sebelum renovasi?',
        a: 'Tanyakan ke pengelola soal surat izin renovasi, jam kerja tukang, dan tempat menaruh material. Siapkan juga denah rumah bila ada. Aturannya bisa berbeda di tiap perumahan.',
      },
      {
        q: 'Apakah kontraktor AKAA juga menerima bangun rumah dari tanah kosong di Cileungsi?',
        a: 'Ya. Kirim lokasi, ukuran tanah, dan perkiraan kebutuhan ruangnya. Saat survei, tim melihat kondisi tanah, akses material, dan batas lahan sebelum desain dan RAB disusun.',
      },
    ],
    services: ['renovasi', 'kitchen-set', 'tambah-lantai', 'bongkar-buang-puing'],
    neighbors: ['harvest-city', 'jonggol', 'gunung-putri', 'kota-wisata'],
    detail: {
      metaTitle: 'Kontraktor Cileungsi: Bangun & Renovasi Rumah | AKAA',
      description:
        'Kontraktor rumah di Cileungsi dan Harvest City. Bangun rumah, renovasi dapur, tambah lantai, dan interior. Free survei, RAB dibuat di awal.',
      h1: 'Kontraktor Cileungsi untuk bangun rumah & renovasi',
      title: 'Kontraktor rumah yang sudah mengerjakan proyek di Cileungsi',
      paragraphs: [
        'Pada 2026 kami merenovasi rumah di Perumahan Harvest City, Cileungsi. Dapurnya dibuat dengan meja beton dan backsplash granit, lalu ruangan rumahnya dirapikan. Dokumentasi kami mencatat dapur pada 21 Agustus dan renovasi selesai pada 5 September 2026.',
        'Kebutuhan rumah di Cileungsi beragam. Ada yang ingin memperluas rumah perumahan yang sudah ditempati, ada juga yang mulai dari tanah kosong. Untuk keduanya, struktur, atap, instalasi, sampai interior ditangani satu tim, jadi Anda cukup berurusan dengan satu kontraktor.',
      ],
      itemsTitle: 'Pekerjaan yang kami tangani di Cileungsi',
      items: [
        'Bangun rumah baru dari tanah kosong',
        'Perluasan dapur dan area belakang',
        'Tambah lantai dan tambah kamar',
        'Perbaikan atap bocor dan rembesan',
        'Ganti lantai granit atau keramik',
        'Kitchen set dan lemari custom',
        'Kanopi carport',
        'Bongkar bangunan lama dan buang puing',
      ],
      stepsTitle: 'Cara kerja kami di Cileungsi',
      steps: [
        {
          title: '1. Kirim foto & lokasi',
          text: 'Kirim foto rumah atau tanah lewat WhatsApp, lengkap dengan nama perumahan atau desanya, supaya kunjungan mudah dijadwalkan.',
        },
        {
          title: '2. Survei gratis',
          text: 'Tim mengukur, memeriksa struktur yang ada, dan melihat jalan masuk truk material sampai ke depan rumah.',
        },
        {
          title: '3. Desain & RAB',
          text: 'Rencana akhir dibahas dulu, lalu pekerjaan dibagi per tahap bila perlu. Setiap tahap punya rincian biayanya.',
        },
        {
          title: '4. Pengerjaan & serah terima',
          text: 'Progress dibagikan berkala lewat foto. Setelah selesai, hasilnya dicek bersama sebelum diserahterimakan.',
        },
      ],
    },
  },
  {
    slug: 'harvest-city',
    name: 'Harvest City',
    region: 'Sekitar kantor',
    match: ['Harvest City'],
    intro:
      'Kami sudah pernah merenovasi rumah di Perumahan Harvest City: dapur dengan meja beton dan backsplash granit abu-abu, lalu lorong dan ruangannya dirapikan. Sejak Desember 2026 ada satu lagi yang sedang berjalan: renovasi dapur sekaligus pembuatan bench permanen. Fotonya bisa Anda lihat di bawah.',
    projectsTitle: 'Proyek kami di Harvest City',
    covers: ['Cluster di Harvest City', 'Cileungsi', 'Setu', 'Jalan Transyogi'],
    notes: [
      {
        title: 'Dapur sebagai tahap pertama',
        text: 'Rumah siap huni sering datang dengan dapur sederhana. Menutup area belakang dan membuat meja dapur termasuk perubahan yang langsung terasa.',
      },
      {
        title: 'Cek batas belakang',
        text: 'Dinding belakang kadang dipakai bersama tetangga. Beban atap baru jangan ditumpukan begitu saja di sana.',
      },
      {
        title: 'Surat ke pengelola',
        text: 'Tanyakan syarat renovasi, jam kerja tukang, dan tempat menaruh material sebelum tanggal mulai ditentukan.',
      },
    ],
    faqs: [
      {
        q: 'Berapa lama renovasi dapur di Harvest City yang sudah dikerjakan?',
        a: 'Dokumentasi kami mencatat dapur pada 21 Agustus 2026 dan renovasi selesai pada 5 September 2026. Lama pekerjaan lain bisa berbeda tergantung lingkupnya.',
      },
    ],
    services: ['kitchen-set', 'renovasi', 'kanopi-gazebo', 'cat-washpaint-epoxy'],
    neighbors: ['cileungsi', 'jonggol', 'bekasi'],
  },
  {
    slug: 'jonggol',
    name: 'Jonggol',
    region: 'Bogor',
    match: ['Cileungsi', 'Bogor'],
    nearby: true,
    intro:
      'Lahan di Jonggol umumnya lebih lega dibanding perumahan di pinggir Jakarta, sehingga banyak yang membangun dari nol. AKAA melayani bangun rumah dan suplai material ke Jonggol dari kantor kami di Kota Wisata.',
    projectsTitle: 'Proyek terdekat dari Jonggol',
    covers: ['Jonggol', 'Sukamaju', 'Sirnagalih', 'Singasari', 'Cariu dan sekitarnya'],
    notes: [
      {
        title: 'Bekas sawah atau kebun',
        text: 'Tanah bekas sawah bisa lunak. Kedalaman tanah keras perlu diketahui sebelum memilih jenis pondasi.',
      },
      {
        title: 'Listrik dan air',
        text: 'Untuk lahan kosong, hitung juga sambungan listrik baru dan sumur atau pipa air sejak awal.',
      },
      {
        title: 'Jarak kirim material',
        text: 'Pembelian sekaligus dalam jumlah penuh satu truk biasanya lebih hemat ongkos daripada kirim sedikit-sedikit.',
      },
    ],
    faqs: [
      {
        q: 'Apakah AKAA sudah punya proyek di Jonggol?',
        a: 'Portofolio di website ini belum memuat proyek di Jonggol. Yang terdekat ada di Harvest City, Cileungsi. Survei ke Jonggol tetap bisa dijadwalkan.',
      },
    ],
    services: ['bangun-rumah', 'beton-readymix', 'bata-merah', 'bangun-villa'],
    neighbors: ['cileungsi', 'harvest-city', 'gunung-putri'],
  },
  {
    slug: 'bogor',
    name: 'Bogor',
    region: 'Bogor',
    match: ['Bogor'],
    intro:
      'AKAA Construction membangun rumah dan villa di Bogor, salah satunya SN House Villa di Rancamaya yang progresnya kami laporkan rutin dari struktur sampai atap.',
    projectsTitle: 'Proyek kami di Bogor',
    covers: [
      'Bogor Selatan',
      'Bogor Timur',
      'Bogor Utara',
      'Bogor Tengah',
      'Bogor Barat',
      'Tanah Sareal',
      'Kabupaten Bogor',
    ],
    notes: [
      {
        title: 'Hujan sepanjang tahun',
        text: 'Bogor dikenal dengan curah hujannya yang tinggi. Kemiringan atap, ukuran talang, dan jadwal pengecoran perlu memperhitungkan ini.',
      },
      {
        title: 'Lahan berkontur',
        text: 'Di sisi selatan, tanah banyak yang miring. Rumah bisa dibuat bertingkat mengikuti lereng daripada meratakan semuanya.',
      },
      {
        title: 'Kota dan kabupaten berbeda',
        text: 'Kota Bogor dan Kabupaten Bogor punya kantor perizinan masing-masing. Cek alamat di sertifikat lebih dulu.',
      },
    ],
    faqs: [
      {
        q: 'Proyek apa yang sedang berjalan di Bogor?',
        a: 'SN House Villa di Rancamaya. Pembaruan 17 November 2026 menunjukkan struktur tiga lantai dan atap sudah terpasang.',
      },
      {
        q: 'Apakah pekerjaan berhenti saat musim hujan?',
        a: 'Tidak seluruhnya. Pekerjaan di dalam bisa dilanjutkan, sedangkan galian dan pengecoran menyesuaikan cuaca.',
      },
    ],
    services: ['bangun-villa', 'bangun-rumah', 'perbaikan-atap-bocor', 'renovasi'],
    neighbors: ['rancamaya', 'sentul', 'gunung-putri', 'depok'],
  },
  {
    slug: 'rancamaya',
    name: 'Rancamaya',
    region: 'Bogor',
    match: ['Rancamaya'],
    intro:
      'Di Rancamaya, Bogor, kami sedang membangun SN House Villa. Pekerjaannya kami dokumentasikan sejak Mei 2026, sehingga Anda bisa melihat sendiri cara kami bekerja di lahan kawasan ini.',
    projectsTitle: 'Proyek kami di Rancamaya',
    covers: ['Rancamaya', 'Kertamaya', 'Bojongkerta', 'Harjasari', 'Ciawi dan sekitarnya'],
    notes: [
      {
        title: 'Urutan yang terdokumentasi',
        text: 'Bekisting dan sloof pada Mei, struktur dua lantai berdiri pada Agustus, rangka atap pada September, lalu area kolam pada Oktober 2026.',
      },
      {
        title: 'Pemandangan sebagai titik awal',
        text: 'Letak ruang keluarga dan bukaan jendela sebaiknya ditentukan dari arah pemandangan, baru kemudian kamar dan servis.',
      },
      {
        title: 'Udara lembap',
        text: 'Sirkulasi silang dan jarak bangunan dari lereng membantu dinding tidak mudah berjamur.',
      },
    ],
    faqs: [
      {
        q: 'Bisakah melihat progres SN House?',
        a: 'Bisa. Halaman proyeknya memuat foto dan tanggal tiap tahap. Untuk kunjungan lokasi, tanyakan dulu lewat WhatsApp karena perlu izin pemilik.',
      },
    ],
    services: ['bangun-villa', 'bangun-rumah', 'beton-readymix', 'kanopi-gazebo'],
    neighbors: ['bogor', 'sentul'],
  },
  {
    slug: 'sentul',
    name: 'Sentul',
    region: 'Bogor',
    match: ['Bogor'],
    nearby: true,
    intro:
      'Rumah di perbukitan Sentul perlu menghitung lahan miring, angin, dan hujan sejak gambar pertama. Kami melayani survei dan pembangunan di Sentul dan Babakan Madang, dengan proyek villa terdekat kami berada di Rancamaya, Bogor.',
    projectsTitle: 'Proyek terdekat dari Sentul',
    covers: [
      'Babakan Madang',
      'Citaringgul',
      'Cijayanti',
      'Bojong Koneng',
      'Sentul',
      'Sukaraja dan sekitarnya',
    ],
    notes: [
      {
        title: 'Potong dan urug lereng',
        text: 'Tanah urugan perlu dipadatkan dan ditahan dengan benar. Bangunan sebaiknya bertumpu pada tanah asli.',
      },
      {
        title: 'Air dari atas bukit',
        text: 'Saluran di sisi atas rumah sama pentingnya dengan saluran di depan rumah.',
      },
      {
        title: 'Penyelidikan tanah',
        text: 'Untuk lahan miring, minta pendapat ahli struktur atau geoteknik sebelum desain diputuskan.',
      },
    ],
    faqs: [
      {
        q: 'Apakah lahan miring selalu lebih mahal dibangun?',
        a: 'Biasanya ada tambahan pekerjaan pada pondasi dan dinding penahan. Besarnya baru bisa dihitung setelah kontur lahannya diukur.',
      },
      {
        q: 'Apakah AKAA sudah punya proyek di Sentul?',
        a: 'Portofolio di website ini belum memuat proyek di Sentul. Yang terdekat adalah SN House Villa di Rancamaya, Bogor, yang progresnya bisa Anda lihat.',
      },
    ],
    services: ['bangun-villa', 'bangun-rumah', 'kanopi-gazebo', 'perbaikan-atap-bocor'],
    neighbors: ['bogor', 'rancamaya', 'gunung-putri'],
  },
  {
    slug: 'bekasi',
    name: 'Bekasi',
    region: 'Bekasi',
    match: ['Bekasi'],
    intro:
      'Butuh kontraktor untuk renovasi, finishing, atau interior di Bekasi? AKAA Construction sudah mengerjakan beberapa proyek di Bekasi, mulai dari lantai granit sampai interior hunian.',
    projectsTitle: 'Proyek kami di Bekasi',
    covers: [
      'Jatiasih',
      'Jatisampurna',
      'Pondok Gede',
      'Pondok Melati',
      'Mustika Jaya',
      'Rawalumbu',
      'Bekasi Selatan',
      'Bekasi Timur',
      'Kabupaten Bekasi',
    ],
    notes: [
      {
        title: 'Lantai yang lebih rendah dari jalan',
        text: 'Setelah jalan ditinggikan, rumah lama bisa jadi lebih rendah. Meninggikan lantai berarti kusen dan plafon ikut dihitung.',
      },
      {
        title: 'Hunian vertikal',
        text: 'Untuk apartemen, pengerjaan mengikuti jam kerja dan izin dari pengelola gedung.',
      },
      {
        title: 'Finishing untuk gedung',
        text: 'Koridor dan area umum butuh lantai yang mudah dibersihkan. Di Bekasi kami pernah memasang granit Black Galaxy dan epoxy.',
      },
    ],
    faqs: [
      {
        q: 'Pekerjaan apa saja yang sudah dikerjakan di Bekasi?',
        a: 'Lantai granit Black Galaxy, dinding washpaint dan lantai epoxy, serta interior apartemen lengkap dengan kitchen set dan lemari.',
      },
      {
        q: 'Apakah melayani Kabupaten Bekasi juga?',
        a: 'Ya, selama masih di Jabodetabek. Kirim lokasi lewat WhatsApp untuk menjadwalkan survei.',
      },
    ],
    services: ['pasang-lantai-granit', 'interior-apartemen', 'cat-washpaint-epoxy', 'renovasi'],
    neighbors: ['jatisampurna', 'jakarta-timur', 'cibubur', 'harvest-city'],
  },
  {
    slug: 'jatisampurna',
    name: 'Jatisampurna',
    region: 'Bekasi',
    match: ['Bekasi', 'Cileungsi'],
    nearby: true,
    intro:
      'Jatisampurna adalah kecamatan Kota Bekasi yang bersebelahan dengan kawasan Cibubur, jadi lokasinya dekat dari kantor kami di Kota Wisata. Kami melayani renovasi, tambah lantai, dan interior rumah di sini.',
    projectsTitle: 'Proyek terdekat dari Jatisampurna',
    covers: ['Jatisampurna', 'Jatikarya', 'Jatiranggon', 'Jatirangga', 'Jatiraden'],
    notes: [
      {
        title: 'Alamat Cibubur, izin Bekasi',
        text: 'Banyak perumahan di Jatisampurna memakai nama Cibubur. Untuk PBG, tetap mengurus ke Pemerintah Kota Bekasi.',
      },
      {
        title: 'Kampung dan cluster berdampingan',
        text: 'Gang sempit membatasi ukuran truk. Material bisa perlu dipindahkan dengan kendaraan kecil.',
      },
      {
        title: 'Rumah tumbuh',
        text: 'Untuk keluarga yang bertambah, menaikkan sebagian lantai bisa lebih masuk akal daripada pindah rumah.',
      },
    ],
    faqs: [
      {
        q: 'Apakah Jatisampurna termasuk area Cibubur?',
        a: 'Sehari-hari sering disebut Cibubur, tetapi secara administrasi Jatisampurna masuk Kota Bekasi. Keduanya kami layani.',
      },
    ],
    services: ['tambah-lantai', 'renovasi', 'kitchen-set', 'perbaikan-atap-bocor'],
    neighbors: ['cibubur', 'kota-wisata', 'bekasi', 'cimanggis'],
  },
  {
    slug: 'depok',
    name: 'Depok',
    region: 'Depok & Tangerang',
    match: ['Bogor', 'Jakarta'],
    nearby: true,
    intro:
      'Depok berada di antara Jakarta dan Bogor, dengan rumah lama di kampung sampai cluster baru di Sawangan. AKAA melayani renovasi, bangun rumah, dan interior di Depok dengan survei lokasi gratis.',
    projectsTitle: 'Proyek terdekat dari Depok',
    covers: [
      'Cimanggis',
      'Tapos',
      'Sukmajaya',
      'Cilodong',
      'Beji',
      'Pancoran Mas',
      'Limo',
      'Cinere',
      'Sawangan',
      'Bojongsari',
      'Cipayung',
    ],
    notes: [
      {
        title: 'Rumah dekat kampus',
        text: 'Di sekitar Beji, banyak rumah diubah menjadi kos. Kamar mandi, jalur pipa, dan ventilasi tiap kamar perlu dirancang bersama.',
      },
      {
        title: 'Lahan memanjang',
        text: 'Kavling sempit memanjang mudah gelap di tengah. Taman kecil atau bukaan atap membantu cahaya masuk.',
      },
      {
        title: 'Resapan',
        text: 'Sisakan tanah terbuka atau buat sumur resapan agar halaman tidak menggenang.',
      },
    ],
    faqs: [
      {
        q: 'Apakah melayani semua kecamatan di Depok?',
        a: 'Ya. Cimanggis dan Tapos paling dekat dari kantor kami, tetapi survei ke Sawangan, Cinere, dan kecamatan lain juga bisa dijadwalkan.',
      },
      {
        q: 'Bisakah rumah diubah menjadi kos?',
        a: 'Bisa dikonsultasikan. Perubahan fungsi bangunan perlu dicek izinnya ke Pemerintah Kota Depok.',
      },
    ],
    services: ['renovasi', 'tambah-lantai', 'bangun-rumah', 'kitchen-set'],
    neighbors: ['cimanggis', 'jakarta-selatan', 'bogor', 'cibubur'],
  },
  {
    slug: 'cimanggis',
    name: 'Cimanggis',
    region: 'Depok & Tangerang',
    match: ['Cileungsi', 'Bekasi'],
    nearby: true,
    intro:
      'Cimanggis adalah kecamatan Depok yang menempel dengan Cibubur, terutama di sisi Harjamukti. Dari kantor AKAA di Kota Wisata, tim bisa datang untuk melihat rumah Anda sebelum menyusun RAB.',
    projectsTitle: 'Proyek terdekat dari Cimanggis',
    covers: ['Harjamukti', 'Cisalak Pasar', 'Mekarsari', 'Tugu', 'Pasir Gunung Selatan', 'Curug'],
    notes: [
      {
        title: 'Rumah lama dekat Jalan Raya Bogor',
        text: 'Rumah lama perlu dicek kabel dan pipanya. Mengganti keduanya lebih mudah selagi dinding dan plafon terbuka.',
      },
      {
        title: 'Ruko dan rumah usaha',
        text: 'Lantai bawah untuk usaha dan lantai atas untuk tinggal butuh pintu masuk serta tangga yang terpisah.',
      },
      {
        title: 'Parkir material',
        text: 'Di gang padat, bicarakan dengan tetangga dan RT soal tempat menaruh pasir dan bata.',
      },
    ],
    faqs: [
      {
        q: 'Apakah Harjamukti termasuk Cibubur atau Depok?',
        a: 'Harjamukti adalah kelurahan di Cimanggis, Kota Depok, walaupun sering disebut Cibubur. Izin bangunannya lewat Pemerintah Kota Depok.',
      },
    ],
    services: ['renovasi', 'perbaikan-atap-bocor', 'tambah-lantai', 'cat-washpaint-epoxy'],
    neighbors: ['cibubur', 'depok', 'jakarta-timur', 'jatisampurna'],
  },
  {
    slug: 'tangerang',
    name: 'Tangerang',
    region: 'Depok & Tangerang',
    match: ['Jakarta'],
    nearby: true,
    intro:
      'Untuk Tangerang, Tangerang Selatan, dan Kabupaten Tangerang, AKAA melayani proyek bangun rumah, renovasi menyeluruh, dan interior. Karena jaraknya lebih jauh dari kantor kami di Cibubur, jadwal survei diatur lebih dulu.',
    projectsTitle: 'Proyek terdekat dari Tangerang',
    covers: [
      'Kota Tangerang',
      'Tangerang Selatan',
      'Bintaro',
      'Serpong',
      'Ciputat',
      'Pamulang',
      'Kabupaten Tangerang',
    ],
    notes: [
      {
        title: 'Tiga pemerintah daerah',
        text: 'Kota Tangerang, Kota Tangerang Selatan, dan Kabupaten Tangerang mengurus izinnya masing-masing.',
      },
      {
        title: 'Kota mandiri',
        text: 'Pengembang besar biasanya mewajibkan persetujuan gambar dan deposit sebelum renovasi dimulai.',
      },
      {
        title: 'Kelompokkan pekerjaan',
        text: 'Untuk lokasi yang jauh, menggabungkan beberapa pekerjaan dalam satu periode lebih efisien daripada memanggil tukang berkali-kali.',
      },
    ],
    faqs: [
      {
        q: 'Apakah pekerjaan kecil di Tangerang bisa dilayani?',
        a: 'Tanyakan dulu lewat WhatsApp dengan foto dan lokasinya. Untuk pekerjaan kecil, jarak ikut menjadi pertimbangan.',
      },
      {
        q: 'Apakah material juga dikirim ke Tangerang?',
        a: 'Ya, bata merah dan beton readymix melayani Jabodetabek. Ongkos kirim dihitung menurut lokasi.',
      },
    ],
    services: ['bangun-rumah', 'renovasi', 'custom-interior', 'interior-cafe'],
    neighbors: ['jakarta-selatan', 'jakarta', 'depok'],
  },
  {
    slug: 'jakarta',
    name: 'Jakarta',
    region: 'Jakarta',
    match: ['Jakarta'],
    intro:
      'AKAA Construction mengerjakan renovasi, interior, dan pekerjaan bangunan di Jakarta, dari rumah tinggal sampai kafe, hotel, dan gedung perkantoran.',
    projectsTitle: 'Proyek kami di Jakarta',
    covers: ['Jakarta Timur', 'Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Jakarta Utara'],
    notes: [
      {
        title: 'Lahan terbatas',
        text: 'Ketika rumah tidak bisa melebar, ruang ditambah ke atas atau dibuat multifungsi dengan perabot custom.',
      },
      {
        title: 'Jam kerja dan bising',
        text: 'Untuk kafe, hotel, dan kantor, pekerjaan bising sering dilakukan di luar jam operasional.',
      },
      {
        title: 'Akses material',
        text: 'Truk besar dibatasi di sejumlah ruas dan jam. Jadwal cor dan kirim material perlu menyesuaikan.',
      },
    ],
    faqs: [
      {
        q: 'Jenis proyek apa yang pernah dikerjakan di Jakarta?',
        a: 'Interior dan gazebo kafe, kitchen set, kanopi, area kolam hotel di Kemang, serta persiapan pengecatan fasad gedung di Sudirman.',
      },
      {
        q: 'Apakah hanya menerima proyek komersial?',
        a: 'Tidak. Renovasi rumah tinggal dan apartemen di Jakarta juga kami layani.',
      },
    ],
    services: ['interior-cafe', 'custom-interior', 'kanopi-gazebo', 'renovasi'],
    neighbors: ['jakarta-selatan', 'jakarta-timur', 'depok', 'bekasi'],
  },
  {
    slug: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    region: 'Jakarta',
    match: ['Jakarta Selatan', 'Sudirman'],
    intro:
      'Di Kemang, Jakarta Selatan, kami pernah memperbarui lantai deck area kolam renang sebuah hotel dan memperbaiki fasilitas pendukungnya. Kami melayani renovasi rumah, interior, dan tempat usaha di wilayah ini.',
    projectsTitle: 'Proyek di Jakarta Selatan dan sekitarnya',
    covers: [
      'Kemang',
      'Cilandak',
      'Pasar Minggu',
      'Jagakarsa',
      'Kebayoran Baru',
      'Kebayoran Lama',
      'Pesanggrahan',
      'Tebet',
      'Pancoran',
    ],
    notes: [
      {
        title: 'Rumah tua bernilai',
        text: 'Rumah lama di Jakarta Selatan sering punya kusen dan lantai yang masih bagus. Pilah mana yang dipertahankan sebelum membongkar.',
      },
      {
        title: 'Rumah menjadi tempat usaha',
        text: 'Mengubah rumah menjadi kafe atau kantor berarti mengubah fungsi bangunan, jadi zonasi dan izinnya perlu dicek dulu.',
      },
      {
        title: 'Area luar ruang',
        text: 'Deck, kanopi, dan taman bisa menambah ruang duduk tanpa menambah bangunan.',
      },
    ],
    faqs: [
      {
        q: 'Apa yang dikerjakan di hotel Kemang?',
        a: 'Pembaruan lantai deck di area kolam renang dan perbaikan saluran filter kolam. Foto tiap tahapnya ada di halaman proyek.',
      },
    ],
    services: ['interior-cafe', 'renovasi', 'kanopi-gazebo', 'custom-interior'],
    neighbors: ['jakarta', 'depok', 'tangerang', 'jakarta-timur'],
  },
  {
    slug: 'jakarta-timur',
    name: 'Jakarta Timur',
    region: 'Jakarta',
    match: ['Jakarta', 'Bekasi'],
    nearby: true,
    intro:
      'Kelurahan Cibubur masuk Kecamatan Ciracas, Jakarta Timur, sehingga wilayah ini termasuk yang paling mudah kami jangkau. Kami melayani renovasi, perbaikan kebocoran, dan tambah lantai untuk rumah di Jakarta Timur.',
    projectsTitle: 'Proyek terdekat dari Jakarta Timur',
    covers: [
      'Ciracas',
      'Cipayung',
      'Pasar Rebo',
      'Makasar',
      'Kramat Jati',
      'Duren Sawit',
      'Cakung',
      'Jatinegara',
      'Pulo Gadung',
      'Matraman',
    ],
    notes: [
      {
        title: 'Rumah rapat',
        text: 'Dinding yang menempel tetangga sering jadi sumber rembesan yang sulit dijangkau dari luar. Penelusurannya dilakukan dari dalam.',
      },
      {
        title: 'Daerah rawan genangan',
        text: 'Untuk lokasi yang pernah tergenang, stopkontak dan perabot tanam sebaiknya dipasang lebih tinggi.',
      },
      {
        title: 'Akses gang',
        text: 'Beton readymix belum tentu bisa masuk. Pengecoran dengan molen kecil bisa jadi pilihan dan memengaruhi jadwal.',
      },
    ],
    faqs: [
      {
        q: 'Seberapa jauh kantor AKAA dari Jakarta Timur?',
        a: 'Kantor kami di Kota Wisata, Ciangsana, terhubung ke Ciracas dan Cipayung lewat Jalan Alternatif Cibubur. Waktu tempuhnya tergantung lalu lintas.',
      },
      {
        q: 'Bisakah memperbaiki bocor saja?',
        a: 'Bisa. Kirim foto noda dan keterangan kapan air muncul lewat WhatsApp, lalu kami atur survei.',
      },
    ],
    services: ['perbaikan-atap-bocor', 'renovasi', 'tambah-lantai', 'bongkar-buang-puing'],
    neighbors: ['cibubur', 'jakarta', 'bekasi', 'cimanggis'],
  },
];

export const areaRegions = [
  'Sekitar kantor',
  'Bogor',
  'Bekasi',
  'Depok & Tangerang',
  'Jakarta',
] as const satisfies readonly Area['region'][];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
