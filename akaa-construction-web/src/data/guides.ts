// Panduan (/panduan/[slug]): jawaban praktis untuk pertanyaan yang dicari sebelum memakai kontraktor.
// Isi umum bidang bangunan, tanpa harga pasar atau klaim AKAA yang belum dikonfirmasi.
// TODO: minta pemilik AKAA membaca ulang isi panduan. File ini tidak boleh mengimpor data lain (dibaca og-images.mjs).

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** Format YYYY-MM-DD */
  updated: string;
  image: string;
  /** Jawaban singkat di awal halaman */
  answer: string;
  sections: readonly { title: string; body: readonly string[]; list?: readonly string[] }[];
  tool?: 'bata' | 'beton';
  /** Foto proyek, tampil setelah jawaban singkat */
  photos?: readonly { src: string; alt: string; width: number; height: number }[];
  /** Tautan ke halaman proyek dan area terkait */
  links?: readonly { href: string; label: string }[];
  sources?: readonly { label: string; url: string }[];
  /** Slug layanan terkait */
  services: readonly string[];
};

const foto = (slug: string, n: string) => `/images/proyek/${slug}/${n}.webp`;
const updated = '2026-12-26';

export const guides: readonly Guide[] = [
  {
    slug: 'renovasi-dapur-harvest-city',
    title: 'Renovasi dapur di Harvest City, Cileungsi',
    metaTitle: 'Renovasi Dapur Harvest City Cileungsi: Cerita Proyek | AKAA',
    description:
      'Cerita renovasi dapur di Harvest City, Cileungsi: meja beton bentuk L, backsplash granit abu-abu, dan hal yang perlu diputuskan sebelum mulai.',
    updated: '2026-12-31',
    image: foto('renovasi-harvest-city', '01-sampul'),
    answer:
      'Dapur di Perumahan Harvest City ini dibuat dengan meja beton bentuk L dan backsplash granit abu-abu. Kami memotret dapurnya pada 21 Agustus 2026, dan seluruh renovasi rumahnya selesai pada 5 September 2026.',
    photos: [
      {
        src: foto('renovasi-harvest-city', '01-sampul'),
        alt: 'Meja dapur bentuk L dengan kompor tanam, bak cuci, dan backsplash granit abu-abu',
        width: 720,
        height: 356,
      },
      {
        src: foto('renovasi-harvest-city', '02'),
        alt: 'Lorong rumah setelah renovasi di Perumahan Harvest City',
        width: 848,
        height: 478,
      },
      {
        src: foto('renovasi-harvest-city', '03'),
        alt: 'Plafon dan dinding ruangan setelah renovasi selesai',
        width: 848,
        height: 478,
      },
    ],
    sections: [
      {
        title: 'Yang dikerjakan di rumah ini',
        body: [
          'Lingkupnya renovasi dapur, lalu perapian ruangan rumah. Dapurnya mengikuti sudut ruangan, jadi area memasak dan area mencuci berada di dua sisi yang berbeda.',
        ],
        list: [
          'Meja dapur beton bentuk L.',
          'Backsplash granit abu-abu di belakang kompor dan bak cuci.',
          'Kompor tanam dua tungku di satu sisi, bak cuci di sisi lainnya.',
          'Stopkontak di dinding, di atas permukaan meja.',
          'Perapian lorong, dinding, dan plafon ruangan.',
        ],
      },
      {
        title: 'Kenapa meja beton perlu direncanakan dari awal',
        body: [
          'Meja beton menyatu dengan bangunan. Setelah dicor, ukuran lubang kompor, letak bak cuci, dan jalur pipanya sulit digeser. Karena itu, kompor dan bak cuci sebaiknya sudah dipilih sebelum meja dikerjakan, minimal ukurannya sudah pasti.',
          'Kelebihannya, meja beton kokoh dan ruang di bawahnya bisa dibiarkan terbuka dulu. Pintu lemari bawah dapat menyusul bila dananya dibagi bertahap.',
        ],
      },
      {
        title: 'Fungsi backsplash di dapur',
        body: [
          'Dinding di belakang kompor dan bak cuci paling sering terkena minyak dan air. Lapisan granit lebih mudah dilap daripada dinding cat. Tentukan tingginya sejak awal, supaya letak stopkontak dan lemari atas tidak bertabrakan dengan potongan granit.',
        ],
      },
      {
        title: 'Kalau rumah Anda juga di Harvest City',
        body: ['Siapkan hal berikut sebelum survei, supaya pembahasannya langsung ke inti.'],
        list: [
          'Foto dapur dari dua sudut, termasuk dinding belakang.',
          'Ukuran ruangan, walaupun masih perkiraan.',
          'Model kompor dan bak cuci yang diinginkan.',
          'Syarat renovasi dari pengelola: surat izin, jam kerja tukang, dan tempat menaruh material.',
          'Rencana jangka panjang, misalnya ingin menutup area belakang atau tambah lantai.',
        ],
      },
      {
        title: 'Berapa lama dan berapa biayanya?',
        body: [
          'Lama dan biayanya bergantung pada ukuran dapur, bahan meja dan dinding, serta perubahan pipa dan listrik. Tanggal di atas hanya catatan foto proyek ini, bukan patokan untuk rumah lain.',
          'Survei lokasi gratis. Setelah itu rinciannya kami tulis dalam RAB, jadi Anda bisa melihat bagian mana yang ingin dikerjakan dulu.',
        ],
      },
    ],
    links: [
      { href: '/proyek/renovasi-harvest-city', label: 'Proyek renovasi rumah Harvest City' },
      { href: '/area/harvest-city', label: 'Kontraktor di Harvest City' },
      { href: '/area/cileungsi', label: 'Kontraktor Cileungsi' },
      { href: '/panduan/tips-renovasi-dapur', label: 'Panduan ukuran dan bahan dapur' },
    ],
    services: ['kitchen-set', 'renovasi', 'custom-interior'],
  },
  {
    slug: 'cara-memilih-kontraktor',
    title: 'Cara memilih kontraktor rumah',
    metaTitle: 'Cara Memilih Kontraktor Rumah: 8 Hal yang Dicek | AKAA',
    description:
      'Daftar hal yang perlu dicek sebelum memakai kontraktor rumah: portofolio, RAB, kontrak, termin pembayaran, dan pertanyaan saat survei.',
    updated,
    image: foto('sn-house-rancamaya', '11'),
    answer:
      'Bandingkan minimal dua atau tiga kontraktor dengan gambar dan lingkup kerja yang sama. Pilih yang bisa menunjukkan proyek nyata, memberi RAB rinci, dan mau menuliskan kesepakatan. Harga termurah tanpa rincian justru perlu dicurigai.',
    sections: [
      {
        title: 'Yang dicek sebelum survei',
        body: ['Bagian ini bisa dilakukan dari rumah, cukup dengan ponsel.'],
        list: [
          'Alamat kantor yang bisa didatangi, bukan hanya nomor telepon.',
          'Foto proyek yang menunjukkan proses, bukan hanya gambar 3D.',
          'Proyek yang jenisnya mirip dengan kebutuhan Anda.',
          'Cara menjawab pertanyaan: jelas, atau selalu menghindar.',
        ],
      },
      {
        title: 'Pertanyaan saat survei',
        body: [
          'Kontraktor yang baik biasanya balik bertanya. Gunakan daftar ini agar semua calon dinilai dengan ukuran yang sama.',
        ],
        list: [
          'Siapa yang mengawasi tukang setiap hari?',
          'Apa saja yang belum termasuk di dalam harga?',
          'Bagaimana bila ada pekerjaan tambahan di tengah jalan?',
          'Seberapa sering laporan progres dikirim?',
          'Bagaimana menangani perbaikan setelah serah terima?',
        ],
      },
      {
        title: 'Yang harus tertulis',
        body: [
          'Kesepakatan lisan mudah berbeda ingatan. Paling sedikit, tuliskan lingkup pekerjaan, spesifikasi bahan, jadwal, nilai pekerjaan, dan tahap pembayaran.',
          'Kaitkan pembayaran dengan kemajuan pekerjaan, bukan dengan tanggal. Dengan begitu, uang keluar sejalan dengan hasil di lapangan.',
        ],
      },
      {
        title: 'Tanda untuk berhati-hati',
        body: [
          'Satu tanda belum tentu masalah, tetapi beberapa sekaligus layak membuat Anda berhenti sejenak.',
        ],
        list: [
          'Meminta pelunasan sebelum pekerjaan dimulai.',
          'Harga diberikan tanpa melihat lokasi atau gambar.',
          'Menolak merinci bahan yang dipakai.',
          'Mendesak keputusan hari itu juga.',
        ],
      },
    ],
    services: ['bangun-rumah', 'renovasi', 'interior-cafe'],
  },
  {
    slug: 'cara-membaca-rab',
    title: 'Cara membaca RAB bangun rumah & renovasi',
    metaTitle: 'Cara Membaca RAB Bangun Rumah & Renovasi | AKAA',
    description:
      'Belajar membaca Rencana Anggaran Biaya: arti volume, satuan, harga satuan, contoh hitungan, dan pos yang sering terlewat.',
    updated,
    image: foto('sn-house-rancamaya', '14'),
    answer:
      'Setiap baris RAB adalah volume dikali harga satuan. Jadi periksa tiga hal: volumenya sesuai gambar, satuannya jelas, dan spesifikasi bahannya disebut. Dua RAB baru bisa dibandingkan bila ketiganya sama.',
    sections: [
      {
        title: 'Kolom yang ada di RAB',
        body: ['Bentuknya bisa berbeda, tetapi isinya hampir selalu sama.'],
        list: [
          'Uraian pekerjaan: apa yang dikerjakan, misalnya pasangan dinding bata.',
          'Volume dan satuan: m² untuk dinding, m³ untuk beton, titik untuk lampu.',
          'Harga satuan: biaya untuk satu satuan, biasanya bahan ditambah upah.',
          'Jumlah: volume dikali harga satuan.',
        ],
      },
      {
        title: 'Contoh memeriksa volume',
        body: [
          'Dinding panjang 6 meter dan tinggi 3 meter luasnya 18 m². Bila ada pintu 0,9 × 2,1 meter, kurangi 1,89 m², sehingga tersisa sekitar 16,1 m².',
          'Bila RAB menulis 25 m² untuk dinding itu, tanyakan dari mana selisihnya. Bisa jadi ada dinding lain yang digabung, bisa juga salah hitung.',
        ],
      },
      {
        title: 'Pos yang sering terlewat',
        body: ['Pos berikut kecil bila sendiri, tetapi terasa bila semuanya muncul di akhir.'],
        list: [
          'Bongkaran dan buang puing.',
          'Perlindungan barang dan lantai yang tidak direnovasi.',
          'Penyambungan listrik dan air sementara.',
          'Pengurusan izin dan deposit perumahan.',
          'Pembersihan akhir.',
        ],
      },
      {
        title: 'Membandingkan dua penawaran',
        body: [
          'Letakkan keduanya berdampingan dan tandai baris yang hanya ada di salah satunya. Sering kali selisih harga berasal dari pekerjaan yang tidak dihitung.',
          'Setelah itu bandingkan merek dan ukuran bahan. Kata "setara" sebaiknya diganti dengan contoh merek yang disepakati.',
        ],
      },
    ],
    services: ['bangun-rumah', 'bangun-villa', 'renovasi'],
  },
  {
    slug: 'urutan-renovasi-rumah',
    title: 'Urutan renovasi rumah yang benar',
    metaTitle: 'Urutan Renovasi Rumah yang Benar dari Awal | AKAA',
    description:
      'Urutan renovasi rumah dari bongkar, struktur, atap, pipa dan listrik, plester, lantai, cat, sampai perabot agar tidak bongkar dua kali.',
    updated,
    image: foto('renovasi-harvest-city', '02'),
    answer:
      'Kerjakan dari yang kotor ke yang bersih, dari atas ke bawah, dan dari yang tersembunyi ke yang terlihat. Struktur dan atap lebih dulu, lalu pipa dan kabel, plester, lantai, cat, dan terakhir perabot.',
    sections: [
      {
        title: 'Urutan umumnya',
        body: ['Sebagian tahap bisa tumpang tindih, tetapi arah besarnya tetap sama.'],
        list: [
          'Survei, gambar, RAB, dan izin.',
          'Mengosongkan ruangan dan melindungi barang.',
          'Pembongkaran dan buang puing.',
          'Struktur: pondasi, kolom, balok, dan dak.',
          'Atap dan perbaikan kebocoran.',
          'Pipa air dan kabel di dalam dinding.',
          'Dinding, plester, dan acian.',
          'Plafon, lalu pelapis lantai dan dinding.',
          'Kusen, pintu, dan cat.',
          'Lampu, saniter, kitchen set, dan perabot.',
        ],
      },
      {
        title: 'Mengapa urutannya penting',
        body: [
          'Lantai yang dipasang sebelum plafon selesai mudah tergores perancah. Cat yang dikerjakan sebelum atap diperbaiki bisa bernoda pada hujan pertama.',
          'Kitchen set diukur ulang setelah plester dan lantai jadi, karena ukuran ruangan bisa berubah beberapa sentimeter.',
        ],
      },
      {
        title: 'Bila dananya bertahap',
        body: [
          'Dahulukan yang mencegah kerusakan bertambah: atap, struktur, dan pipa. Tampilan bisa menyusul.',
          'Buat gambar lengkap sejak awal meski dikerjakan sebagian. Pipa dan kabel untuk tahap berikutnya bisa ditanam sekarang dan ditutup sementara.',
        ],
      },
      {
        title: 'Tetap tinggal di rumah atau pindah',
        body: [
          'Renovasi satu ruangan biasanya masih bisa dilalui sambil tinggal. Bila atap dibuka, air dimatikan lama, atau lebih dari separuh rumah dibongkar, pindah sementara lebih aman.',
        ],
      },
    ],
    services: ['renovasi', 'cat-washpaint-epoxy', 'bongkar-buang-puing'],
  },
  {
    slug: 'cek-sebelum-tambah-lantai',
    title: 'Yang harus dicek sebelum tambah lantai',
    metaTitle: 'Sebelum Tambah Lantai Rumah: 6 Hal yang Dicek | AKAA',
    description:
      'Rumah satu lantai mau ditingkat? Cek pondasi, kolom, tangga, pipa, izin, dan tempat tinggal sementara sebelum mulai.',
    updated,
    image: foto('renovasi-rumah-office', '01'),
    answer:
      'Pastikan dulu pondasi dan kolom sanggup menahan beban baru. Bila tidak, struktur harus diperkuat atau dibuat rangka baru. Keputusan ini perlu melibatkan ahli struktur, bukan perkiraan dari melihat dinding saja.',
    sections: [
      {
        title: '1. Pondasi dan kolom',
        body: [
          'Rumah satu lantai umumnya dirancang hanya untuk satu lantai. Cari gambar aslinya ke pengembang atau pemilik lama.',
          'Bila gambar tidak ada, ukuran pondasi dan isi besi kolom diperiksa langsung di beberapa titik.',
        ],
      },
      {
        title: '2. Retak yang sudah ada',
        body: [
          'Retak rambut di plester berbeda dengan retak miring yang lebar di dinding. Yang kedua bisa menandakan pondasi bergerak, dan penyebabnya harus dibereskan sebelum beban ditambah.',
        ],
      },
      {
        title: '3. Tangga dan pipa',
        body: [
          'Tentukan letak tangga sebelum membagi kamar. Lalu susun kamar mandi atas sedekat mungkin dengan jalur pipa bawah.',
          'Jangan lupa talang dan pembuangan air dari atap baru, terutama untuk rumah yang menempel dengan tetangga.',
        ],
      },
      {
        title: '4. Izin dan aturan perumahan',
        body: [
          'Menambah lantai mengubah struktur bangunan sehingga umumnya memerlukan PBG. Perumahan juga bisa membatasi tinggi bangunan.',
        ],
      },
      {
        title: '5. Tetangga',
        body: [
          'Foto kondisi dinding tetangga sebelum mulai dan beri tahu jadwal pekerjaan berisik. Ini mencegah salah paham bila nanti ada retak.',
        ],
      },
      {
        title: '6. Tempat tinggal selama pengerjaan',
        body: [
          'Begitu atap lama dibuka, rumah tidak terlindung dari hujan. Siapkan tempat tinggal sementara untuk tahap struktur.',
        ],
      },
    ],
    services: ['tambah-lantai', 'beton-readymix', 'renovasi'],
  },
  {
    slug: 'penyebab-atap-bocor',
    title: 'Penyebab atap bocor & cara menemukannya',
    metaTitle: 'Penyebab Atap Bocor & Cara Menemukannya | AKAA',
    description:
      'Bedakan bocor atap, rembesan dak, dan pipa rusak dari pola nodanya. Langkah aman mencari sumber bocor sebelum memanggil tukang.',
    updated,
    image: foto('sn-house-rancamaya', '08'),
    answer:
      'Catat kapan air muncul. Bila hanya saat hujan, curigai atap, talang, atau dinding luar. Bila tetap menetes saat kering, periksa pipa atau kamar mandi di atasnya. Titik bocor sering tidak tepat di atas nodanya.',
    sections: [
      {
        title: 'Membaca pola noda',
        body: ['Foto noda setiap habis hujan. Perubahannya memberi petunjuk.'],
        list: [
          'Noda melingkar kekuningan di plafon: air menetes berulang dari atas.',
          'Lembap memanjang di pertemuan dinding dan plafon: periksa talang atau sambungan atap ke dinding.',
          'Dinding bawah lembap terus: kemungkinan air tanah naik, bukan bocor atap.',
          'Basah di bawah kamar mandi lantai atas: periksa saluran buang dan nat lantai.',
        ],
      },
      {
        title: 'Penyebab yang paling umum',
        body: ['Mulai dari yang mudah diperiksa.'],
        list: [
          'Talang tersumbat daun sehingga air meluap ke dalam.',
          'Genteng bergeser atau pecah.',
          'Sekrup atap logam longgar atau karetnya getas.',
          'Dak tidak miring ke saluran buang sehingga air menggenang.',
          'Lapisan kedap air sudah rusak.',
        ],
      },
      {
        title: 'Penanganan sementara',
        body: [
          'Tampung air dan pindahkan barang elektronik. Bila air dekat lampu atau stopkontak, matikan listrik di bagian itu lewat MCB.',
          'Jangan naik ke atap saat hujan atau licin.',
        ],
      },
      {
        title: 'Kapan perlu dibongkar',
        body: [
          'Kebocoran di satu titik biasanya cukup diperbaiki setempat. Bila bocor muncul di banyak tempat atau rangkanya sudah lapuk, memperbaiki seluruh bidang atap lebih masuk akal daripada menambal berulang.',
        ],
      },
    ],
    services: ['perbaikan-atap-bocor', 'renovasi'],
  },
  {
    slug: 'pbg-untuk-renovasi',
    title: 'PBG untuk bangun & renovasi rumah',
    metaTitle: 'PBG Pengganti IMB untuk Renovasi Rumah | AKAA',
    description:
      'Penjelasan singkat PBG pengganti IMB: kapan diperlukan saat bangun atau renovasi rumah, dokumen yang disiapkan, dan tempat mengurusnya.',
    updated,
    image: foto('sn-house-rancamaya', '01'),
    answer:
      'PBG (Persetujuan Bangunan Gedung) menggantikan IMB sejak PP Nomor 16 Tahun 2021. PBG diajukan untuk membangun baru dan mengubah bangunan, lewat sistem SIMBG. Untuk pekerjaan ringan, tanyakan ke dinas setempat karena penerapannya bisa berbeda.',
    sections: [
      {
        title: 'Pekerjaan yang perlu dicek izinnya',
        body: ['Bila rencana Anda masuk daftar ini, hubungi dinas lebih dulu sebelum membongkar.'],
        list: [
          'Membangun rumah baru.',
          'Menambah lantai atau memperluas bangunan.',
          'Mengubah kolom, balok, atau bagian struktur lain.',
          'Mengubah fungsi, misalnya rumah menjadi tempat usaha atau kos.',
        ],
      },
      {
        title: 'Bagaimana dengan IMB lama?',
        body: [
          'IMB yang sudah terbit sebelum aturan baru tetap berlaku. Simpan dokumennya, karena akan diperlukan saat mengajukan perubahan bangunan.',
        ],
      },
      {
        title: 'Dokumen yang biasanya disiapkan',
        body: ['Persyaratan pastinya tampil di SIMBG sesuai jenis bangunan dan daerah.'],
        list: [
          'Identitas pemilik.',
          'Bukti kepemilikan tanah.',
          'Gambar arsitektur dan struktur.',
          'Data bangunan lama bila merenovasi.',
        ],
      },
      {
        title: 'Izin dari pengelola perumahan',
        body: [
          'Persetujuan pengelola cluster atau apartemen terpisah dari PBG. Memiliki yang satu tidak menggantikan yang lain.',
        ],
      },
    ],
    sources: [
      {
        label: 'PP Nomor 16 Tahun 2021 (JDIH Kementerian PKP)',
        url: 'https://jdih.pkp.go.id/produk-hukum/file/pp-nomor-16-tahun-2021-tanpa-lampiran.pdf',
      },
      {
        label: 'Cara memperoleh PBG (Indonesia Baik)',
        url: 'https://indonesiabaik.id/infografis/cara-memperoleh-persetujuan-bangunan-gedung',
      },
    ],
    services: ['bangun-rumah', 'tambah-lantai', 'bongkar-buang-puing'],
  },
  {
    slug: 'tips-renovasi-dapur',
    title: 'Panduan renovasi dapur rumah',
    metaTitle: 'Panduan Renovasi Dapur: Ukuran & Urutan Kerja | AKAA',
    description:
      'Ukuran meja dapur, jarak kabinet, urutan pipa dan listrik, serta pilihan meja beton atau granit sebelum merenovasi dapur.',
    updated,
    image: foto('renovasi-harvest-city', '01'),
    answer:
      'Tentukan dulu letak kompor, bak cuci, dan kulkas. Setelah itu baru pipa, stopkontak, lantai, dan kabinet. Memindahkan titik air setelah kitchen set terpasang berarti membongkar lagi.',
    sections: [
      {
        title: 'Ukuran yang bisa dijadikan patokan',
        body: ['Sesuaikan lagi dengan tinggi badan orang yang paling sering memasak.'],
        list: [
          'Tinggi meja: sekitar 80 sampai 90 cm.',
          'Kedalaman meja: sekitar 60 cm.',
          'Jarak meja ke kabinet atas: sekitar 50 sampai 60 cm.',
          'Lorong di depan meja: minimal sekitar 90 cm.',
        ],
      },
      {
        title: 'Memilih permukaan meja',
        body: [
          'Meja beton kokoh dan bisa dibentuk sesuai ruang, tetapi perlu dilapisi agar tidak menyerap noda. Granit lebih mudah dilap dan tahan panas, dengan sambungan yang terlihat pada meja panjang.',
          'Pada rumah di Harvest City, kami memadukan meja beton dengan backsplash granit abu-abu.',
        ],
      },
      {
        title: 'Titik listrik dan air',
        body: ['Tandai semuanya di dinding sebelum plester.'],
        list: [
          'Stopkontak terpisah untuk kulkas dan alat berdaya besar.',
          'Stopkontak di atas meja, jauh dari bak cuci.',
          'Keran tutup di bawah bak cuci supaya mudah diperbaiki.',
          'Lampu di bawah kabinet atas agar meja tidak gelap.',
        ],
      },
      {
        title: 'Memasak selama renovasi',
        body: [
          'Siapkan meja kecil, kompor portabel, dan sumber air di ruangan lain. Jauhkan tabung gas dari area pemotongan dan pengelasan.',
        ],
      },
    ],
    services: ['kitchen-set', 'pasang-lantai-granit', 'renovasi'],
  },
  {
    slug: 'memilih-lantai-rumah',
    title: 'Memilih lantai: keramik, granit, parket, epoxy',
    metaTitle: 'Keramik, Granit, Parket, atau Epoxy? Pilih Lantai | AKAA',
    description:
      'Perbandingan lantai keramik, granit alam, parket kayu, dan epoxy menurut ruangan, perawatan, dan hal yang dicek sebelum memasang.',
    updated,
    image: foto('granit-black-galaxy-bekasi', '02'),
    answer:
      'Pilih menurut ruangannya. Keramik cocok untuk hampir semua ruang dan area basah, granit alam untuk ruang utama, parket untuk kamar, dan epoxy untuk garasi atau ruang kerja.',
    sections: [
      {
        title: 'Keramik',
        body: [
          'Pilihannya banyak dan mudah dirawat. Untuk kamar mandi dan teras, pilih permukaan kasar supaya tidak licin. Simpan beberapa keping cadangan karena motif bisa berhenti diproduksi.',
        ],
      },
      {
        title: 'Granit alam',
        body: [
          'Keras dan coraknya khas. Warna gelap mengilap seperti Black Galaxy terlihat mewah, tetapi debu dan bekas air juga lebih tampak. Kerataan lantai dasar sangat menentukan hasilnya.',
        ],
      },
      {
        title: 'Parket kayu',
        body: [
          'Terasa hangat di kaki dan cocok untuk kamar tidur. Hindari area yang sering basah, dan pastikan lantai di bawahnya kering.',
        ],
      },
      {
        title: 'Epoxy',
        body: [
          'Lapisan tanpa nat yang mudah disapu. Cocok untuk garasi, koridor, dan ruang kerja. Beton di bawahnya harus kering dan bersih supaya tidak mengelupas.',
        ],
      },
      {
        title: 'Sebelum memutuskan',
        body: ['Cek empat hal ini di rumah Anda.'],
        list: [
          'Berapa tinggi lantai akhir dibanding pintu yang ada?',
          'Apakah ada anak kecil atau orang tua yang mudah terpeleset?',
          'Seberapa sering ruangan terkena air?',
          'Siapa yang membersihkan dan seberapa sering?',
        ],
      },
    ],
    services: ['pasang-lantai-granit', 'cat-washpaint-epoxy', 'renovasi'],
  },
  {
    slug: 'menghitung-bata-merah',
    title: 'Menghitung kebutuhan bata merah',
    metaTitle: 'Kalkulator Kebutuhan Bata Merah per m² Dinding | AKAA',
    description:
      'Hitung jumlah bata merah untuk dinding rumah. Masukkan panjang, tinggi, dan luas bukaan. Lengkap dengan rumus dan contoh hitungannya.',
    updated,
    image: foto('sn-house-rancamaya', '05'),
    answer:
      'Jumlah bata = luas dinding bersih dibagi luas satu bata beserta spesinya. Untuk bata jumbo 22 × 8 cm dengan spesi 2 cm, hasilnya sekitar 42 bata per m², belum termasuk cadangan.',
    tool: 'bata',
    sections: [
      {
        title: 'Rumusnya',
        body: [
          'Tambahkan tebal spesi ke panjang dan tinggi bata. Untuk bata jumbo: (22 + 2) × (8 + 2) = 240 cm², atau 0,024 m². Satu meter persegi dibagi 0,024 menghasilkan 41,7 bata.',
          'Rumus ini untuk dinding setengah bata, yaitu bata dipasang memanjang dengan tebal dinding sekitar 10 cm sebelum plester.',
        ],
      },
      {
        title: 'Contoh',
        body: [
          'Dinding 6 × 3 meter dengan satu pintu 0,9 × 2,1 meter punya luas bersih 16,11 m². Kebutuhannya 16,11 dibagi 0,024, yaitu sekitar 672 bata. Dengan cadangan 5%, pesan sekitar 706 bata.',
        ],
      },
      {
        title: 'Yang membuat hasil berbeda',
        body: ['Anggap hasil hitungan sebagai perkiraan, lalu sesuaikan di lapangan.'],
        list: [
          'Ukuran bata berbeda beberapa milimeter tiap pembakaran.',
          'Spesi tukang bisa lebih tebal atau lebih tipis.',
          'Dinding satu bata butuh sekitar dua kali lebih banyak.',
          'Kolom dan balok beton mengurangi luas pasangan bata.',
        ],
      },
    ],
    services: ['bata-merah', 'bangun-rumah'],
  },
  {
    slug: 'menghitung-beton-dak',
    title: 'Menghitung beton untuk dak & lantai',
    metaTitle: 'Kalkulator Volume Beton Dak (m³) & Persiapan Cor | AKAA',
    description:
      'Hitung volume beton readymix untuk dak atau lantai dalam m³, lengkap dengan contoh dan daftar persiapan sebelum truk datang.',
    updated,
    image: foto('renovasi-rumah-office', '03'),
    answer:
      'Volume beton = panjang × lebar × tebal, semuanya dalam meter. Dak 8 × 5 meter setebal 12 cm butuh 8 × 5 × 0,12 = 4,8 m³. Tambahkan sedikit cadangan, dan hitung balok terpisah.',
    tool: 'beton',
    sections: [
      {
        title: 'Jangan lupa balok',
        body: [
          'Volume dak belum termasuk balok di bawahnya. Hitung tiap balok dengan cara yang sama: lebar × tinggi di bawah dak × panjang, lalu jumlahkan.',
        ],
      },
      {
        title: 'Tebal mengikuti gambar struktur',
        body: [
          'Angka 12 cm di contoh hanya untuk latihan menghitung. Tebal dak, ukuran besi, dan mutu beton ditentukan oleh perencana struktur menurut bentang dan bebannya.',
        ],
      },
      {
        title: 'Sebelum hari pengecoran',
        body: ['Truk mixer tidak bisa menunggu lama, jadi semuanya harus siap lebih dulu.'],
        list: [
          'Bekisting rapat dan penyangganya kokoh.',
          'Pembesian sudah dicek dan bersih.',
          'Pipa dan kotak lampu di dalam dak sudah terpasang.',
          'Jalur truk, pompa, dan tempat cuci alat sudah jelas.',
          'Terpal tersedia bila hujan turun.',
        ],
      },
      {
        title: 'Setelah dicor',
        body: [
          'Jaga permukaan tetap lembap pada hari-hari pertama agar beton tidak cepat kering dan retak. Penyangga dilepas sesuai arahan perencana, bukan karena permukaannya sudah terasa keras.',
        ],
      },
    ],
    services: ['beton-readymix', 'tambah-lantai', 'bangun-rumah'],
  },
  {
    slug: 'persiapan-bongkar-rumah',
    title: 'Persiapan sebelum bongkar rumah',
    metaTitle: 'Persiapan Bongkar Rumah: Daftar Cek Pemilik | AKAA',
    description:
      'Daftar persiapan bongkar rumah: memutus listrik dan air, memilah barang, memberi tahu tetangga, dan mengatur pembuangan puing.',
    updated,
    image: foto('sn-house-rancamaya', '02'),
    answer:
      'Putus sambungan listrik, air, dan gas, kosongkan rumah, lalu dokumentasikan bangunan tetangga. Setelah itu baru tentukan cara bongkar dan jalur truk puing.',
    sections: [
      {
        title: 'Satu sampai dua minggu sebelumnya',
        body: ['Bagian ini paling sering menunda pekerjaan bila terlambat.'],
        list: [
          'Ajukan pemutusan atau pemindahan listrik ke PLN.',
          'Tutup aliran air dan lepas tabung gas.',
          'Beri tahu RT dan tetangga tentang jadwalnya.',
          'Tanyakan izin yang dibutuhkan ke dinas dan pengelola perumahan.',
        ],
      },
      {
        title: 'Memilah barang',
        body: [
          'Kusen kayu, genteng, pagar besi, dan saniter yang masih baik bisa disimpan atau dijual. Tandai dengan jelas, karena membongkar untuk diselamatkan berbeda caranya dengan membongkar untuk dibuang.',
        ],
      },
      {
        title: 'Alat berat atau manual',
        body: [
          'Excavator lebih cepat untuk rumah yang berdiri sendiri dan bisa dijangkau dari jalan. Rumah gandeng, gang sempit, atau bongkaran sebagian lebih aman dikerjakan manual.',
        ],
      },
      {
        title: 'Puing',
        body: [
          'Tanyakan ke mana puing dibuang dan apakah biaya angkut sudah termasuk. Puing bersih kadang bisa dipakai sebagai urugan, tetapi kayu, plastik, dan besi harus dipisahkan.',
        ],
      },
    ],
    services: ['bongkar-buang-puing', 'bangun-rumah'],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
