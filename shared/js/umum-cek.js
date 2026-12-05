/* Pencarian data warga di web umum: harus cocok NIK dan tanggal lahir. */
window.Cek = (function () {
  'use strict';
  function cari(nik, tgl) {
    const w = SIA.S.warga.find((x) => x.nik === String(nik).trim() && x.tglLahir === tgl);
    return w || null;
  }
  const GAGAL = 'Data tidak ditemukan. Pastikan NIK (16 digit) dan tanggal lahir sesuai data kependudukan RT.';
  return { cari: cari, GAGAL: GAGAL };
})();
