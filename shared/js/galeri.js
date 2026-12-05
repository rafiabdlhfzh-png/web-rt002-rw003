(function () {
  'use strict';
  const { A, $, esc, buka, mulai } = SIA;
  const P = (k, j, ket) => ({ img: '../shared/img/poster-' + k + '.svg', judul: j, kat: 'Poster', ket: ket });
  const ITEM = [
    { img: '../shared/img/hero.svg', judul: 'Suasana Kampung Dukuh', kat: 'Ilustrasi', ket: 'Suasana lingkungan RT 002 / RW 003.' },
    P('kerjabakti', 'Kerja Bakti', 'Gotong royong membersihkan saluran air.'),
    P('rapat', 'Rapat Warga', 'Evaluasi kas dan rencana kegiatan.'),
    { img: '../shared/img/denah.svg', judul: 'Denah Lingkungan', kat: 'Denah', ket: 'Letak rumah, sekretariat, dan pos ronda. Tidak sesuai skala.' },
    P('keamanan', 'Ronda Malam', 'Jadwal ronda lingkungan.'),
    P('sosial', 'Santunan Warga', 'Kepedulian untuk warga yang membutuhkan.'),
    P('iuran', 'Iuran Warga', 'Tertib bayar, kas transparan.')
  ];
  const KAT = ['Semua', 'Poster', 'Ilustrasi', 'Denah'];
  let filter = 'Semua';

  mulai(function () {
    const n = (k) => ITEM.filter((x) => k === 'Semua' || x.kat === k).length;
    $('#chips').innerHTML = KAT.map((k) => '<button type="button" class="chip' + (k === filter ? ' aktif' : '') + '" data-act="gfilter" data-nilai="' + k + '">' + k + '</button>').join('');
    $('#galeri').innerHTML = ITEM.map((x, i) => ({ x: x, i: i })).filter((o) => filter === 'Semua' || o.x.kat === filter).map((o) =>
      '<button type="button" class="gcard" data-act="lihat" data-i="' + o.i + '"><span class="gtag">' + o.x.kat + '</span><img src="' + o.x.img + '" alt="' + esc(o.x.judul) + '" loading="lazy"><div class="gcap"><b>' + esc(o.x.judul) + '</b><small>' + esc(o.x.ket) + '</small></div></button>').join('');
  });

  A.gfilter = (el) => { filter = el.dataset.nilai; SIA.render(); };
  A.lihat = (el) => {
    const x = ITEM[+el.dataset.i];
    buka('<div class="dialog-kepala"><h3>' + esc(x.judul) + '</h3><button type="button" class="btn kecil" data-act="tutup">Tutup</button></div><div class="dialog-isi"><img class="lightbox" src="' + x.img + '" alt="' + esc(x.judul) + '"><p class="sub" style="margin:14px 0 0">' + esc(x.ket) + '</p></div><div class="dialog-kaki"><a class="btn primer" href="' + x.img + '" download>Unduh gambar</a></div>', 'lebar');
  };
})();
