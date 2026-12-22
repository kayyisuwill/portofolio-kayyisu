/* Tampilan aplikasi yang dibuat ulang dari kode aslinya. Semua isinya data contoh. */
(function () {
  const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
  window.rp = rp;

  const garis = isi => `<svg viewBox="0 0 48 48" aria-hidden="true">${isi}</svg>`;
  window.IKON = {
    klinik: garis('<path d="M8 42V18l16-10 16 10v24M4 42h40M20 42V32h8v10M24 17v9M19.500 21.500h9"/>'),
    farmasi: garis('<path d="M6 17 24 8l18 9v18l-18 9-18-9zM6 17l18 9 18-9M24 26v18M15 12.500l18 9"/>'),
    apotek: garis('<path d="M11 5h26v38l-5-4-4 4-4-4-4 4-4-4-5 4zM17 15h14M17 22h14M17 29h8"/>'),
    billing: garis('<path d="M5 38V14M5 30h38v8M43 30v-5a6 6 0 0 0-6-6H20v11M12.500 26a4 4 0 1 0 0-8 4 4 0 0 0 0 8"/>'),
    satusehat: garis('<path d="M13 36a9 9 0 0 1-1-17.900A13 13 0 0 1 37 20a8 8 0 0 1-1 16M24 42V25M17.500 31 24 24.500l6.500 6.500"/>'),
    kembali: garis('<path d="M30 10 16 24l14 14"/>'),
    maju: garis('<path d="m18 10 14 14-14 14"/>'),
    daftar: garis('<path d="M8 10v28M17 10v28M26 10v28M35 10h6v28h-6z"/>'),
    waktu: garis('<circle cx="24" cy="26" r="15"/><path d="M24 17v9l6 4M19 5h10"/>'),
    penuh: garis('<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30"/>'),
    tutup: garis('<path d="m12 12 24 24M36 12 12 36"/>')
  };

  const resep = [
    ['10.05', 'Pasien Contoh 01', 'Poli Anak', '3 obat, 1 racikan', 'Belum terlayani', 'am'],
    ['09.52', 'Pasien Contoh 02', 'Poli Kandungan', '2 obat', 'Belum terlayani', 'am'],
    ['09.40', 'Pasien Contoh 03', 'IGD', '4 obat', 'Sudah terlayani', 'tl'],
    ['09.18', 'Pasien Contoh 04', 'Poli Anak', '1 obat, 1 racikan', 'Sudah diserahkan', 'gr'],
    ['09.02', 'Pasien Contoh 05', 'Poli Kandungan', '2 obat', 'Sudah diserahkan', 'gr']
  ];

  window.MOCK = {
    farmasi: () => `<div class="app app-farmasi">
      <aside><div class="logo"><i>+</i><b>Farmasi</b></div>
        <small>PELAYANAN</small><span class="on">Daftar resep</span>
        <small>OBAT, ALKES &amp; BHP</small><span>Data obat</span><span>Stok opname</span><span>Penerimaan</span><span>Riwayat</span></aside>
      <main><h4>Daftar resep dokter</h4>
        <div class="stat"><p><span>Total resep</span><b>5</b></p><p><span>Belum terlayani</span><b>2</b></p><p><span>Sudah terlayani</span><b>1</b></p><p><span>Sudah diserahkan</span><b>2</b></p></div>
        <table><thead><tr><th>Waktu</th><th>Pasien</th><th>Poli / dokter</th><th>Resep</th><th>Status</th></tr></thead><tbody>
        ${resep.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}<br><em>dr. Contoh</em></td><td>${r[3]}</td><td><u class="${r[5]}">${r[4]}</u></td></tr>`).join('')}
        </tbody></table></main></div>`,

    billing: () => `<div class="app app-billing">
      <header><i>+</i><div><b>Billing Rawat Inap</b><span>Kelola tagihan pasien</span></div></header>
      <div class="bl"><aside><strong>Daftar Pasien</strong><div class="cari">Cari nama atau No. RM</div>
        <p class="on"><b>Pasien Contoh 01</b><span>Kelas 1, hari ke-3</span></p><p><b>Pasien Contoh 02</b><span>Kelas 2, hari ke-2</span></p><p><b>Pasien Contoh 03</b><span>VIP, hari ke-1</span></p></aside>
      <main><div class="tab"><span class="on">Rincian Tagihan</span><span>Copy Resep</span><span>Radiologi</span><span>Hasil Lab</span><span>Retur Obat</span></div>
        <table><thead><tr><th>Rincian</th><th>Jumlah</th><th>Biaya</th></tr></thead><tbody>
        <tr><td>Kamar kelas 1</td><td>3 hari</td><td>Rp 1.050.000</td></tr><tr><td>Tindakan dokter dan perawat</td><td>5</td><td>Rp 1.250.000</td></tr>
        <tr><td>Obat dan bahan habis pakai</td><td>12</td><td>Rp 640.000</td></tr><tr><td>Laboratorium</td><td>2</td><td>Rp 285.000</td></tr><tr><td>Radiologi</td><td>1</td><td>Rp 175.000</td></tr></tbody></table></main>
      <section><strong>Ringkasan Tagihan</strong><p><span>Kamar</span><b>1.050.000</b></p><p><span>Tindakan</span><b>1.250.000</b></p><p><span>Obat &amp; BHP</span><b>640.000</b></p><p><span>Penunjang</span><b>460.000</b></p>
        <p class="tot"><span>Total draf</span><b>Rp 3.400.000</b></p><div class="btn">Simpan Draft</div><div class="btn ln">Cetak Nota</div></section></div></div>`,

    satusehat: () => `<div class="app app-ss">
      <header><i></i><div><b>Asisten SATUSEHAT</b><span>Pengiriman data harian</span></div></header>
      <div class="jml"><p><b>4</b>rawat inap tertinggal</p><p><b>18</b>data siap kirim</p><p><b>2</b>perlu diperiksa</p></div>
      ${[['P1', 'Pasien Contoh 01', 'Rawat inap', 'Siap dikirim', 'siap'], ['P2', 'Pasien Contoh 02', 'Rawat inap', 'NIK bermasalah', 'awas'], ['P3', 'Pasien Contoh 03', 'Rawat jalan', 'Terkirim', 'ok'], ['P4', 'Pasien Contoh 04', 'Rawat inap', 'Kamar belum dipetakan', 'awas'], ['P5', 'Pasien Contoh 05', 'Rawat jalan', 'Siap dikirim', 'siap']]
        .map(r => `<div class="brs"><i>${r[0]}</i><div><b>${r[1]}</b><span>${r[2]}</span></div><u class="${r[4]}">${r[3]}</u></div>`).join('')}</div>`
  };

  window.VISUAL = v => v.gambar
    ? `<img src="${v.gambar}" alt="${v.ket}" draggable="false">`
    : MOCK[v.mock]();
})();
