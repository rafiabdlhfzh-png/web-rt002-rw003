(function () {
  'use strict';
  const { S, A, F, $, esc, rp, uid, simpan, namaWarga, dialogDokumen, kuitansiHtml, periodeLabel, saldoKas, kepatuhan, toast, render, PERIODE_ENAM, PERIODE_AKTIF, BULAN, IURAN, HARI_INI } = SIA;
  let awal = true;

  SIA.mulai(function () {
    if (awal) {
      $('#i-periode').value = PERIODE_AKTIF;
      $('#i-nominal').value = IURAN;
      awal = false;
    }
    const pilih = $('#i-warga').value;
    $('#i-warga').innerHTML = S.warga.map((w) => '<option value="' + w.id + '"' + (w.id === pilih ? ' selected' : '') + '>' + esc(w.nama) + ' (No. ' + esc(w.rumah) + ')</option>').join('');
    const aktif = S.iuran.filter((x) => x.periode === PERIODE_AKTIF);
    $('#ringkas').innerHTML = '<div><span>Terkumpul ' + periodeLabel(PERIODE_AKTIF) + '</span><strong>' + rp(aktif.reduce((a, x) => a + x.nominal, 0)) + '</strong></div><div><span>Target Bulan Ini</span><strong>' + rp(S.warga.length * IURAN) + '</strong></div><div><span>Kepatuhan Warga</span><strong>' + kepatuhan() + '%</strong></div><div class="sorot"><span>Saldo Kas RT</span><strong>' + rp(saldoKas()) + '</strong></div>';
    $('#matriks').innerHTML = '<thead><tr><th>Warga</th>' + PERIODE_ENAM.map((p) => '<th>' + BULAN[+p.slice(5) - 1].slice(0, 3) + '</th>').join('') + '</tr></thead><tbody>' +
      S.warga.map((w) => '<tr><td><b>' + esc(w.nama) + '</b></td>' + PERIODE_ENAM.map((p) => {
        const x = S.iuran.find((i) => i.wargaId === w.id && i.periode === p);
        return '<td>' + (x ? '<button type="button" class="sel ya" data-act="kuitansi" data-id="' + x.id + '" aria-label="Cetak kuitansi ' + esc(w.nama) + ' ' + periodeLabel(p) + '">Lunas</button>' : '<button type="button" class="sel tidak' + (p === PERIODE_AKTIF ? ' sekarang' : '') + '" data-act="catat" data-warga="' + w.id + '" data-periode="' + p + '" aria-label="Catat pembayaran ' + esc(w.nama) + ' ' + periodeLabel(p) + '">Belum</button>') + '</td>';
      }).join('') + '</tr>').join('') + '</tbody>';
  });

  A.kuitansi = (el) => dialogDokumen('Kuitansi Pembayaran Iuran', kuitansiHtml(S.iuran.find((x) => x.id === el.dataset.id)));
  A.catat = (el) => {
    $('#i-warga').value = el.dataset.warga;
    $('#i-periode').value = el.dataset.periode;
    $('#i-warga').scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#i-warga').focus();
  };
  F.iuran = (d) => {
    if (S.iuran.some((x) => x.wargaId === d.wargaId && x.periode === d.periode)) return toast(namaWarga(d.wargaId) + ' sudah tercatat lunas pada ' + periodeLabel(d.periode) + '.', true);
    S.iuran.push({ id: uid('i'), wargaId: d.wargaId, periode: d.periode, nominal: +d.nominal, metode: d.metode, tanggal: HARI_INI });
    simpan(); render(); toast('Pembayaran dicatat. Status menjadi Lunas dan saldo kas bertambah ' + rp(+d.nominal) + '.');
  };
})();
