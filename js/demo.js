/* Fitur bergerak tiap proyek dan simulasi penerimaan barang. Semua angka adalah data contoh. */
(function () {
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  const BATAL = Symbol('batal');

  /* Satu sesi demo. Dibatalkan begitu layar ditinggalkan. */
  window.Sesi = class {
    constructor() { this.aktif = true; this.terbang = new Set(); }
    tunggu(ms) {
      return new Promise((ok, gagal) => setTimeout(() => this.aktif ? ok() : gagal(BATAL), tenang.matches ? 0 : ms));
    }
    hentikan() { this.aktif = false; this.terbang.forEach(e => e.remove()); this.terbang.clear(); }
    async angka(el, dari, ke, ms = 700, format = n => Math.round(n).toLocaleString('id-ID')) {
      if (!tenang.matches) {
        const mulai = performance.now();
        await new Promise(ok => {
          const langkah = t => {
            const p = Math.min(1, (t - mulai) / ms);
            if (!this.aktif || p === 1) return ok();
            el.textContent = format(dari + (ke - dari) * (1 - Math.pow(1 - p, 3)));
            requestAnimationFrame(langkah);
          };
          requestAnimationFrame(langkah);
        });
      }
      if (!this.aktif) throw BATAL;
      el.textContent = format(ke);
    }
    /* Menerbangkan benda kecil dari satu elemen ke elemen lain. */
    async terbangkan(html, kelas, asal, tujuan, ms = 850) {
      if (tenang.matches) return;
      const a = asal.getBoundingClientRect(), b = tujuan.getBoundingClientRect();
      const e = document.createElement('div');
      e.className = 'terbang ' + kelas; e.innerHTML = html; e.setAttribute('aria-hidden', 'true');
      document.body.append(e); this.terbang.add(e);
      const w = e.offsetWidth, h = e.offsetHeight;
      const x1 = a.left + a.width / 2 - w / 2, y1 = a.top + a.height / 2 - h / 2;
      const x2 = b.left + b.width / 2 - w / 2, y2 = b.top + b.height / 2 - h / 2;
      const puncak = Math.min(y1, y2) - innerHeight * .07;
      await e.animate([
        { transform: `translate(${x1}px,${y1}px) scale(.6)`, opacity: 0 },
        { transform: `translate(${x1}px,${y1}px) scale(1)`, opacity: 1, offset: .15 },
        { transform: `translate(${(x1 + x2) / 2}px,${puncak}px) rotate(3deg)`, offset: .55 },
        { transform: `translate(${x2}px,${y2}px) scale(1)`, opacity: 1, offset: .92 },
        { transform: `translate(${x2}px,${y2}px) scale(.7)`, opacity: 0 }
      ], { duration: ms, easing: 'ease-in-out' }).finished.catch(() => {});
      e.remove(); this.terbang.delete(e);
      if (!this.aktif) throw BATAL;
    }
  };
  window.jalankan = janji => janji.catch(e => { if (e !== BATAL) throw e; });

  const q = (r, s) => r.querySelector(s);

  window.DEMO = {
    /* ---- Klinik: permintaan stok cabang ke gudang ---- */
    klinik: {
      html: () => `<div class="dk">
        <section class="gudang papan"><h4>Gudang utama</h4>
          <p><span>Serum wajah</span><b data-g>120</b></p><p><span>Krim malam</span><b>80</b></p><p><span>Masker</span><b>200</b></p>
          <div class="cap" data-cap>Menunggu permintaan</div></section>
        <div class="jalur" aria-hidden="true"><i></i></div>
        <div class="cabang">
          <section class="papan"><h4>Cabang A</h4><p><span>Serum wajah</span><b>26</b></p></section>
          <section class="papan" data-c><h4>Cabang B</h4><p><span>Serum wajah</span><b data-n>4</b></p></section>
          <section class="papan"><h4>Cabang C</h4><p><span>Serum wajah</span><b>31</b></p></section>
        </div></div>`,
      async main(r, s) {
        const cap = q(r, '[data-cap]'), cab = q(r, '[data-c]'), gud = q(r, '.gudang');
        await s.tunggu(900);
        cab.classList.add('sorot');
        await s.tunggu(700);
        await s.terbangkan('Minta 20 serum', 'tiket', cab, gud);
        cap.textContent = 'Cabang B meminta 20 serum'; cap.className = 'cap tanya';
        await s.tunggu(1000);
        cap.textContent = 'Disetujui admin'; cap.className = 'cap setuju';
        await s.tunggu(500);
        const keluar = s.angka(q(r, '[data-g]'), 120, 100);
        await s.terbangkan('20 serum', 'kardus', gud, cab);
        await keluar;
        await s.angka(q(r, '[data-n]'), 4, 24);
        cab.classList.replace('sorot', 'beres');
      }
    },

    /* ---- Apotek: satu resep dari dokter sampai nota ---- */
    apotek: {
      html: () => `<div class="da">
        <section class="papan" data-1><h4>Dokter</h4><p><span>Pasien</span><b>Pasien Contoh 01</b></p><p><span>Umur</span><b>5 tahun</b></p><p><span>Resep</span><b>2 obat</b></p><div class="cap" data-s>Menulis resep</div></section>
        <section class="papan" data-2><h4>Apotek</h4><div class="isi redup"><p><span>Sirup penurun panas</span><b>1 botol</b></p><p><span>Racikan batuk</span><b>10 bungkus</b></p><p><span>Stok sirup</span><b data-st>48</b></p></div><div class="cap" data-s>Menunggu resep</div></section>
        <section class="papan" data-3><h4>Kasir</h4><div class="isi redup nota"><p><span>Sirup</span><b>18.000</b></p><p><span>Racikan</span><b>45.000</b></p><p><span>Jasa dokter</span><b>100.000</b></p><p class="tot"><span>Total</span><b data-t>0</b></p></div><div class="cap" data-s>Menunggu apotek</div></section>
      </div>`,
      async main(r, s) {
        const k = [1, 2, 3].map(n => q(r, `[data-${n}]`)), cap = (i, t, c) => { const e = q(k[i], '[data-s]'); e.textContent = t; e.className = 'cap ' + c; };
        const kertas = '<i></i><i></i><i></i>';
        await s.tunggu(1100);
        cap(0, 'Resep terkirim', 'setuju');
        await s.terbangkan(kertas, 'kertas', k[0], k[1]);
        q(k[1], '.isi').classList.remove('redup'); cap(1, 'Menyiapkan obat', 'tanya');
        await s.tunggu(600);
        await s.angka(q(r, '[data-st]'), 48, 47, 400);
        await s.tunggu(400);
        cap(1, 'Obat siap', 'setuju');
        await s.terbangkan(kertas, 'kertas', k[1], k[2]);
        q(k[2], '.isi').classList.remove('redup'); cap(2, 'Menghitung', 'tanya');
        await s.angka(q(r, '[data-t]'), 0, 163000);
        cap(2, 'Lunas, nota dicetak', 'setuju');
        k[2].classList.add('beres');
      }
    },

    /* ---- Billing: komponen biaya menjadi satu nota ---- */
    billing: {
      html: () => `<div class="db"><h4>Nota Rawat Inap</h4><small>Pasien Contoh 01, 3 hari dirawat</small>
        ${[['Kamar', 1050000], ['Tindakan', 1250000], ['Obat & BHP', 640000], ['Laboratorium', 285000], ['Radiologi', 175000]].map((b, i) =>
          `<p class="biaya ${i % 2 ? 'kanan' : 'kiri'}" data-n="${b[1]}"><span>${b[0].replace('&', '&amp;')}</span><b>${rp(b[1])}</b></p>`).join('')}
        <p class="tot"><span>Total</span><b data-t>Rp 0</b></p></div>`,
      async main(r, s) {
        let total = 0; const t = q(r, '[data-t]');
        await s.tunggu(900);
        for (const b of r.querySelectorAll('.biaya')) {
          b.classList.add('datang');
          await s.tunggu(420);
          await s.angka(t, total, total += +b.dataset.n, 350, rp);
        }
        q(r, '.db').classList.add('beres');
      }
    },

    /* ---- SATUSEHAT: mencari penyebab lalu mengirim ---- */
    satusehat: {
      html: () => `<div class="ds"><div class="pindai" aria-hidden="true"></div>
        ${[['Pasien Contoh 01', 'Rawat inap', 'Siap dikirim', ''], ['Pasien Contoh 02', 'Rawat inap', 'NIK salah satu angka', 'NIK diperbaiki'], ['Pasien Contoh 03', 'Rawat jalan', 'Siap dikirim', ''], ['Pasien Contoh 04', 'Rawat inap', 'Kamar belum dipetakan', 'Kamar dipetakan']].map(b =>
          `<div class="data" data-sebab="${b[2]}" data-solusi="${b[3]}"><b>${b[0]}</b><span>${b[1]}</span><u>Belum terkirim</u></div>`).join('')}</div>
        <p class="sisa"><b data-s>4</b> data belum terkirim</p>`,
      async main(r, s) {
        const data = [...r.querySelectorAll('.data')], pindai = q(r, '.pindai'); let sisa = 4;
        const set = (d, t, c) => { const u = q(d, 'u'); u.textContent = t; u.className = c; };
        await s.tunggu(800);
        for (const d of data) {
          pindai.style.cssText = `opacity:1;height:${d.offsetHeight}px;transform:translateY(${d.offsetTop}px)`;
          await s.tunggu(420);
          set(d, d.dataset.sebab, d.dataset.solusi ? 'awas' : 'siap');
          await s.tunggu(320);
        }
        pindai.style.opacity = 0;
        await s.tunggu(700);
        for (const d of data) {
          if (d.dataset.solusi) { set(d, d.dataset.solusi, 'siap'); await s.tunggu(550); }
          set(d, 'Terkirim', 'ok');
          q(r, '[data-s]').textContent = --sisa;
          await s.tunggu(260);
        }
      }
    }
  };

  /* ---- Simulasi penerimaan barang (Khanza Farmasi) ---- */
  const BARANG = [
    { nama: 'Paracetamol 500 mg', satuan: 'box', jml: 40, harga: 25000, stok: 120 },
    { nama: 'Amoxicillin 500 mg', satuan: 'box', jml: 25, harga: 48000, stok: 64 },
    { nama: 'Infus RL 500 ml', satuan: 'botol', jml: 100, harga: 9000, stok: 210 }
  ];
  const subtotal = BARANG.reduce((n, b) => n + b.jml * b.harga, 0), ppn = subtotal * .11, tagihan = subtotal + ppn;

  window.SIMULASI = {
    html: () => `<div class="sim">
      <section class="papan formulir"><h4>Penerimaan barang</h4><small>Faktur CONTOH-001, Pemasok Contoh</small>
        <table><thead><tr><th>Barang</th><th>Jumlah</th><th>Harga</th><th>Subtotal</th></tr></thead><tbody>
        ${BARANG.map(b => `<tr><td>${b.nama}</td><td>${b.jml} ${b.satuan}</td><td>${rp(b.harga)}</td><td>${rp(b.jml * b.harga)}</td></tr>`).join('')}</tbody></table>
        <div class="jumlah"><p><span>Total barang</span><b>${rp(subtotal)}</b></p><p><span>PPN 11%</span><b>${rp(ppn)}</b></p><p class="tot"><span>Jumlah tagihan</span><b>${rp(tagihan)}</b></p></div>
        <button type="button" class="simpan" data-simpan>Simpan penerimaan</button></section>
      <div class="akibat" aria-live="polite">
        <section class="papan" data-stok><h4>Stok</h4>${BARANG.map(b => `<p><span>${b.nama}</span><em></em><b>${b.stok}</b></p>`).join('')}</section>
        <section class="papan kosong" data-faktur><h4>Faktur</h4><p class="belum">Belum ada</p>
          <p class="ada"><span>CONTOH-001</span><b>${rp(tagihan)}</b></p><p class="ada"><span>Status</span><u class="awas">Belum Dibayar</u></p></section>
        <section class="papan kosong" data-jurnal><h4>Jurnal</h4><p class="belum">Belum ada</p>
          <table class="ada"><thead><tr><th>Akun</th><th>Debit</th><th>Kredit</th></tr></thead><tbody>
          <tr><td>Persediaan obat</td><td>${rp(subtotal)}</td><td></td></tr><tr><td>PPN masukan</td><td>${rp(ppn)}</td><td></td></tr><tr><td>Hutang usaha</td><td></td><td>${rp(tagihan)}</td></tr></tbody></table></section>
      </div></div>`,
    pasang(r, sesi) {
      const tombol = q(r, '[data-simpan]');
      tombol.onclick = () => {
        if (tombol.dataset.selesai) return window.ulangiSimulasi();
        if (tombol.disabled) return;
        tombol.disabled = true; tombol.textContent = 'Menyimpan…';
        jalankan((async () => {
          const s = sesi, stok = [...r.querySelectorAll('[data-stok] p')], baris = [...r.querySelectorAll('.formulir tbody tr')];
          await Promise.all(BARANG.map(async (b, i) => {
            await s.tunggu(i * 160);
            await s.terbangkan(`+${b.jml} ${b.satuan}`, 'kardus', baris[i], stok[i]);
            stok[i].classList.add('naik'); q(stok[i], 'em').textContent = '+' + b.jml;
            await s.angka(q(stok[i], 'b'), b.stok, b.stok + b.jml, 800);
          }));
          await s.tunggu(250);
          q(r, '[data-faktur]').classList.remove('kosong');
          await s.tunggu(700);
          q(r, '[data-jurnal]').classList.remove('kosong');
          await s.tunggu(500);
          tombol.dataset.selesai = 1; tombol.disabled = false; tombol.textContent = 'Ulangi';
        })());
      };
    }
  };
})();
