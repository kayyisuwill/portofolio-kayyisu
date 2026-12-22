/* Alur presentasi: layar, langkah, perpindahan, detail, dan tombol. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.76,0,.18,1)', LAMA = 780;
  const panggung = $('#panggung'), catatan = $('#catatan'), detail = $('#detail');

  /* ---------- Menyusun layar ---------- */
  const modul = (p, dari = 0, sampai = 99) => p.modul.slice(dari, sampai).map((m, i) =>
    `<button type="button" class="modul" data-modul="${i + dari}" style="--i:${i + dari}" aria-expanded="false">${m[0].replace(/&/g, '&amp;')}<i aria-hidden="true"></i></button>`).join('');
  const contoh = '<span class="contoh">Tampilan dengan data contoh</span>';
  const kepala = p => `<div class="kepala"><h2>${p.nama}</h2><button type="button" class="ulang" data-ulang>Putar ulang</button></div>`;
  const buka = (p, judul) => `<div class="teks"><h1>${judul}</h1><p>${p.kalimat}</p></div><div class="jendela">${VISUAL(p.visual[0])}</div>${p.visual[0].mock ? contoh : ''}`;

  const SUSUN = {
    klinik: p => [buka(p, 'Sistem<br>Klinik'), `${kepala(p)}<div class="demo" data-demo></div><div class="moduls">${modul(p)}</div>${contoh}`],
    farmasi: p => [buka(p, 'Khanza Farmasi'),
      `<div class="kepala"><h2>${p.nama}</h2></div><div class="moduls">${modul(p)}</div><div class="jendela">${VISUAL(p.visual[0])}</div>`,
      `<div class="kepala"><h2>Barang datang, semuanya ikut tercatat</h2></div><div data-sim></div><span class="contoh">Simulasi dengan data contoh</span>`],
    apotek: p => [buka(p, 'Sistem<br>Apotek'), `${kepala(p)}<div class="demo" data-demo></div><div class="moduls">${modul(p)}</div>${contoh}`],
    billing: p => [buka(p, 'Billing Ranap'), `${kepala(p)}<div class="moduls">${modul(p, 0, 4)}</div><div class="demo" data-demo></div><div class="moduls dua">${modul(p, 4)}</div>${contoh}`],
    satusehat: p => [buka(p, 'Asisten<br>SATUSEHAT'), `${kepala(p)}<div class="demo" data-demo></div><div class="moduls">${modul(p)}</div>${contoh}`]
  };

  const awal = `<section class="layar beranda" id="l-beranda" data-langkah="x" aria-label="Pembuka dan daftar proyek">
    <div class="sapa"><h1><span><i>Kayyisu</i></span> <span><i>Willyani</i></span></h1>
      <p>Saya membangun sistem yang membuat pekerjaan, stok, transaksi, dan laporan saling terhubung.</p></div>
    <div class="kolom">${PROYEK.map((p, i) => `<button type="button" class="${p.id}" data-proyek="${i}" style="--i:${i}">
      <kbd>${i + 1}</kbd><span class="ikon">${IKON[p.id]}</span><strong>${p.nama}</strong><em>${p.pendek}</em></button>`).join('')}</div></section>`;

  const akhir = `<section class="layar profil" id="l-profil" data-langkah="x" aria-label="Profil dan kontak"><div class="lapis" data-l="0">
    <h1>Kayyisu Willyani</h1>
    <div class="riwayat">
      <div><h3>Sekarang</h3><p><b>IT Programmer, RSKIA Mahkota Bunda</b>Sejak September 2025. Mengembangkan aplikasi web, mengelola SIMRS, serta menangani jaringan dan hardware.</p></div>
      <div><h3>Pendidikan</h3><p><b>S1 Informatika, Universitas Muhammadiyah Banjarmasin</b>2021 sampai 2025, IPK 3,74.</p></div>
      <div><h3>Magang</h3><p><b>Teknisi Lapangan CCTV, CV Global Integra Technology</b>Juli sampai Oktober 2019.</p></div></div>
    <div class="kontak"><a href="mailto:kayyisu123@gmail.com">kayyisu123@gmail.com</a><a href="https://wa.me/62895611839439">0895-6118-39439</a></div>
    </div><div class="pita">${PROYEK.map((p, i) => `<button type="button" class="${p.id}" data-proyek="${i}" style="--i:${i}"><kbd>${i + 1}</kbd>${p.nama}</button>`).join('')}</div></section>`;

  panggung.innerHTML = awal + PROYEK.map(p => `<section class="layar proyek ${p.id}" id="l-${p.id}" data-langkah="x" aria-label="${p.lengkap}">
    ${SUSUN[p.id](p).map((isi, i) => `<div class="lapis l${i}" data-l="${i}">${isi}</div>`).join('')}</section>`).join('') + akhir;
  $$('.jendela').forEach(j => { if (!$('img', j)) j.setAttribute('aria-hidden', 'true'); });

  const LAYAR = [{ id: 'beranda', n: 2 }, ...PROYEK.map((p, i) => ({ id: p.id, n: SUSUN[p.id](p).length, proyek: i })), { id: 'profil', n: 1 }];
  LAYAR.forEach(l => { l.el = $('#l-' + l.id); l.el.inert = true; });

  /* ---------- Demo dan simulasi ---------- */
  let sesi = null;
  function mulaiDemo() {
    sesi?.hentikan(); sesi = null;
    const l = LAYAR[kini.l], lapis = $(`[data-l="${kini.s}"]`, l.el);
    if (!lapis || l.proyek === undefined) return;
    const d = $('[data-demo]', lapis), sim = $('[data-sim]', lapis);
    if (d) { sesi = new Sesi(); d.innerHTML = DEMO[l.id].html(); jalankan(DEMO[l.id].main(d, sesi)); }
    if (sim) { sesi = new Sesi(); sim.innerHTML = SIMULASI.html(); SIMULASI.pasang(sim, sesi); }
  }
  window.ulangiSimulasi = () => { mulaiDemo(); $('[data-simpan]', LAYAR[kini.l].el)?.focus({ preventScroll: true }); };

  /* ---------- Perpindahan ---------- */
  let kini = { l: 0, s: 0 }, sibuk = false, antre = null;

  function pasangLangkah(l, s) {
    l.el.dataset.langkah = s;
    $$('[data-l]', l.el).forEach(e => {
      const n = +e.dataset.l;
      e.classList.toggle('lewat', n < s); e.classList.toggle('aktif', n === s); e.inert = n !== s;
    });
    if (l.id === 'beranda') $('.kolom', l.el).inert = false;
  }
  function kosongkan(l) {
    l.el.classList.add('diam'); l.el.dataset.langkah = 'x';
    $$('[data-l]', l.el).forEach(e => { e.classList.remove('aktif', 'lewat'); });
    void l.el.offsetWidth; l.el.classList.remove('diam');
  }
  function simpanPosisi() {
    try { sessionStorage.setItem('posisi', JSON.stringify(kini)); } catch (e) { /* tidak wajib */ }
    const l = LAYAR[kini.l];
    $('#b-detail').hidden = l.proyek === undefined;
    $('#b-mundur').disabled = kini.l === 0 && kini.s === 0;
    $('#b-maju').disabled = kini.l === LAYAR.length - 1;
    $('#kabar').textContent = `${l.el.getAttribute('aria-label')}, langkah ${kini.s + 1} dari ${l.n}`;
  }

  /* asal: elemen yang diklik. Tanpa asal, warna menyapu dari arah perpindahan. */
  function pergi(l, s, asal) {
    if (sibuk) { antre = [l, s, asal]; return; }
    if (l === kini.l && s === kini.s) return;
    tutupCatatan();
    const dari = LAYAR[kini.l], ke = LAYAR[l], arah = l > kini.l ? 1 : -1, sama = l === kini.l;
    if (kini.l === 0 && kini.s === 0) mulaiWaktu();
    kini = { l, s };
    sibuk = true;
    if (sama) {
      pasangLangkah(ke, s); mulaiDemo(); simpanPosisi();
      setTimeout(selesai, tenang.matches ? 0 : 420);
      return;
    }
    kosongkan(ke);
    ke.el.classList.add('tampil', 'atas'); ke.el.inert = false; dari.el.inert = true;
    const kotak = asal?.getBoundingClientRect();
    requestAnimationFrame(() => { pasangLangkah(ke, s); mulaiDemo(); });
    let bingkai;
    if (tenang.matches) bingkai = [{ opacity: 0 }, { opacity: 1 }];
    else if (kotak) bingkai = [
      { clipPath: `inset(${kotak.top}px ${innerWidth - kotak.right}px ${innerHeight - kotak.bottom}px ${kotak.left}px)` },
      { clipPath: 'inset(0px 0px 0px 0px)' }];
    else bingkai = arah > 0
      ? [{ clipPath: 'polygon(130% 0,130% 0,130% 100%,100% 100%)' }, { clipPath: 'polygon(0% 0,130% 0,130% 100%,-30% 100%)' }]
      : [{ clipPath: 'polygon(-30% 0,0% 0,-30% 100%,-30% 100%)' }, { clipPath: 'polygon(-30% 0,130% 0,100% 100%,-30% 100%)' }];
    if (!tenang.matches && !kotak) dari.el.animate([{ transform: 'none' }, { transform: `translateX(${-16 * arah}%)` }], { duration: LAMA, easing: EASE });
    const beres = () => {
      dari.el.classList.remove('tampil'); ke.el.classList.remove('atas');
      kosongkan(dari); simpanPosisi(); selesai();
    };
    ke.el.animate(bingkai, { duration: tenang.matches ? 120 : LAMA, easing: EASE }).finished.then(beres, beres);
  }
  function selesai() {
    sibuk = false;
    if (antre) { const a = antre; antre = null; pergi(...a); }
  }
  /* Tujuan dihitung dari antrean bila ada, supaya tekan cepat tidak melompati layar. */
  function geser(d) {
    let { l, s } = antre ? { l: antre[0], s: antre[1] } : kini;
    s += d;
    if (s >= LAYAR[l].n) { if (l === LAYAR.length - 1) return; l++; s = 0; }
    if (s < 0) { if (l === 0) return; l--; s = LAYAR[l].n - 1; }
    pergi(l, s);
  }
  const keProyek = (i, asal) => pergi(i + 1, 0, asal);

  /* ---------- Penjelasan modul ---------- */
  let modulAktif = null;
  function tutupCatatan() {
    if (!modulAktif) return;
    modulAktif.setAttribute('aria-expanded', 'false'); modulAktif = null; catatan.hidden = true;
  }
  function bukaCatatan(b) {
    const sama = b === modulAktif; tutupCatatan(); if (sama) return;
    const m = PROYEK[LAYAR[kini.l].proyek].modul[+b.dataset.modul];
    catatan.innerHTML = '<b></b><p></p>'; catatan.firstChild.textContent = m[0]; catatan.lastChild.textContent = m[1];
    catatan.hidden = false; b.setAttribute('aria-expanded', 'true'); modulAktif = b;
    const k = b.getBoundingClientRect(), c = catatan.getBoundingClientRect(), j = innerHeight * .014;
    const atas = k.top - c.height - j > j, y = atas ? k.top - c.height - j : k.bottom + j;
    catatan.style.left = Math.max(j, Math.min(innerWidth - c.width - j, k.left)) + 'px';
    catatan.style.top = Math.min(innerHeight - c.height - j, y) + 'px';
    if (!tenang.matches) catatan.animate([{ opacity: 0, transform: `translateY(${atas ? 12 : -12}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }

  /* ---------- Detail proyek ---------- */
  const isiDetail = p => `<header class="${p.id}"><div class="ikon">${IKON[p.id]}</div><h2>${p.lengkap}</h2><p>${p.uraian}</p></header>
    <div class="badan">${p.visual.map(v => `<figure><div class="bingkai">${VISUAL(v)}</div><figcaption>${v.ket}${v.mock ? '. Tampilan dengan data contoh.' : ''}</figcaption></figure>`).join('')}
    <h3>Cakupan sistem</h3><dl class="cakupan">${p.modul.map(m => `<div><dt>${m[0].replace(/&/g, '&amp;')}</dt><dd>${m[1]}</dd></div>`).join('')}</dl>
    <h3>Di balik layar</h3><ul>${p.teknis.map(t => `<li>${t}</li>`).join('')}</ul>
    <h3>Teknologi</h3><p class="tek">${p.teknologi.join(', ')}</p></div>`;
  let terbuka = false, fokusAwal = null, tutupAnim = null;
  function bukaDetail() {
    const l = LAYAR[kini.l]; if (l.proyek === undefined || terbuka || sibuk) return;
    tutupCatatan(); terbuka = true; tutupAnim?.cancel(); tutupAnim = null; fokusAwal = document.activeElement;
    $('#isi-detail').innerHTML = isiDetail(PROYEK[l.proyek]);
    detail.className = 'buka w-' + l.id; detail.setAttribute('aria-label', 'Detail ' + PROYEK[l.proyek].lengkap);
    detail.scrollTop = 0; panggung.inert = true; $('#kendali').inert = true;
    detail.focus({ preventScroll: true });
    detail.animate(tenang.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: 'circle(0% at 88% 6%)' }, { clipPath: 'circle(145% at 88% 6%)' }], { duration: tenang.matches ? 100 : 700, easing: EASE });
  }
  function tutupDetail(langsung) {
    if (!terbuka) return; terbuka = false;
    panggung.inert = false; $('#kendali').inert = false;
    if (fokusAwal && fokusAwal !== document.body) fokusAwal.focus({ preventScroll: true }); else detail.blur();
    if (langsung === true || tenang.matches) { detail.className = ''; return; }
    tutupAnim = detail.animate([{ clipPath: 'circle(145% at 88% 6%)' }, { clipPath: 'circle(0% at 88% 6%)' }], { duration: 480, easing: EASE, fill: 'forwards' });
    const anim = tutupAnim;
    anim.onfinish = () => { detail.className = ''; anim.cancel(); tutupAnim = null; };
  }

  /* ---------- Penunjuk waktu ---------- */
  let mulai = 0;
  const jam = $('#jam');
  function mulaiWaktu() { mulai = Date.now(); detik(); }
  function detik() {
    const d = mulai ? Math.floor((Date.now() - mulai) / 1000) : 0;
    jam.textContent = `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')} / 5:00`;
    jam.classList.toggle('lebih', d >= 300);
  }
  setInterval(detik, 1000);
  function gantiWaktu() { jam.hidden = !jam.hidden; $('#b-waktu').setAttribute('aria-pressed', String(!jam.hidden)); detik(); }
  function layarPenuh() {
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  /* ---------- Tombol dan mouse ---------- */
  const ringkas = matchMedia('(max-width: 820px)');
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || ringkas.matches) return;
    const k = e.key, padaTombol = e.target.closest?.('button, a');
    if (k === 'Escape') { if (modulAktif) tutupCatatan(); else tutupDetail(); return; }
    if (e.repeat && !terbuka) { if (k !== 'Tab') e.preventDefault(); return; }
    if (/^[0-5]$/.test(k)) { tutupDetail(true); if (k === '0') pergi(0, 1); else keProyek(+k - 1); return; }
    if (k.toLowerCase() === 'f') return layarPenuh();
    if (k.toLowerCase() === 't') return gantiWaktu();
    if (terbuka) return;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !padaTombol)) { e.preventDefault(); geser(1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); geser(-1); }
    else if (k === 'Enter' && !padaTombol) { e.preventDefault(); bukaDetail(); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) { if (!e.target.closest('#catatan')) tutupCatatan(); return; }
    /* Fokus dilepas setelah klik mouse supaya spasi dan Enter kembali mengendalikan presentasi. */
    if (e.detail > 0) b.blur();
    if (b.dataset.modul !== undefined) return bukaCatatan(b);
    tutupCatatan();
    if (b.dataset.proyek !== undefined) keProyek(+b.dataset.proyek, b);
    else if (b.dataset.ulang !== undefined) mulaiDemo();
    else ({ 'b-maju': () => geser(1), 'b-mundur': () => geser(-1), 'b-daftar': () => pergi(0, 1), 'b-detail': bukaDetail, 'b-waktu': gantiWaktu, 'b-penuh': layarPenuh, 'b-tutup': tutupDetail }[b.id]?.());
  });

  /* Tampilan aplikasi miring sedikit mengikuti kursor, lalu berhenti sendiri. */
  let tx = 0, ty = 0, cx = 0, cy = 0, gerak = false;
  function ikuti() {
    cx += (tx - cx) * .1; cy += (ty - cy) * .1;
    const s = LAYAR[kini.l].el.style; s.setProperty('--mx', cx.toFixed(3)); s.setProperty('--my', cy.toFixed(3));
    gerak = Math.abs(tx - cx) + Math.abs(ty - cy) > .004;
    if (gerak) requestAnimationFrame(ikuti);
  }
  addEventListener('pointermove', e => {
    if (tenang.matches || terbuka || e.pointerType === 'touch') return;
    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1;
    if (!gerak) { gerak = true; requestAnimationFrame(ikuti); }
  }, { passive: true });
  addEventListener('resize', tutupCatatan);

  /* ---------- Mulai ---------- */
  $$('[data-ikon]').forEach(e => { e.innerHTML = IKON[e.dataset.ikon]; });
  $('#ringkas').innerHTML = `<header class="muka"><h1>Kayyisu Willyani</h1><p>Saya membangun sistem yang membuat pekerjaan, stok, transaksi, dan laporan saling terhubung.</p></header>
    ${PROYEK.map(p => `<article class="w-${p.id}">${isiDetail(p)}</article>`).join('')}<footer>${$('.riwayat').outerHTML}${$('.kontak').outerHTML}</footer>`;
  try {
    const p = JSON.parse(sessionStorage.getItem('posisi'));
    if (p && LAYAR[p.l] && p.s >= 0 && p.s < LAYAR[p.l].n) kini = { l: p.l, s: p.s };
  } catch (e) { /* mulai dari awal */ }
  const l0 = LAYAR[kini.l];
  l0.el.classList.add('tampil'); l0.el.inert = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { pasangLangkah(l0, kini.s); mulaiDemo(); simpanPosisi(); }));
})();
