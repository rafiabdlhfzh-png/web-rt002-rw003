(function () {
  'use strict';
  const { S, A, F, $, esc, rp, tgl, dialogDokumen, kuitansiHtml, periodeLabel, saldoKas, totalIuran, totalKeluar, kepatuhan, pemasukanBulan, render, PERIODE_ENAM, PERIODE_AKTIF, BULAN, IURAN } = SIA;
  let cek = null;

  SIA.mulai(function () {
    $('#kasRingkas').innerHTML = '<div class="sorot"><span>Saldo Kas RT</span><strong>' + rp(saldoKas()) + '</strong></div><div><span>Pemasukan</span><strong>' + rp(totalIuran()) + '</strong></div><div><span>Pengeluaran</span><strong>' + rp(totalKeluar()) + '</strong></div><div><span>Iuran lunas</span><strong>' + kepatuhan() + '%</strong></div>';
    const data = PERIODE_ENAM.map((p) => ({ p: p, v: pemasukanBulan(p) }));
    const maks = Math.max(1, ...data.map((d) => d.v));
    $('#grafik').innerHTML = data.map((d, i) => '<div class="kolom' + (i === data.length - 1 ? ' kini' : '') + '"><span class="nilai">' + Math.round(d.v / 1000) + '</span><div class="bar" style="height:' + Math.round((d.v / maks) * 82) + '%"></div><small>' + BULAN[+d.p.slice(5) - 1].slice(0, 3) + '</small></div>').join('');
    $('#keluar').innerHTML = S.pengeluaran.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal)).map((x) => '<tr><td>' + esc(x.uraian) + '<small>' + tgl(x.tanggal) + '</small></td><td class="num">' + rp(x.nominal) + '</td></tr>').join('');

    KasDiagram.gambar();
    const w = cek && Cek.cari(cek.nik, cek.lahir);
    if (!cek) { $('#saya').innerHTML = ''; return; }
    if (!w) { $('#saya').innerHTML = '<p class="catatan" style="grid-column:1/-1">' + Cek.GAGAL + '</p>'; return; }
    const punya = S.iuran.filter((x) => x.wargaId === w.id);
    const belum = PERIODE_ENAM.filter((p) => !punya.some((x) => x.periode === p)).length;
    $('#saya').innerHTML = '<div class="pemohon" style="grid-column:1/-1;margin:0"><span class="avatar">' + esc(w.nama.charAt(0)) + '</span><div><b>' + esc(w.nama) + '</b><small>Total dibayar ' + rp(punya.reduce((a, x) => a + x.nominal, 0)) + ' &middot; Tunggakan ' + (belum ? belum + ' bulan' : 'tidak ada') + '</small></div></div>' +
      PERIODE_ENAM.map((p) => {
        const x = punya.find((i) => i.periode === p);
        return '<div class="bulan ' + (x ? 'ya' : (p === PERIODE_AKTIF ? 'sekarang' : 'tidak')) + '"><small>' + BULAN[+p.slice(5) - 1] + '</small><b>' + (x ? 'Lunas' : 'Belum') + '</b><span>' + (x ? tgl(x.tanggal) : 'Belum tercatat') + '</span>' + (x ? '<button type="button" class="btn kecil" data-act="kuitansi" data-id="' + x.id + '">Kuitansi</button>' : '') + '</div>';
      }).join('');
  });

  F.cek = (d) => { cek = { nik: d.nik, lahir: d.lahir }; render(); };
  A.kuitansi = (el) => dialogDokumen('Kuitansi Pembayaran Iuran', kuitansiHtml(S.iuran.find((x) => x.id === el.dataset.id)));
})();
