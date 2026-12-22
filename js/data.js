/* Semua teks proyek ada di sini. Ubah isinya langsung di file ini. */
window.PROYEK = [
  {
    id: 'klinik',
    nama: 'Sistem Klinik',
    lengkap: 'Sistem Klinik Multi-Cabang',
    kalimat: 'Satu sistem untuk klinik dengan beberapa cabang, dari pendaftaran sampai laporan keuangan.',
    pendek: 'Semua cabang dalam satu sistem',
    uraian: 'Setiap petugas masuk dengan perannya sendiri dan hanya melihat data cabangnya. Pendaftaran, tindakan, stok, kasir, dan keuangan memakai data yang sama, sehingga satu transaksi tidak perlu dicatat ulang di bagian lain.',
    modul: [
      ['Pendaftaran & antrean', 'Mendaftarkan pasien, memilih dokter dan ruangan, lalu mencatat tanda vital sebelum pasien masuk antrean.'],
      ['Dokter, ners, terapis', 'Mencatat pemeriksaan, tindakan, dan resep. Pemakaian bahan pada treatment ikut mengurangi stok cabang.'],
      ['Permintaan stok gudang', 'Cabang mengajukan kebutuhan barang ke gudang utama. Stok baru berpindah setelah admin memvalidasi.'],
      ['Penerimaan barang', 'Barang dari pemasok masuk ke gudang utama, bukan langsung ke cabang, supaya asal stok tetap jelas.'],
      ['Stok opname', 'Menyesuaikan stok di sistem dengan jumlah fisik, baik di gudang maupun di cabang.'],
      ['Kasir', 'Menerima pembayaran kunjungan dan penjualan bebas, mencetak nota, serta menangani refund yang mengembalikan stok.'],
      ['Paket, voucher, deposit', 'Mengelola paket perawatan bersesi, voucher, dan saldo deposit milik pasien.'],
      ['Laporan keuangan', 'Laporan kasir, penjualan, fee petugas, paket, dan deposit per cabang, dengan ekspor ke Excel.']
    ],
    teknis: [
      'Data operasional dipindahkan bertahap dari file JSON ke database SQL.',
      'Transaksi kasir dicegah tersimpan dua kali saat halaman dimuat ulang.',
      'Akses data dibatasi menurut peran dan cabang pengguna.'
    ],
    teknologi: ['PHP', 'MySQL', 'JavaScript', 'PhpSpreadsheet'],
    visual: [
      { gambar: 'assets/screenshots/klinik-pendaftaran.png', ket: 'Pendaftaran antrean pasien' },
      { gambar: 'assets/screenshots/klinik-data-obat.png', ket: 'Data obat dan stok gudang utama' }
    ]
  },
  {
    id: 'farmasi',
    nama: 'Khanza Farmasi',
    lengkap: 'Khanza Farmasi',
    kalimat: 'Aplikasi web farmasi rumah sakit, dari resep dokter sampai stok dan jurnal.',
    pendek: 'Resep, stok, dan jurnal terhubung',
    uraian: 'Aplikasi ini terhubung ke SIMRS Khanza, sistem informasi yang dipakai rumah sakit. Resep yang ditulis dokter langsung muncul di farmasi. Setelah divalidasi, stok, jurnal, dan tagihan pasien ikut diperbarui.',
    modul: [
      ['Resep masuk otomatis', 'Daftar resep dokter diperbarui setiap 10 detik, lengkap dengan status belum terlayani, terlayani, atau diserahkan.'],
      ['Obat racikan & nonracikan', 'Isian obat mengikuti order dokter. Petugas tinggal memeriksa, menambah, atau mengganti.'],
      ['Validasi & kirim ke kasir', 'Satu validasi mencatat pemberian obat, mengurangi stok, membuat jurnal, dan meneruskan tagihan.'],
      ['Master obat', 'Data barang, harga beli, dan harga jual dikelola di satu tempat, dengan ekspor Excel.'],
      ['Penerimaan & faktur', 'Mencatat barang datang beserta faktur, diskon, dan PPN. Stok bertambah dan hutang usaha tercatat.'],
      ['Stok opname', 'Petugas mengisi jumlah nyata per lokasi. Sistem mencatat selisih dan riwayatnya.'],
      ['Riwayat stok', 'Setiap pergerakan stok bisa ditelusuri kembali.'],
      ['Cetak nota', 'Nota pelayanan dicetak ke printer thermal 58 mm.']
    ],
    teknis: [
      'Setiap penyimpanan memakai satu transaksi database. Bila satu bagian gagal, semuanya dibatalkan.',
      'Stok dikunci saat disimpan supaya aman dipakai beberapa petugas bersamaan.',
      'Harga dihitung ulang di server, bukan dipercaya dari browser.'
    ],
    teknologi: ['PHP', 'MySQL', 'JavaScript', 'Terhubung ke SIMRS Khanza'],
    visual: [{ mock: 'farmasi', ket: 'Daftar resep dokter' }]
  },
  {
    id: 'apotek',
    nama: 'Sistem Apotek',
    lengkap: 'Sistem Resep, Apotek, dan Kasir',
    kalimat: 'Resep dokter langsung masuk ke apotek dan kasir, tanpa disalin ulang.',
    pendek: 'Dari resep dokter sampai nota',
    uraian: 'Digunakan di RSKIA Mahkota Bunda. Dokter, apotek, dan kasir bekerja pada data yang sama. Resep berpindah antarlayar dengan statusnya, dan setiap perubahan stok meninggalkan catatan.',
    modul: [
      ['Resep dokter', 'Dokter menulis resep beserta umur, berat badan, dan catatan racikan pasien.'],
      ['Penyiapan obat', 'Apotek memilih obat dari master. Harga terhitung dan stok berkurang otomatis.'],
      ['Penjualan tanpa resep', 'Kasir bisa melayani pembeli langsung, termasuk untuk obat racikan.'],
      ['Kasir & nota', 'Pembayaran tunai dan nontunai, dengan cetak struk thermal atau kwitansi.'],
      ['Log perubahan stok', 'Mencatat waktu, stok sebelum, stok sesudah, dan selisih setiap perubahan.'],
      ['Laporan keuntungan', 'Membandingkan harga jual dan harga modal untuk setiap obat yang terjual.'],
      ['Ekspor Excel', 'Laporan bisa diunduh untuk diolah atau diarsipkan.']
    ],
    teknis: [
      'Memperbaiki stok yang terpotong dua kali saat transaksi disimpan.',
      'Memperbaiki bentrokan data saat stok opname dilakukan bersamaan.',
      'Kasir menerima suara dan pemberitahuan ketika ada transaksi baru.'
    ],
    teknologi: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    visual: [{ gambar: 'assets/screenshots/apotek-log-stok.png', ket: 'Log perubahan stok obat' }]
  },
  {
    id: 'billing',
    nama: 'Billing Ranap',
    lengkap: 'Billing Rawat Inap',
    kalimat: 'Semua rincian tagihan pasien rawat inap terkumpul di satu tempat.',
    pendek: 'Seluruh tagihan dalam satu nota',
    uraian: 'Biaya kamar, tindakan, obat, dan pemeriksaan ditarik dari SIMRS Khanza, lalu diperiksa petugas sebelum nota dicetak. Petugas bekerja pada draf, sehingga transaksi asli tidak berubah selama tagihan disusun.',
    modul: [
      ['Rincian tagihan', 'Biaya dikelompokkan menurut kamar, tindakan, obat, laboratorium, radiologi, dan lainnya.'],
      ['Nota', 'Tagihan yang sudah diperiksa dicetak sebagai nota.'],
      ['Rekap pasien & dokter', 'Rekap per periode, bisa disaring menurut dokter, penjamin, dan status tagihan.'],
      ['Riwayat ruangan', 'Menampilkan perpindahan kamar pasien selama dirawat.'],
      ['Hasil lab & radiologi', 'Petugas bisa memeriksa hasil penunjang tanpa berpindah aplikasi.'],
      ['Copy resep', 'Menampilkan resep pasien beserta nama penginput dan waktunya.'],
      ['Retur obat', 'Obat yang dikembalikan terlihat saat tagihan diperiksa.']
    ],
    teknis: [
      'Data terbaru dapat ditarik tanpa menimpa draf yang sudah diperiksa.',
      'Tagihan yang sudah final dikunci dari perubahan.',
      'Login memakai akun Khanza yang sudah dimiliki petugas.'
    ],
    teknologi: ['PHP', 'MySQL', 'JavaScript', 'Terhubung ke SIMRS Khanza'],
    visual: [{ mock: 'billing', ket: 'Rincian dan ringkasan tagihan' }]
  },
  {
    id: 'satusehat',
    nama: 'Asisten SATUSEHAT',
    lengkap: 'Asisten SATUSEHAT',
    kalimat: 'Menunjukkan data yang belum terkirim ke Kementerian Kesehatan, beserta penyebabnya.',
    pendek: 'Data tertinggal langsung ketahuan',
    uraian: 'SATUSEHAT adalah platform data kesehatan Kementerian Kesehatan. Aplikasi ini membantu petugas menemukan data pelayanan yang tertinggal, memahami penghambatnya, lalu mengirimkannya setelah siap.',
    modul: [
      ['Data belum terkirim', 'Daftar kunjungan rawat inap dan rawat jalan yang datanya masih tertinggal.'],
      ['Penyebab gagal kirim', 'Menjelaskan penghambatnya, misalnya NIK bermasalah atau data yang belum dipetakan.'],
      ['Pemeriksaan NIK', 'Mencocokkan NIK pasien dengan data di SATUSEHAT.'],
      ['Pratinjau & pengiriman', 'Petugas melihat isi data lebih dulu, lalu mengirimnya.'],
      ['Dashboard bulanan', 'Jumlah data terkirim per jenis, dilihat per bulan.']
    ],
    teknis: [
      'Kodenya menangani 21 jenis data berstandar HL7 FHIR, format pertukaran data kesehatan internasional.',
      'Gambar radiologi dicari otomatis di server Orthanc.',
      'Mode demo menyamarkan identitas pasien.'
    ],
    teknologi: ['PHP', 'MySQL', 'REST API', 'HL7 FHIR'],
    visual: [{ mock: 'satusehat', ket: 'Daftar data yang belum terkirim' }]
  }
];
