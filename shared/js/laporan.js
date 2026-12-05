(function () {
  'use strict';
  const { S, A, F, $, esc, rp, tgl, uid, simpan, arusKas, rekapSurat, dialogDokumen, laporanHtml, totalIuran, totalKeluar, saldoKas, toast, render, HARI_INI } = SIA;
  let awal = true;

  SIA.mulai(function () {
    if (awal) {
      $('#p-tgl').value = HARI_INI;
      awal = false;
    }
    $('#ringkas').innerHTML = '<div><span>Saldo Awal Kas</span><strong>' + rp(S.saldoAwal) + '</strong></div><div><span>Total Pemasukan Iuran</span><strong>' + rp(totalIuran()) + '</strong></div><div><span>Pengeluaran Operasional</span><strong>' + rp(totalKeluar()) + '</strong></div><div class="sorot"><span>Saldo Akhir Kas RT</span><strong>' + rp(saldoKas()) + '</strong></div>';
    $('#kas').innerHTML = '<tr class="total"><td colspan="4">Saldo awal</td><td class="num">' + rp(S.saldoAwal) + '</td></tr>' +
      arusKas().map((b) => '<tr><td>' + tgl(b.tanggal) + '</td><td>' + esc(b.uraian) + '</td><td class="num">' + (b.masuk ? rp(b.masuk) : '-') + '</td><td class="num">' + (b.keluar ? rp(b.keluar) : '-') + '</td><td class="num">' + rp(b.saldo) + '</td></tr>').join('');
    if ($('#rekap')) {
      $('#rekap').innerHTML = rekapSurat().map((r) => '<div class="batang-h"><div><span>' + esc(r.jenis) + '</span><b>' + r.setuju + ' dari ' + r.total + ' disetujui</b></div><div class="progress"><i style="width:' + (r.total ? Math.round((r.setuju / r.total) * 100) : 0) + '%"></i></div><small style="color:var(--redam)">' + r.tunggu + ' menunggu verifikasi, ' + r.tolak + ' ditolak</small></div>').join('');
    }
  });

  A['cetak-laporan'] = () => dialogDokumen('Laporan Rekapitulasi Resmi', laporanHtml());
  F.pengeluaran = (d, form) => {
    S.pengeluaran.push({ id: uid('p'), tanggal: d.tanggal, uraian: d.uraian.trim(), nominal: +d.nominal });
    simpan(); form.reset(); $('#p-tgl').value = HARI_INI; render(); toast('Pengeluaran berhasil dicatat dan saldo kas berkurang.');
  };
})();
