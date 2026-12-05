(function () {
  'use strict';
  const { S, A, $, esc, rp, tgl, badge, ikon, uid, simpan, render, toast, namaWarga, rekapSurat, periodeLabel, saldoKas, totalKeluar, kepatuhan, pemasukanBulan, PERIODE_ENAM, PERIODE_AKTIF, BULAN, IURAN, HARI_INI } = SIA;

  SIA.mulai(function () {
    const menunggu = S.surat.filter((s) => s.status === 'Menunggu Verifikasi');
    const setuju = S.surat.filter((s) => s.status === 'Disetujui' && (s.tglSetuju || '').startsWith(PERIODE_AKTIF)).length;
    const agenda = S.kegiatan.filter((k) => k.tanggal >= HARI_INI).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    const tetap = S.warga.filter((w) => w.status === 'Warga Tetap').length;

    $('#kpiSurat').innerHTML =
      '<div class="kpi"><span>Menunggu verifikasi</span><strong>' + menunggu.length + ' surat</strong></div>' +
      '<div class="kpi"><span>Disetujui bulan ini</span><strong>' + setuju + ' surat</strong></div>' +
      '<div class="kpi"><span>Kepala keluarga</span><strong>' + S.warga.length + ' KK</strong><small>' + tetap + ' tetap, ' + (S.warga.length - tetap) + ' kontrak</small></div>' +
      '<div class="kpi"><span>Agenda mendatang</span><strong>' + agenda.length + ' kegiatan</strong></div>';

    $('#pending').innerHTML = menunggu.length ? menunggu.map((s) => '<div class="baris-aksi"><div><b>' + esc(namaWarga(s.wargaId)) + '</b><small>' + esc(s.jenis) + ' &middot; ' + tgl(s.tanggal) + '</small><small>Keperluan: ' + esc(s.keperluan) + '</small></div><div class="aksi"><button type="button" class="btn kecil primer" data-act="setujui" data-id="' + s.id + '">Setujui</button><button type="button" class="btn kecil bahaya" data-act="tolak" data-id="' + s.id + '">Tolak</button></div></div>').join('') + '<p style="margin-top:14px"><a class="btn kecil" href="surat.html">Semua permohonan</a></p>' : '<p class="sub">Tidak ada antrean.</p>';

    $('#rekap').innerHTML = rekapSurat().map((r) => '<div class="batang-h"><div><span>' + esc(r.jenis) + '</span><b>' + r.setuju + ' dari ' + r.total + ' disetujui</b></div><div class="progress"><i style="width:' + (r.total ? Math.round((r.setuju / r.total) * 100) : 0) + '%"></i></div><small style="color:var(--redam)">' + r.tunggu + ' menunggu, ' + r.tolak + ' ditolak</small></div>').join('');

    $('#agenda').innerHTML = agenda.slice(0, 3).map((k) => '<div class="butir" style="grid-template-columns:64px minmax(0,1fr)"><div class="tanggal"><b>' + +k.tanggal.slice(8) + '</b><span>' + BULAN[+k.tanggal.slice(5, 7) - 1].slice(0, 3) + '</span></div><div><h4>' + esc(k.judul) + '</h4><p>' + esc(k.kategori) + ' &middot; ' + esc(k.lokasi) + '</p></div></div>').join('') + '<p style="margin-top:12px"><a href="agenda.html" class="btn kecil">Kelola agenda</a></p>';

    const lay = [['warga', 'warga.html', 'Data Kependudukan', 'Data kepala keluarga.'], ['surat', 'surat.html', 'Verifikasi Surat', 'Setujui, tolak, dan cetak.'], ['kegiatan', 'agenda.html', 'Agenda dan Pengumuman', 'Jadwal untuk warga.'], ['iuran', 'iuran.html', 'Kas Iuran Warga', 'Catat iuran dan lihat status.'], ['laporan', 'laporan.html', 'Laporan Kas', 'Pengeluaran dan laporan.'], ['lock', 'keamanan.html', 'Keamanan Akun', 'Sandi dan riwayat login.']];
    $('#layanan').innerHTML = lay.map((l) => '<a class="layanan-kartu" href="' + l[1] + '"><div class="ikon">' + ikon(l[0]) + '</div><strong>' + l[2] + '</strong><span>' + l[3] + '</span></a>').join('');

    $('#aktivitas').innerHTML = S.surat.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 6).map((s) => '<tr><td>' + esc(namaWarga(s.wargaId)) + '<small>' + esc(s.jenis) + ' &middot; ' + tgl(s.tanggal) + '</small></td><td class="num">' + badge(s.status) + '</td></tr>').join('');

    const aktif = S.iuran.filter((x) => x.periode === PERIODE_AKTIF);
    const target = S.warga.length * IURAN;
    const belum = S.warga.filter((w) => !aktif.some((x) => x.wargaId === w.id));
    $('#kpiKas').innerHTML =
      '<div class="kpi"><span>Saldo kas</span><strong>' + rp(saldoKas()) + '</strong></div>' +
      '<div class="kpi"><span>Terkumpul ' + BULAN[+PERIODE_AKTIF.slice(5) - 1] + '</span><strong>' + rp(aktif.length * IURAN) + '</strong><small>Target ' + rp(target) + '</small></div>' +
      '<div class="kpi"><span>Total pengeluaran</span><strong>' + rp(totalKeluar()) + '</strong></div>' +
      '<div class="kpi"><span>Belum membayar</span><strong>' + belum.length + ' KK</strong><small>Kepatuhan ' + kepatuhan() + '%</small></div>';

    const data = PERIODE_ENAM.map((p) => ({ p: p, v: pemasukanBulan(p) }));
    const maks = Math.max(1, ...data.map((d) => d.v));
    $('#grafik').innerHTML = data.map((d, i) => '<div class="kolom' + (i === data.length - 1 ? ' kini' : '') + '"><span class="nilai">' + Math.round(d.v / 1000) + '</span><div class="bar" style="height:' + Math.round((d.v / maks) * 82) + '%"></div><small>' + BULAN[+d.p.slice(5) - 1].slice(0, 3) + '</small></div>').join('');

    $('#belum').innerHTML = belum.length ? belum.map((w) => '<div class="baris-aksi"><div><b>' + esc(w.nama) + '</b><small>Rumah No. ' + esc(w.rumah) + ' &middot; ' + esc(w.status) + '</small></div><button type="button" class="btn kecil primer" data-act="lunas" data-id="' + w.id + '">Catat lunas</button></div>').join('') : '<p class="sub">Semua warga sudah lunas.</p>';

    $('#keluar').innerHTML = S.pengeluaran.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 4).map((x) => '<tr><td>' + esc(x.uraian) + '<small>' + tgl(x.tanggal) + '</small></td><td class="num">- ' + rp(x.nominal) + '</td></tr>').join('');
  });

  A.lunas = (el) => {
    const w = S.warga.find((x) => x.id === el.dataset.id);
    S.iuran.push({ id: uid('i'), wargaId: w.id, periode: PERIODE_AKTIF, nominal: IURAN, metode: 'Tunai', tanggal: HARI_INI });
    simpan(); render(); toast('Iuran ' + w.nama + ' dicatat lunas. Saldo kas bertambah ' + rp(IURAN) + '.');
  };
})();
