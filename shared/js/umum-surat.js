(function () {
  'use strict';
  const { S, A, F, $, esc, tgl, badge, uid, simpan, dialogDokumen, suratHtml, toast, render, JENIS, HARI_INI } = SIA;
  let awal = true;
  let cek = null; // { nik, lahir }
  const LANGKAH = ['Diajukan', 'Diverifikasi', 'Disetujui'];

  function stepper(s) {
    const tahap = s.status === 'Disetujui' ? 3 : s.status === 'Ditolak' ? 2 : 1;
    return '<ol class="stepper' + (s.status === 'Ditolak' ? ' ditolak' : '') + '">' + LANGKAH.map((l, i) => '<li class="' + (i < tahap ? 'sudah' : '') + (i === tahap - 1 ? ' kini' : '') + '"><i>' + (i + 1) + '</i><span>' + (i === 2 && s.status === 'Ditolak' ? 'Ditolak' : l) + '</span></li>').join('') + '</ol>';
  }

  SIA.mulai(function () {
    if (awal) { $('#s-jenis').innerHTML = JENIS.map((j) => '<option>' + j + '</option>').join(''); awal = false; }
    const w = cek && Cek.cari(cek.nik, cek.lahir);
    if (!cek) { $('#hasil').innerHTML = ''; return; }
    if (!w) { $('#hasil').innerHTML = '<p class="catatan">' + Cek.GAGAL + '</p>'; return; }
    const l = S.surat.filter((s) => s.wargaId === w.id).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
    $('#hasil').innerHTML = '<div class="pemohon"><span class="avatar">' + esc(w.nama.charAt(0)) + '</span><div><b>' + esc(w.nama) + '</b><small>Rumah No. ' + esc(w.rumah) + '</small></div></div>' + (l.length ? l.map((s) => '<div class="surat-kartu ' + ({ 'Disetujui': 'ok', 'Menunggu Verifikasi': 'warn', 'Ditolak': 'bad' }[s.status]) + '"><div style="min-width:0;flex:1"><h4>' + esc(s.jenis) + '</h4><p>Keperluan: ' + esc(s.keperluan) + '</p><p>Diajukan ' + tgl(s.tanggal) + (s.nomor ? ' &middot; Nomor ' + esc(s.nomor) : '') + '</p>' + stepper(s) + (s.status === 'Ditolak' ? '<p class="catatan">Permohonan belum dapat disetujui. Silakan temui Admin RT di sekretariat atau ajukan kembali dengan data lengkap.</p>' : '') + '</div><div class="kanan">' + badge(s.status) + (s.status === 'Disetujui' ? '<button type="button" class="btn kecil primer" data-act="lihat" data-id="' + s.id + '">Lihat dan Cetak</button>' : '') + '</div></div>').join('') : '<p class="sub">Belum ada pengajuan surat atas nama Anda.</p>');
  });

  A.lihat = (el) => { const s = S.surat.find((x) => x.id === el.dataset.id); dialogDokumen(s.jenis, suratHtml(s)); };
  F.cek = (d) => { cek = { nik: d.nik, lahir: d.lahir }; render(); };
  F.surat = (d, form) => {
    const w = Cek.cari(d.nik, d.lahir);
    if (!w) return toast(Cek.GAGAL, true);
    S.surat.push({ id: uid('s'), wargaId: w.id, jenis: d.jenis, keperluan: d.keperluan.trim(), tanggal: HARI_INI, status: 'Menunggu Verifikasi' });
    simpan(); form.reset();
    cek = { nik: d.nik, lahir: d.lahir };
    render(); toast('Permohonan terkirim. Admin RT akan memverifikasinya.');
  };
})();
