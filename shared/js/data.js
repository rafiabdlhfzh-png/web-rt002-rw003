window.SIA = (function () {
  'use strict';

  const KUNCI = 'sia-rt002-rw003-babakan-v2';
  const HARI_INI = '2026-11-19';
  const PERIODE_AKTIF = '2026-11';
  const PERIODE_ENAM = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
  const IURAN = 50000;
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const JENIS = ['Surat Pengantar KTP', 'Surat Pengantar Kartu Keluarga (KK)', 'Surat Keterangan Domisili'];
  const KATEGORI = ['Kerja Bakti', 'Rapat Warga', 'Keamanan', 'Sosial', 'Iuran'];
  const TONE = { 'Disetujui': 'ok', 'Menunggu Verifikasi': 'warn', 'Ditolak': 'bad', 'Lunas': 'ok', 'Belum Bayar': 'bad', 'Warga Tetap': 'ok', 'Warga Kontrak': 'warn' };
  const IKON = {
    beranda: '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
    galeri: '<path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4 2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/>',
    kegiatan: '<path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V9h14v10zM7 11h5v5H7z"/>',
    warga: '<path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>',
    surat: '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>',
    iuran: '<path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>',
    laporan: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>',
    reset: '<path d="M17.65 6.35A7.96 7.96 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>',
    shield: '<path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
    seal: '<path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/>',
    check: '<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    clock: '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>',
    lock: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>',
    eye: '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',
    print: '<path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>',
    arrow: '<path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>',
    bell: '<path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>',
    pin: '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    wallet: '<path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9z"/>',
    home: '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>'
  };

  const PORTAL = document.body.dataset.portal || 'umum';
  const SESI = PORTAL === 'admin' && window.Auth ? Auth.sesi() : null;
  const ROLE = SESI ? SESI.role : '';
  if (ROLE) document.body.dataset.role = ROLE;
  const PCFG = {
    umum: { nama: 'Menu', cta: ['surat.html', 'Ajukan Surat'], menu: [['index.html', 'beranda', 'Beranda', 'Beranda'], ['surat.html', 'surat', 'Layanan Surat', 'Surat'], ['kas.html', 'iuran', 'Iuran dan Kas RT', 'Iuran'], ['agenda.html', 'kegiatan', 'Agenda dan Pengumuman', 'Agenda'], ['galeri.html', 'galeri', 'Galeri', 'Galeri']] },
    admin: { nama: 'Admin', cta: ['surat.html', 'Verifikasi Surat'], menu: [['dasbor-admin.html', 'beranda', 'Dasbor Admin', 'Dasbor'], ['warga.html', 'warga', 'Data Kependudukan', 'Warga'], ['surat.html', 'surat', 'Verifikasi Surat', 'Surat'], ['iuran.html', 'iuran', 'Kas Iuran Warga', 'Iuran'], ['laporan.html', 'laporan', 'Laporan Kas dan Pengeluaran', 'Laporan'], ['agenda.html', 'kegiatan', 'Agenda dan Pengumuman', 'Agenda'], ['keamanan.html', 'lock', 'Keamanan Akun', 'Keamanan']] }
  };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
  const tgl = (iso) => { const p = iso.split('-'); return +p[2] + ' ' + BULAN[+p[1] - 1] + ' ' + p[0]; };
  const periodeLabel = (p) => BULAN[+p.slice(5) - 1] + ' ' + p.slice(0, 4);
  const badge = (t) => '<span class="badge ' + (TONE[t] || 'netral') + '">' + esc(t) + '</span>';
  const pad = (n, l) => String(n).padStart(l, '0');
  const ikon = (k) => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + IKON[k] + '</svg>';
  const satuan = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  let cacah = Date.now();
  const uid = (p) => p + (cacah++).toString(36);

  function terbilang(n) {
    if (n < 12) return satuan[n];
    if (n < 20) return terbilang(n - 10) + ' belas';
    if (n < 100) return terbilang(Math.floor(n / 10)) + ' puluh' + (n % 10 ? ' ' + terbilang(n % 10) : '');
    if (n < 200) return 'seratus' + (n > 100 ? ' ' + terbilang(n - 100) : '');
    if (n < 1000) return terbilang(Math.floor(n / 100)) + ' ratus' + (n % 100 ? ' ' + terbilang(n % 100) : '');
    if (n < 2000) return 'seribu' + (n > 1000 ? ' ' + terbilang(n - 1000) : '');
    if (n < 1e6) return terbilang(Math.floor(n / 1000)) + ' ribu' + (n % 1000 ? ' ' + terbilang(n % 1000) : '');
    return terbilang(Math.floor(n / 1e6)) + ' juta' + (n % 1e6 ? ' ' + terbilang(n % 1e6) : '');
  }

  const RAW = [
    ['Ahmad Sholihin', '3603121505800001', '01', 'Warga Tetap', 'L', 'Wiraswasta', 'Tangerang'],
    ['Hj. Siti Nurhayati', '3603124107550002', '02', 'Warga Tetap', 'P', 'Ibu Rumah Tangga', 'Serang'],
    ['Maman Suryaman', '3603120212780003', '03', 'Warga Tetap', 'L', 'Petani', 'Tangerang'],
    ['Eti Sumiati', '3603125308850004', '05', 'Warga Tetap', 'P', 'Pedagang', 'Lebak'],
    ['Dedi Kurniawan', '3603122204900005', '06', 'Warga Kontrak', 'L', 'Karyawan Swasta', 'Bogor'],
    ['Rohmat Hidayat', '3603121009830006', '08', 'Warga Tetap', 'L', 'Buruh Pabrik', 'Tangerang'],
    ['Yuliani Putri', '3603126703920007', '09', 'Warga Kontrak', 'P', 'Karyawan Swasta', 'Pandeglang'],
    ['Asep Saepudin', '3603120801770008', '11', 'Warga Tetap', 'L', 'Wiraswasta', 'Tangerang'],
    ['Nurhasanah', '3603124512890009', '12', 'Warga Tetap', 'P', 'Guru Honorer', 'Tangerang'],
    ['Wawan Setiawan', '3603123006950010', '14', 'Warga Kontrak', 'L', 'Buruh Pabrik', 'Garut'],
    ['Ujang Samsudin', '3603121411810011', '15', 'Warga Tetap', 'L', 'Pedagang', 'Tangerang'],
    ['Lilis Suryani', '3603126909870012', '17', 'Warga Tetap', 'P', 'Ibu Rumah Tangga', 'Tangerang']
  ];

  function seed() {
    const warga = RAW.map((r, i) => {
      const d = +r[1].slice(6, 8);
      return {
        id: 'w' + (i + 1), nama: r[0], nik: r[1], kk: '360312150815' + pad(i + 1, 4), rumah: r[2], status: r[3], jk: r[4], pekerjaan: r[5], tempatLahir: r[6],
        tglLahir: '19' + r[1].slice(10, 12) + '-' + r[1].slice(8, 10) + '-' + pad(r[4] === 'P' ? d - 40 : d, 2), anggota: 2 + (i % 4)
      };
    });
    const iuran = [];
    PERIODE_ENAM.forEach((p, m) => {
      warga.forEach((w, i) => {
        if ((i * 3 + m * 5) % 9 !== 0 && (m < 5 || i % 3 !== 2)) iuran.push({ id: uid('i'), wargaId: w.id, periode: p, nominal: IURAN, metode: i % 2 ? 'Transfer' : 'Tunai', tanggal: p + '-' + pad(Math.min(3 + ((i * 2 + m) % 14), p === PERIODE_AKTIF ? 18 : 28), 2) });
      });
    });
    return {
      saldoAwal: 1250000, warga: warga, iuran: iuran,
      pengeluaran: [
        { id: uid('p'), tanggal: '2026-06-10', uraian: 'Pembelian alat kebersihan lingkungan', nominal: 150000 },
        { id: uid('p'), tanggal: '2026-07-17', uraian: 'Konsumsi kerja bakti warga', nominal: 200000 },
        { id: uid('p'), tanggal: '2026-08-14', uraian: 'Perlengkapan peringatan Hari Kemerdekaan', nominal: 350000 },
        { id: uid('p'), tanggal: '2026-09-09', uraian: 'Perbaikan lampu penerangan jalan lingkungan', nominal: 275000 },
        { id: uid('p'), tanggal: '2026-10-12', uraian: 'Alat tulis dan percetakan administrasi', nominal: 125000 },
        { id: uid('p'), tanggal: '2026-11-08', uraian: 'Santunan warga yang sedang sakit', nominal: 250000 }
      ],
      surat: [
        { id: uid('s'), wargaId: 'w1', jenis: JENIS[0], keperluan: 'Pembuatan KTP elektronik karena hilang', tanggal: '2026-11-03', status: 'Disetujui', nomor: '001/RT002-RW003/XI/2026', tglSetuju: '2026-11-04' },
        { id: uid('s'), wargaId: 'w4', jenis: JENIS[1], keperluan: 'Penambahan anggota keluarga baru', tanggal: '2026-11-10', status: 'Disetujui', nomor: '002/RT002-RW003/XI/2026', tglSetuju: '2026-11-11' },
        { id: uid('s'), wargaId: 'w5', jenis: JENIS[2], keperluan: 'Persyaratan administrasi pekerjaan', tanggal: '2026-11-14', status: 'Menunggu Verifikasi' },
        { id: uid('s'), wargaId: 'w7', jenis: JENIS[0], keperluan: 'Perubahan alamat pada KTP', tanggal: '2026-11-17', status: 'Menunggu Verifikasi' },
        { id: uid('s'), wargaId: 'w10', jenis: JENIS[2], keperluan: 'Pembukaan rekening bank', tanggal: '2026-10-22', status: 'Ditolak' }
      ],
      kegiatan: [
        { id: uid('k'), judul: 'Penyaluran Santunan Warga', tanggal: '2026-11-15', kategori: 'Sosial', lokasi: 'Sekretariat RT 002', ket: 'Santunan diserahkan kepada warga yang sedang sakit dan keluarganya.' },
        { id: uid('k'), judul: 'Kerja Bakti Membersihkan Saluran Air', tanggal: '2026-11-22', kategori: 'Kerja Bakti', lokasi: 'Sepanjang jalan Kp. Dukuh', ket: 'Warga membawa peralatan kebersihan masing-masing. Berkumpul pukul 07.00 WIB di pos ronda.' },
        { id: uid('k'), judul: 'Rapat Warga Evaluasi Kas Bulanan', tanggal: '2026-11-28', kategori: 'Rapat Warga', lokasi: 'Kediaman Ketua RT', ket: 'Pembahasan laporan kas dan rencana perbaikan lampu penerangan jalan.' },
        { id: uid('k'), judul: 'Jadwal Ronda Malam Bulan Desember', tanggal: '2026-12-01', kategori: 'Keamanan', lokasi: 'Pos ronda Kp. Dukuh', ket: 'Jadwal ronda terbaru dibagikan kepada setiap kepala keluarga.' },
        { id: uid('k'), judul: 'Batas Pembayaran Iuran Desember 2026', tanggal: '2026-12-10', kategori: 'Iuran', lokasi: 'Sekretariat RT 002', ket: 'Iuran wajib Rp 50.000 per kepala keluarga dibayar paling lambat tanggal 10.' }
      ]
    };
  }

  function muat() {
    try {
      const j = localStorage.getItem(KUNCI);
      if (j) return JSON.parse(j);
    } catch (e) {
      return seed();
    }
    return seed();
  }

  const S = muat();
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) { return; } };
  const wargaDari = (id) => S.warga.find((w) => w.id === id);
  const namaWarga = (id) => (wargaDari(id) ? wargaDari(id).nama : 'Warga tidak ditemukan');
  const totalIuran = () => S.iuran.reduce((a, x) => a + x.nominal, 0);
  const totalKeluar = () => S.pengeluaran.reduce((a, x) => a + x.nominal, 0);
  const saldoKas = () => S.saldoAwal + totalIuran() - totalKeluar();
  const alamatWarga = (w) => 'Kp. Dukuh, RT 002 / RW 003 No. ' + w.rumah + ', Desa Babakan, Kec. Legok, Kab. Tangerang, Banten 15820';
  const kepatuhan = () => (S.warga.length ? Math.round((S.iuran.filter((x) => x.periode === PERIODE_AKTIF).length / S.warga.length) * 100) : 0);
  const pemasukanBulan = (p) => S.iuran.filter((x) => x.periode === p).reduce((a, x) => a + x.nominal, 0);

  const A = {};
  const F = {};
  const ui = { doc: '', lanjut: null, render: function () {} };

  function toast(pesan, galat) {
    const t = $('#toast');
    t.textContent = pesan;
    t.className = 'tampil' + (galat ? ' galat' : '');
    clearTimeout(toast.w);
    toast.w = setTimeout(() => { t.className = ''; }, 3200);
  }

  function buka(html, lebar) {
    $('#modal').innerHTML = '<div class="overlay" data-act="overlay"><div class="dialog ' + (lebar || '') + '" role="dialog" aria-modal="true">' + html + '</div></div>';
    $('#modal').hidden = false;
  }

  function tutup() {
    $('#modal').hidden = true;
    $('#modal').innerHTML = '';
  }

  function konfirmasi(judul, teks, label, fn) {
    buka('<div class="dialog-kepala"><h3>' + esc(judul) + '</h3></div><div class="dialog-isi">' + teks + '</div><div class="dialog-kaki"><button type="button" class="btn" data-act="tutup">Batal</button><button type="button" class="btn bahaya" data-act="lanjut">' + esc(label) + '</button></div>');
    ui.lanjut = fn;
  }

  function cetak(html) {
    $('#printRoot').innerHTML = '<div class="lembar">' + html + '</div>';
    window.print();
  }

  function dialogDokumen(judul, html) {
    ui.doc = html;
    buka('<div class="dialog-kepala"><h3>' + esc(judul) + '</h3><button type="button" class="btn kecil" data-act="tutup">Tutup</button></div><div class="pratinjau"><div class="lembar">' + html + '</div></div><div class="dialog-kaki"><button type="button" class="btn" data-act="tutup">Tutup</button><button type="button" class="btn primer" data-act="cetak">Cetak atau Simpan PDF</button></div>', 'lebar');
  }

  const kop = () => '<div class="kop"><b class="k1">Pemerintah Kabupaten Tangerang</b><b class="k1">Kecamatan Legok</b><b class="k1">Desa Babakan</b><b class="k3">Pengurus RT 002 / RW 003</b><small>Sekretariat: Kp. Dukuh, RT 002 / RW 003, Desa Babakan, Kec. Legok, Kab. Tangerang, Banten</small></div>';
  const ttd = (t) => '<div class="ttd">Babakan, ' + tgl(t) + '<br>Ketua RT 002 / RW 003<div></div><b><u>H. Sutisna, S.E.</u></b></div>';
  const barisBio = (r) => '<table class="bio">' + r.map((x) => '<tr><td>' + x[0] + '</td><td>:</td><td>' + esc(x[1]) + '</td></tr>').join('') + '</table>';

  function suratHtml(s) {
    const w = wargaDari(s.wargaId);
    if (!w) return '<p>Data pemohon tidak ditemukan.</p>';
    const inti = {
      [JENIS[0]]: 'adalah benar warga kami yang berdomisili di wilayah RT 002 / RW 003 dan bermaksud mengurus pembuatan atau perubahan Kartu Tanda Penduduk (KTP).',
      [JENIS[1]]: 'adalah benar warga kami yang berdomisili di wilayah RT 002 / RW 003 dan bermaksud mengurus penerbitan atau perubahan Kartu Keluarga (KK).',
      [JENIS[2]]: 'adalah benar warga kami yang bertempat tinggal pada alamat tersebut di atas dan berdomisili di wilayah RT 002 / RW 003.'
    }[s.jenis];
    return kop() + '<div class="judul-surat"><b>' + esc(s.jenis) + '</b>Nomor: ' + esc(s.nomor) + '</div>' +
      '<p>Yang bertanda tangan di bawah ini, Ketua RT 002 / RW 003 Desa Babakan, Kecamatan Legok, Kabupaten Tangerang, menerangkan bahwa:</p>' +
      barisBio([['Nama', w.nama], ['NIK', w.nik], ['Nomor KK', w.kk], ['Tempat/Tanggal Lahir', w.tempatLahir + ', ' + tgl(w.tglLahir)], ['Jenis Kelamin', w.jk === 'L' ? 'Laki-laki' : 'Perempuan'], ['Pekerjaan', w.pekerjaan], ['Status Kependudukan', w.status], ['Alamat', alamatWarga(w)]]) +
      '<p>Yang bersangkutan ' + inti + '</p><p>Surat pengantar ini dibuat untuk keperluan: <b>' + esc(s.keperluan) + '</b>.</p>' +
      '<p>Demikian surat ini dibuat dengan sebenarnya agar dapat dipergunakan sebagaimana mestinya.</p>' + ttd(s.tglSetuju || HARI_INI);
  }

  function kuitansiHtml(x) {
    const w = wargaDari(x.wargaId);
    const no = pad(S.iuran.indexOf(x) + 1, 4) + '/KW/RT002-RW003/' + ROMAWI[+x.tanggal.slice(5, 7) - 1] + '/' + x.tanggal.slice(0, 4);
    const kata = terbilang(x.nominal);
    return kop() + '<div class="judul-surat"><b>Kuitansi Pembayaran Iuran Warga</b>Nomor: ' + no + '</div>' +
      barisBio([['Telah diterima dari', w ? w.nama : '-'], ['Alamat', w ? alamatWarga(w) : '-'], ['Uang sejumlah', kata.charAt(0).toUpperCase() + kata.slice(1) + ' rupiah'], ['Untuk pembayaran', 'Iuran wajib bulanan periode ' + periodeLabel(x.periode)], ['Metode pembayaran', x.metode]]) +
      '<div class="kuitansi-kotak">' + rp(x.nominal) + '</div>' + ttd(x.tanggal);
  }

  function arusKas() {
    const baris = [];
    [...new Set(S.iuran.map((x) => x.periode))].sort().forEach((p) => {
      const l = S.iuran.filter((x) => x.periode === p);
      baris.push({ tanggal: l.map((x) => x.tanggal).sort().pop(), uraian: 'Iuran wajib periode ' + periodeLabel(p) + ' (' + l.length + ' warga)', masuk: l.reduce((a, x) => a + x.nominal, 0), keluar: 0 });
    });
    S.pengeluaran.forEach((x) => baris.push({ tanggal: x.tanggal, uraian: x.uraian, masuk: 0, keluar: x.nominal }));
    baris.sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    let saldo = S.saldoAwal;
    return baris.map((b) => { saldo += b.masuk - b.keluar; return Object.assign({}, b, { saldo: saldo }); });
  }

  function rekapSurat() {
    return JENIS.map((j) => {
      const l = S.surat.filter((s) => s.jenis === j);
      const h = (st) => l.filter((s) => s.status === st).length;
      return { jenis: j, total: l.length, setuju: h('Disetujui'), tunggu: h('Menunggu Verifikasi'), tolak: h('Ditolak') };
    });
  }

  function laporanHtml() {
    return kop() + '<div class="judul-surat"><b>Laporan Rekapitulasi Administrasi dan Keuangan</b>Periode Juni sampai November 2026</div>' +
      '<table class="data"><tr><th>Saldo Awal Kas</th><td class="num">' + rp(S.saldoAwal) + '</td></tr><tr><th>Total Pemasukan Iuran</th><td class="num">' + rp(totalIuran()) + '</td></tr><tr><th>Pengeluaran Operasional</th><td class="num">' + rp(totalKeluar()) + '</td></tr><tr><th>Saldo Akhir Kas</th><td class="num"><b>' + rp(saldoKas()) + '</b></td></tr></table>' +
      '<p><b>Rincian Arus Kas</b></p><table class="data"><tr><th>Tanggal</th><th>Uraian</th><th>Masuk</th><th>Keluar</th><th>Saldo</th></tr>' +
      arusKas().map((b) => '<tr><td>' + tgl(b.tanggal) + '</td><td>' + esc(b.uraian) + '</td><td class="num">' + (b.masuk ? rp(b.masuk) : '-') + '</td><td class="num">' + (b.keluar ? rp(b.keluar) : '-') + '</td><td class="num">' + rp(b.saldo) + '</td></tr>').join('') +
      '</table><p><b>Rekapitulasi Penerbitan Surat</b></p><table class="data"><tr><th>Jenis Surat</th><th>Diajukan</th><th>Disetujui</th><th>Menunggu</th><th>Ditolak</th></tr>' +
      rekapSurat().map((r) => '<tr><td>' + r.jenis + '</td><td class="num">' + r.total + '</td><td class="num">' + r.setuju + '</td><td class="num">' + r.tunggu + '</td><td class="num">' + r.tolak + '</td></tr>').join('') +
      '</table>' + ttd(HARI_INI);
  }

  function kerangka() {
    const h = document.body.dataset.halaman;
    const C = PCFG[PORTAL === 'admin' ? ROLE : 'umum'];
    const nav = C.menu;
    const wm = '<span class="wm">RT 002 / RW 003</span>';
    const logo = '../shared/logo.svg';
    const akun = PORTAL === 'admin'
      ? '<span class="peran">' + ikon('lock') + '<span>' + esc(SESI.username) + ' &middot; ' + 'Admin' + '</span></span><button type="button" class="btn kecil keluar" data-act="keluar">Keluar</button>'
      : '';
    const cta = PORTAL === 'admin' ? '' : '<a class="btn primer kecil top-cta" href="' + C.cta[0] + '">' + C.cta[1] + '</a>';
    if (!document.querySelector('.strip')) document.body.insertAdjacentHTML('afterbegin', '<div class="strip"><div><span>' + ikon('pin') + 'Kp. Dukuh, Desa Babakan, Kec. Legok, Kab. Tangerang</span><span>' + ikon('clock') + 'Sekretariat buka Senin sampai Sabtu, 08.00 sampai 16.00 WIB</span></div></div>');
    $('#topbar').innerHTML = '<a class="brand" href="index.html"><img src="' + logo + '" alt="" width="36" height="36">' + wm + '</a>' +
      '<nav class="links" aria-label="Menu utama">' + nav.map((m) => '<a href="' + m[0] + '"' + (m[1] === h || (h === 'beranda' && m[1] === 'beranda') ? ' class="active" aria-current="page"' : '') + '>' + ikon(m[1]) + '<span>' + m[3] + '</span></a>').join('') + '</nav>' + akun + cta;
    const bawah = PORTAL === 'admin' ? '<span><button type="button" class="linkbtn" data-act="keluar">Keluar</button></span>' : '<span><a class="linkbtn" href="../admin/login.html">Masuk pengurus</a></span>';
    $('#kaki').innerHTML = '<div class="footer-grid"><div class="footer-brand"><span class="footer-name"><img src="' + logo + '" alt="" width="34" height="34">' + wm + '</span><p>Surat pengantar, iuran, dan kas terbuka untuk warga RT 002 / RW 003, Kp. Dukuh.</p></div>' +
      '<nav class="footer-col" aria-label="Footer"><h4>' + C.nama + '</h4>' + nav.map((m) => '<a href="' + m[0] + '">' + m[2] + '</a>').join('') + '</nav>' +
      '<div class="footer-col"><h4>Sekretariat</h4><span>Kp. Dukuh, Desa Babakan, Kec. Legok, Kab. Tangerang</span><span>Senin sampai Sabtu, 08.00 sampai 16.00 WIB</span></div></div>' +
      '<div class="footer-bottom"><p>&copy; 2026 Pengurus RT 002 / RW 003</p>' + bawah + '</div>';
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    if (act === 'overlay') { if (e.target === el) tutup(); return; }
    if (act === 'keluar') { Auth.keluar(); location.href = 'login.html'; }
    else if (act === 'menu') $('.app').classList.toggle('menu-buka');
    else if (act === 'tutup') tutup();
    else if (act === 'lanjut') { const f = ui.lanjut; tutup(); if (f) f(); }
    else if (act === 'cetak') cetak(ui.doc);
    else if (act === 'reset') {
      konfirmasi('Reset data awal', '<p>Seluruh perubahan pada semua halaman akan dihapus dan data dikembalikan ke kondisi awal simulasi. Lanjutkan?</p>', 'Reset data', () => {
        try { localStorage.removeItem(KUNCI); } catch (x) { return; }
        location.reload();
      });
    }
    else if (A[act]) A[act](el);
  });

  document.addEventListener('submit', (e) => {
    const f = e.target.closest('form[data-form]');
    if (!f) return;
    e.preventDefault();
    if (F[f.dataset.form]) F[f.dataset.form](Object.fromEntries(new FormData(f).entries()), f);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#modal').hidden) tutup();
  });

  window.addEventListener('afterprint', () => { $('#printRoot').innerHTML = ''; });

  function mulai(fn) {
    if (window.__BLOK) return;
    ui.render = fn;
    kerangka();
    simpan();
    fn();
  }

  return {
    PORTAL: PORTAL, ROLE: ROLE, SESI: SESI, arusKas: arusKas,
    S: S, A: A, F: F, ui: ui, $: $, esc: esc, rp: rp, tgl: tgl, pad: pad, uid: uid, ikon: ikon, badge: badge, periodeLabel: periodeLabel,
    HARI_INI: HARI_INI, PERIODE_AKTIF: PERIODE_AKTIF, PERIODE_ENAM: PERIODE_ENAM, IURAN: IURAN, BULAN: BULAN, JENIS: JENIS, KATEGORI: KATEGORI,
    simpan: simpan, wargaDari: wargaDari, namaWarga: namaWarga, totalIuran: totalIuran, totalKeluar: totalKeluar, saldoKas: saldoKas, kepatuhan: kepatuhan, pemasukanBulan: pemasukanBulan,
    arusKas: arusKas, rekapSurat: rekapSurat, suratHtml: suratHtml, kuitansiHtml: kuitansiHtml, laporanHtml: laporanHtml, alamatWarga: alamatWarga,
    toast: toast, buka: buka, tutup: tutup, konfirmasi: konfirmasi, dialogDokumen: dialogDokumen, mulai: mulai,
    render: function () { ui.render(); }, ROMAWI: ROMAWI
  };
})();
