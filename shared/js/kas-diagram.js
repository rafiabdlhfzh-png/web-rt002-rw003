/* Diagram halaman Iuran dan Kas: SVG murni, hanya data agregat (tanpa nama warga). */
window.KasDiagram = (function () {
  'use strict';
  const { S, $, rp, BULAN, PERIODE_ENAM, PERIODE_AKTIF, arusKas, pemasukanBulan, kepatuhan, esc, saldoKas } = SIA;
  const bln = (p) => BULAN[+p.slice(5) - 1].slice(0, 3);
  const jt = (n) => (n / 1e6).toFixed(1).replace('.', ',') + ' jt';
  const keluarBulan = (p) => S.pengeluaran.filter((x) => x.tanggal.slice(0, 7) === p).reduce((a, x) => a + x.nominal, 0);
  const ring = (r, w, persen, kelas, teks) => {
    const C = 2 * Math.PI * r, d = (C * persen) / 100;
    return '<circle cx="70" cy="70" r="' + r + '" fill="none" class="dg-trk" stroke-width="' + w + '"/><circle cx="70" cy="70" r="' + r + '" fill="none" class="dg-fill dg-arc" stroke-width="' + w + '" style="--d:' + d.toFixed(1) + ';--c:' + C.toFixed(1) + '" transform="rotate(-90 70 70)"/>' + (teks || '');
  };

  function donat() {
    const n = S.warga.length, l = S.iuran.filter((x) => x.periode === PERIODE_AKTIF).length;
    $('#dgDonut').innerHTML = '<svg viewBox="0 0 140 140" role="img" aria-label="' + l + ' dari ' + n + ' KK lunas">' + ring(54, 20, kepatuhan(), '', '<text x="70" y="78" text-anchor="middle" class="dg-big">' + kepatuhan() + '%</text>') + '</svg><p class="dg-cat"><b>' + l + '</b> lunas &middot; <b>' + (n - l) + '</b> belum dari ' + n + ' KK</p>';
  }

  function saldo() {
    const t = [{ saldo: S.saldoAwal, tanggal: PERIODE_ENAM[0] + '-01' }].concat(arusKas());
    const W = 600, H = 220, px = 28, py = 26, lo = Math.min(...t.map((x) => x.saldo)), hi = Math.max(...t.map((x) => x.saldo));
    const X = (i) => px + (i * (W - 2 * px)) / (t.length - 1), Y = (v) => H - py - ((v - lo) / Math.max(1, hi - lo)) * (H - 2 * py - 10);
    const pts = t.map((x, i) => X(i).toFixed(1) + ',' + Y(x.saldo).toFixed(1));
    const last = t[t.length - 1];
    $('#dgSaldo').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Saldo kas sekarang ' + rp(last.saldo) + '"><polygon points="' + px + ',' + (H - py) + ' ' + pts.join(' ') + ' ' + X(t.length - 1) + ',' + (H - py) + '" class="dg-area"/><polyline points="' + pts.join(' ') + '" pathLength="1" class="dg-line" fill="none"/>' +
      t.map((x, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(x.saldo).toFixed(1) + '" r="' + (i === t.length - 1 ? 7 : 4) + '" class="dg-dot' + (i === t.length - 1 ? ' kini' : '') + '"><title>' + esc(rp(x.saldo)) + '</title></circle>').join('') +
      '<text x="' + px + '" y="' + (H - 4) + '" class="dg-sb">' + bln(PERIODE_ENAM[0]) + '</text><text x="' + (W - px) + '" y="' + (H - 4) + '" text-anchor="end" class="dg-sb">' + bln(PERIODE_AKTIF) + '</text></svg><p class="dg-cat">Saldo sekarang <b>' + rp(saldoKas()) + '</b>, terendah ' + rp(lo) + ', tertinggi ' + rp(hi) + '.</p>';
  }

  function grup() {
    const d = PERIODE_ENAM.map((p) => ({ p: p, m: pemasukanBulan(p), k: keluarBulan(p) })), mx = Math.max(1, ...d.map((x) => Math.max(x.m, x.k)));
    const W = 560, H = 210, gw = (W - 20) / d.length, bw = gw * 0.3, base = H - 26, tinggi = (v) => (v / mx) * (base - 14);
    $('#dgGrup').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pemasukan dan pengeluaran enam bulan"><line x1="10" x2="' + (W - 10) + '" y1="' + base + '" y2="' + base + '" class="dg-axis"/>' +
      d.map((x, i) => { const gx = 10 + i * gw + gw * 0.12; return '<rect x="' + gx.toFixed(1) + '" y="' + (base - tinggi(x.m)).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + tinggi(x.m).toFixed(1) + '" rx="6" class="dg-b masuk" style="--i:' + i + '"><title>Masuk ' + esc(rp(x.m)) + '</title></rect><rect x="' + (gx + bw + 4).toFixed(1) + '" y="' + (base - tinggi(x.k)).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(2, tinggi(x.k)).toFixed(1) + '" rx="6" class="dg-b keluar" style="--i:' + i + '"><title>Keluar ' + esc(rp(x.k)) + '</title></rect><text x="' + (gx + bw + 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" class="dg-sb">' + bln(x.p) + '</text>'; }).join('') + '</svg><p class="dg-leg"><i class="masuk"></i>Pemasukan iuran <i class="keluar"></i>Pengeluaran</p>';
  }

  function cincin() {
    $('#dgRing').innerHTML = '<div class="dg-rings">' + PERIODE_ENAM.map((p) => {
      const pct = Math.round((S.iuran.filter((x) => x.periode === p).length / S.warga.length) * 100);
      return '<div><svg viewBox="0 0 140 140" role="img" aria-label="' + bln(p) + ' ' + pct + ' persen">' + ring(52, 22, pct, '', '<text x="70" y="82" text-anchor="middle" class="dg-mid">' + pct + '</text>') + '</svg><span>' + bln(p) + '</span></div>';
    }).join('') + '</div>';
  }

  function metode() {
    const t = S.iuran.filter((x) => x.metode === 'Tunai').length, f = S.iuran.length - t, tot = Math.max(1, S.iuran.length);
    $('#dgMetode').innerHTML = '<div class="dg-tumpuk"><span style="width:' + (t / tot) * 100 + '%">Tunai</span><span style="width:' + (f / tot) * 100 + '%">Transfer</span></div><p class="dg-cat"><b>' + t + '</b> kali tunai, <b>' + f + '</b> kali transfer sejak ' + bln(PERIODE_ENAM[0]) + '.</p>';
  }

  function keluar() {
    const l = S.pengeluaran.slice().sort((a, b) => b.nominal - a.nominal), mx = Math.max(1, l[0] ? l[0].nominal : 1);
    $('#dgKeluar').innerHTML = '<ul class="dg-hbar">' + l.map((x, i) => '<li style="--i:' + i + '"><div><span>' + esc(x.uraian) + '</span><b>' + rp(x.nominal) + '</b></div><i style="width:' + Math.round((x.nominal / mx) * 100) + '%"></i></li>').join('') + '</ul>';
  }

  return { gambar: function () { donat(); saldo(); grup(); cincin(); metode(); keluar(); } };
})();
