(function () {
  'use strict';
  const { S, A, F, $, esc, rp, badge, uid, simpan, wargaDari, namaWarga, buka, tutup, konfirmasi, toast, render } = SIA;
  let q = '';
  let st = 'semua';

  function formWarga(id) {
    const w = id ? wargaDari(id) : { nama: '', nik: '', kk: '', rumah: '', status: 'Warga Tetap', jk: 'L', pekerjaan: '', tempatLahir: '', tglLahir: '', anggota: 1 };
    const f = (label, name, val, tipe, ex) => '<div class="field"><label for="f-' + name + '">' + label + '</label><input id="f-' + name + '" name="' + name + '" type="' + (tipe || 'text') + '" value="' + esc(val) + '" required ' + (ex || '') + '></div>';
    buka('<form data-form="warga" data-id="' + (id || '') + '"><div class="dialog-kepala"><h3>' + (id ? 'Edit Data Warga' : 'Tambah Data Warga') + '</h3></div><div class="dialog-isi">' +
      f('Nama Kepala Keluarga', 'nama', w.nama) +
      f('NIK (16 digit)', 'nik', w.nik, 'text', 'inputmode="numeric" maxlength="16" pattern="[0-9]{16}"') +
      f('Nomor KK (16 digit)', 'kk', w.kk, 'text', 'inputmode="numeric" maxlength="16" pattern="[0-9]{16}"') +
      '<div class="baris2">' + f('Nomor Rumah', 'rumah', w.rumah) + f('Jumlah Anggota Keluarga', 'anggota', w.anggota, 'number', 'min="1" max="20"') + '</div>' +
      '<div class="baris2">' + f('Tempat Lahir', 'tempatLahir', w.tempatLahir) + f('Tanggal Lahir', 'tglLahir', w.tglLahir, 'date') + '</div>' +
      '<div class="baris2"><div class="field"><label for="f-jk">Jenis Kelamin</label><select id="f-jk" name="jk"><option value="L"' + (w.jk === 'L' ? ' selected' : '') + '>Laki-laki</option><option value="P"' + (w.jk === 'P' ? ' selected' : '') + '>Perempuan</option></select></div>' +
      '<div class="field"><label for="f-status">Status Kependudukan</label><select id="f-status" name="status"><option' + (w.status === 'Warga Tetap' ? ' selected' : '') + '>Warga Tetap</option><option' + (w.status === 'Warga Kontrak' ? ' selected' : '') + '>Warga Kontrak</option></select></div></div>' +
      f('Pekerjaan', 'pekerjaan', w.pekerjaan) +
      '</div><div class="dialog-kaki"><button type="button" class="btn" data-act="tutup">Batal</button><button type="submit" class="btn primer">Simpan data warga</button></div></form>');
  }

  function isi() {
    const k = q.trim().toLowerCase();
    const l = S.warga.filter((w) => (st === 'semua' || w.status === st) && (!k || [w.nama, w.nik, w.rumah].some((v) => v.toLowerCase().includes(k))));
    $('#isi').innerHTML = l.length ? l.map((w) => '<tr><td><b>' + esc(w.nama) + '</b><small>' + esc(w.pekerjaan) + ', ' + w.anggota + ' anggota keluarga</small></td><td>' + esc(w.nik) + '</td><td>' + esc(w.kk) + '</td><td>' + esc(w.rumah) + '</td><td>' + badge(w.status) + '</td><td><div class="aksi"><button type="button" class="btn kecil" data-act="edit" data-id="' + w.id + '">Edit</button><button type="button" class="btn kecil bahaya" data-act="hapus" data-id="' + w.id + '">Hapus</button></div></td></tr>').join('') : '<tr><td colspan="6" class="kosong">Tidak ada data warga yang sesuai. Ubah kata kunci atau filter status.</td></tr>';
    $('#jumlah').textContent = 'Menampilkan ' + l.length + ' dari ' + S.warga.length + ' kepala keluarga';
  }

  SIA.mulai(function () {
    const tetap = S.warga.filter((w) => w.status === 'Warga Tetap').length;
    const jiwa = S.warga.reduce((a, w) => a + (+w.anggota || 0), 0);
    $('#ringkas').innerHTML = '<div class="sorot"><span>Total Kepala Keluarga</span><strong>' + S.warga.length + ' KK</strong></div><div><span>Warga Tetap</span><strong>' + tetap + ' KK</strong></div><div><span>Warga Kontrak</span><strong>' + (S.warga.length - tetap) + ' KK</strong></div><div><span>Perkiraan Jumlah Jiwa</span><strong>' + jiwa + ' jiwa</strong></div>';
    isi();
  });

  $('#cari').addEventListener('input', (e) => { q = e.target.value; isi(); });
  $('#status').addEventListener('change', (e) => { st = e.target.value; isi(); });

  A.tambah = () => formWarga();
  A.edit = (el) => formWarga(el.dataset.id);
  A.hapus = (el) => {
    const id = el.dataset.id;
    konfirmasi('Hapus data warga', '<p>Data <b>' + esc(namaWarga(id)) + '</b> beserta riwayat surat dan pembayaran iurannya akan dihapus. Tindakan ini tidak dapat dibatalkan.</p>', 'Hapus data', () => {
      S.warga = S.warga.filter((w) => w.id !== id);
      S.surat = S.surat.filter((s) => s.wargaId !== id);
      S.iuran = S.iuran.filter((x) => x.wargaId !== id);
      simpan(); render(); toast('Data warga berhasil dihapus.');
    });
  };
  F.warga = (d, form) => {
    const id = form.dataset.id;
    if (!/^\d{16}$/.test(d.nik) || !/^\d{16}$/.test(d.kk)) return toast('NIK dan Nomor KK harus terdiri dari 16 digit angka.', true);
    if (S.warga.some((w) => w.nik === d.nik && w.id !== id)) return toast('NIK tersebut sudah terdaftar atas nama warga lain.', true);
    const data = { nama: d.nama.trim(), nik: d.nik, kk: d.kk, rumah: d.rumah.trim(), status: d.status, jk: d.jk, pekerjaan: d.pekerjaan.trim(), tempatLahir: d.tempatLahir.trim(), tglLahir: d.tglLahir, anggota: +d.anggota };
    if (id) Object.assign(wargaDari(id), data); else S.warga.push(Object.assign({ id: uid('w') }, data));
    tutup(); simpan(); render(); toast(id ? 'Data warga berhasil diperbarui.' : 'Data warga berhasil ditambahkan.');
  };
})();
