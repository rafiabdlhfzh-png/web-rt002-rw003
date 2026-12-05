(function () {
  'use strict';
  const { S, $, esc, rp, tgl, ikon, PERIODE_ENAM, PERIODE_AKTIF, BULAN, HARI_INI, saldoKas, kepatuhan, pemasukanBulan } = SIA;
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const hari = (iso) => HARI[new Date(iso + 'T00:00:00').getDay()];
  const bln = (iso) => BULAN[+iso.slice(5, 7) - 1];
  const RUMAH = '<svg class="rumah%C" style="--i:%I" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8v10H3z"/></svg>';

  SIA.mulai(function () {
    const lunas = S.iuran.filter((x) => x.periode === PERIODE_AKTIF).length;
    const agenda = S.kegiatan.filter((k) => k.tanggal >= HARI_INI).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    const nx = agenda[0];

    $('#plang').innerHTML = '<b>RT 002 / RW 003</b><small>Kp. Dukuh, Desa Babakan</small><span>Saldo kas RT</span><strong>' + rp(saldoKas()) + '</strong>';

    const info = agenda.slice(0, 3).map((k) => esc(k.judul) + ', ' + +k.tanggal.slice(8) + ' ' + bln(k.tanggal)).concat(['Iuran Rp 50.000 paling lambat tanggal 10', 'Surat pengantar selesai satu hari kerja', 'Kas RT terbuka untuk semua warga']);
    const baris = '<span class="jalan">' + info.map((t) => '<b>' + t + '</b>').join('') + '</span>';
    $('#spanduk').innerHTML = '<div class="roda">' + baris + baris + '</div>';

    const rumah = S.warga.map((w, i) => RUMAH.replace('%C', i < lunas ? ' lunas' : '').replace('%I', i)).join('');
    const bt = (cls, href, isi) => '<a class="bt ' + cls + '" href="' + href + '">' + isi + '</a>';
    const ke = (t) => '<span class="ke">' + t + ikon('arrow') + '</span>';
    $('#layanan').innerHTML =
      bt('b-surat', 'surat.html', '<div><h3>Ajukan surat pengantar</h3><p>KTP, kartu keluarga, dan domisili. Umumnya selesai satu hari kerja.</p></div>' + ke('Mulai ajukan') + '<div class="kertas" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="stempel">DISETUJUI</span></div>') +
      bt('b-iuran', 'kas.html#cek', '<div><h3>Cek iuran saya</h3><p>' + lunas + ' dari ' + S.warga.length + ' KK sudah lunas bulan ' + bln(PERIODE_AKTIF + '-01') + '.</p></div><div class="rumah-baris" data-hidup role="img" aria-label="' + lunas + ' dari ' + S.warga.length + ' rumah sudah lunas">' + rumah + '</div>' + ke('Cek dengan NIK')) +
      bt('b-agenda', 'agenda.html', nx ? '<div><span class="tgl">' + +nx.tanggal.slice(8) + '</span><small>' + hari(nx.tanggal) + ', ' + bln(nx.tanggal) + '</small></div><div><h3 style="font-size:1.35rem">' + esc(nx.judul) + '</h3><p>' + esc(nx.lokasi) + '</p></div>' + ke('Semua agenda') : '<h3>Belum ada agenda</h3>' + ke('Lihat agenda')) +
      bt('b-kas', 'kas.html', '<div><p>Saldo kas RT</p><strong>' + rp(saldoKas()) + '</strong></div>' + ke('Buka buku kas'));

    const data = PERIODE_ENAM.map((p) => ({ p: p, v: pemasukanBulan(p) }));
    const maks = Math.max(1, ...data.map((d) => d.v));
    $('#grafik').innerHTML = data.map((d, i) => '<div class="kolom' + (i === data.length - 1 ? ' kini' : '') + '"><span class="nilai">' + Math.round(d.v / 1000) + '</span><div class="bar" style="--i:' + i + ';height:' + Math.round((d.v / maks) * 82) + '%"></div><small>' + BULAN[+d.p.slice(5) - 1].slice(0, 3) + '</small></div>').join('');
    $('#keluar').innerHTML = S.pengeluaran.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3).map((x) => '<div><span>' + esc(x.uraian) + ' <small style="color:var(--muted)">' + tgl(x.tanggal) + '</small></span><span>' + rp(x.nominal) + '</span></div>').join('');

    const lanjut = agenda.slice(1, 4);
    $('#agenda').innerHTML = lanjut.length ? lanjut.map((k) => '<div class="agenda-baris"><div class="d">' + +k.tanggal.slice(8) + ' ' + bln(k.tanggal).slice(0, 3) + '<small> ' + hari(k.tanggal) + '</small></div><div><h4>' + esc(k.judul) + '</h4><p>' + esc(k.lokasi) + '. ' + esc(k.ket) + '</p></div><span class="kat">' + esc(k.kategori) + '</span></div>').join('') : '<p class="sub" style="padding-top:18px">Belum ada agenda lain. Cek lagi nanti.</p>';

    $('#faq').innerHTML = [['Berapa iuran bulanan?', 'Rp 50.000 per KK, dibayar paling lambat tanggal 10 setiap bulan.'], ['Surat apa yang bisa diajukan?', 'Pengantar KTP, pengantar kartu keluarga, dan keterangan domisili.'], ['Berapa lama prosesnya?', 'Umumnya satu hari kerja setelah data diverifikasi Admin RT.'], ['Bagaimana saya tahu surat sudah disetujui?', 'Buka halaman Surat, masukkan NIK dan tanggal lahir. Status dan tombol cetak muncul di sana.']].map((q) => '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>').join('');
  });
})();
