(function () {
  'use strict';
  const { S, A, $, esc, tgl, badge, wargaDari, namaWarga, render } = SIA;
  let filter = 'Menunggu Verifikasi';
  let q = '';
  const STATUS = ['semua', 'Menunggu Verifikasi', 'Disetujui', 'Ditolak'];
  const TONE = { 'Disetujui': 'ok', 'Menunggu Verifikasi': 'warn', 'Ditolak': 'bad' };

  SIA.mulai(function () {
    const n = (st) => S.surat.filter((x) => st === 'semua' || x.status === st).length;
    $('#ringkas').innerHTML = '<div class="sorot"><span>Menunggu Verifikasi</span><strong>' + n('Menunggu Verifikasi') + ' surat</strong></div><div><span>Disetujui</span><strong>' + n('Disetujui') + ' surat</strong></div><div><span>Ditolak</span><strong>' + n('Ditolak') + ' surat</strong></div><div><span>Total Pengajuan</span><strong>' + n('semua') + ' surat</strong></div>';
    $('#chips').innerHTML = STATUS.map((s) => '<button type="button" class="chip' + (s === filter ? ' aktif' : '') + '" data-act="filter" data-nilai="' + s + '">' + (s === 'semua' ? 'Semua' : s) + '<b>' + n(s) + '</b></button>').join('');
    const k = q.trim().toLowerCase();
    const l = S.surat.filter((s) => (filter === 'semua' || s.status === filter) && (!k || (namaWarga(s.wargaId) + ' ' + s.jenis + ' ' + s.keperluan).toLowerCase().includes(k))).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
    $('#daftar').innerHTML = l.length ? l.map((s) => { const w = wargaDari(s.wargaId) || { nik: '-', rumah: '-' }; return '<div class="surat-kartu ' + TONE[s.status] + '"><div style="min-width:0;flex:1"><h4>' + esc(namaWarga(s.wargaId)) + '</h4><p class="meta">NIK ' + esc(w.nik) + ' &middot; Rumah No. ' + esc(w.rumah) + '</p><p><b>' + esc(s.jenis) + '</b></p><p>Keperluan: ' + esc(s.keperluan) + '</p><p>Diajukan ' + tgl(s.tanggal) + (s.nomor ? ' &middot; Nomor ' + esc(s.nomor) : '') + '</p></div><div class="kanan">' + badge(s.status) + '<div class="aksi">' +
      (s.status === 'Menunggu Verifikasi' ? '<button type="button" class="btn kecil primer" data-act="setujui" data-id="' + s.id + '">Setujui</button><button type="button" class="btn kecil bahaya" data-act="tolak" data-id="' + s.id + '">Tolak</button>' : '') +
      (s.status === 'Disetujui' ? '<button type="button" class="btn kecil" data-act="lihat" data-id="' + s.id + '">Lihat dan Cetak</button>' : '') + '</div></div></div>'; }).join('') : '<p class="sub">Tidak ada permohonan surat pada status ini.</p>';
  });
  $('#cari').addEventListener('input', (e) => { q = e.target.value; render(); });
  A.filter = (el) => { filter = el.dataset.nilai; render(); };
})();
