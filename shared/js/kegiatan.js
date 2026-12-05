(function () {
  'use strict';
  const { S, A, F, $, esc, tgl, BULAN, HARI_INI, KATEGORI, uid, simpan, konfirmasi, toast, render } = SIA;
  let filter = 'semua';
  const POSTER = { 'Kerja Bakti': 'kerjabakti', 'Rapat Warga': 'rapat', 'Keamanan': 'keamanan', 'Sosial': 'sosial', 'Iuran': 'iuran' };
  let awal = true;

  SIA.mulai(function () {
    if (awal) {
      if ($('#k-kat')) $('#k-kat').innerHTML = KATEGORI.map((k) => '<option>' + k + '</option>').join('');
      awal = false;
    }
    const hitung = (k) => S.kegiatan.filter((x) => k === 'semua' || x.kategori === k).length;
    $('#chips').innerHTML = ['semua'].concat(KATEGORI).map((k) => '<button type="button" class="chip' + (k === filter ? ' aktif' : '') + '" data-act="filter" data-nilai="' + k + '">' + (k === 'semua' ? 'Semua' : k) + '</button>').join('');
    const l = S.kegiatan.filter((x) => filter === 'semua' || x.kategori === filter);
    const depan = l.filter((x) => x.tanggal >= HARI_INI).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    const lalu = l.filter((x) => x.tanggal < HARI_INI).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
    $('#daftar').innerHTML = depan.concat(lalu).map((k) => '<div class="butir' + (k.tanggal < HARI_INI ? ' lalu' : '') + '"><div class="tanggal"><b>' + +k.tanggal.slice(8) + '</b><span>' + BULAN[+k.tanggal.slice(5, 7) - 1].slice(0, 3) + '</span></div><div><h4>' + esc(k.judul) + '</h4><p>' + esc(k.kategori) + ' &middot; ' + tgl(k.tanggal) + ', ' + esc(k.lokasi) + '</p><p>' + esc(k.ket) + '</p><img class="butir-img" src="../shared/img/poster-' + (POSTER[k.kategori] || 'rapat') + '.svg" alt="Poster ' + esc(k.kategori) + '" loading="lazy"></div>' + (SIA.PORTAL === 'admin' ? '<button type="button" class="btn kecil bahaya" data-act="hapus" data-id="' + k.id + '">Hapus</button>' : '') + '</div>').join('') || '<p class="sub">Belum ada agenda pada kategori ini.</p>';
  });

  A.filter = (el) => { filter = el.dataset.nilai; render(); };
  A.hapus = (el) => {
    const id = el.dataset.id;
    konfirmasi('Hapus agenda', '<p>Agenda ini akan dihapus dari daftar pengumuman warga.</p>', 'Hapus agenda', () => {
      S.kegiatan = S.kegiatan.filter((k) => k.id !== id);
      simpan(); render(); toast('Agenda berhasil dihapus.');
    });
  };
  F.kegiatan = (d, form) => {
    S.kegiatan.push({ id: uid('k'), judul: d.judul.trim(), tanggal: d.tanggal, kategori: d.kategori, lokasi: d.lokasi.trim(), ket: d.ket.trim() });
    simpan(); form.reset(); render(); toast('Agenda berhasil disimpan.');
  };
})();
