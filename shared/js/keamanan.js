(function () {
  'use strict';
  const { $, esc, S, A, F, ikon, toast, konfirmasi, buka, tutup, ROLE, SESI } = SIA;
  const SYARAT = ['Minimal 8 karakter', 'Huruf kecil (a-z)', 'Huruf besar (A-Z)', 'Angka (0-9)', 'Simbol (misalnya ! @ # $)'];
  const waktu = (t) => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  function meter(pw) {
    const k = Auth.kuat(pw);
    const label = ['Belum diisi', 'Sangat lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat kuat'][pw ? k.skor : 0];
    $('#meter').innerHTML = '<div class="batang-sandi s' + (pw ? k.skor : 0) + '"><i></i><i></i><i></i><i></i><i></i></div><small>Kekuatan: <b>' + label + '</b></small><ul class="syarat">' + SYARAT.map((s, i) => '<li class="' + (k.aturan[i] && pw ? 'ok' : '') + '">' + s + '</li>').join('') + '</ul>';
  }

  SIA.mulai(function () {
    const p = Auth.pengaturan();
    const me = p.users.find((u) => u.role === ROLE);
    $('#k-user').value = $('#k-user').value || SESI.username;
    $('#timeout').value = String(p.timeout);
    if (!$('#meter').innerHTML) meter('');
    $('#peringatan').innerHTML = me.wajibGanti ? '<div class="notice peringatan"><b>Wajib</b><span>Anda masih memakai kata sandi awal. Buat kata sandi baru sebelum dapat menggunakan menu lain.</span></div>' : '';
    const cek = [
      [!me.wajibGanti, 'Kata sandi awal sudah diganti'],
      [Auth.kuat('x').aturan.length === 5, 'Kata sandi disimpan sebagai hash bergaram (bukan teks biasa)'],
      [true, 'Akun terkunci ' + 5 + ' menit setelah ' + Auth.MAKS_GAGAL + ' kali salah sandi'],
      [p.timeout <= 30, 'Keluar otomatis setelah ' + p.timeout + ' menit tidak aktif']
    ];
    $('#status').innerHTML = cek.map((c) => '<li class="' + (c[0] ? 'ok' : 'bad') + '"><span>' + (c[0] ? ikon('check') : ikon('clock')) + '</span>' + c[1] + '</li>').join('');
    const r = Auth.riwayat().slice(0, 8);
    $('#riwayat').innerHTML = r.length ? r.map((x) => '<tr><td>' + esc(x.u) + '<small>' + waktu(x.t) + '</small></td><td>' + esc(x.ket) + '</td><td class="num"><span class="badge ' + (x.ok ? 'ok' : 'bad') + '">' + (x.ok ? 'Berhasil' : 'Gagal') + '</span></td></tr>').join('') : '<tr><td colspan="3" class="kosong">Belum ada riwayat.</td></tr>';
    $('#khusus-admin').hidden = ROLE !== 'admin';
  });

  $('#k-baru').addEventListener('input', (e) => meter(e.target.value));
  $('#timeout').addEventListener('change', (e) => { Auth.setTimeoutMenit(e.target.value); SIA.render(); toast('Batas waktu tidak aktif diubah menjadi ' + e.target.value + ' menit.'); });

  A.sandi = (el) => { const i = $('#' + el.dataset.target); i.type = i.type === 'password' ? 'text' : 'password'; el.textContent = i.type === 'password' ? 'Tampilkan' : 'Sembunyikan'; };

  F.akun = (d, form) => {
    if (d.baru !== d.ulang) return toast('Konfirmasi kata sandi baru tidak sama.', true);
    const r = Auth.ganti(ROLE, d.lama, d.username, d.baru);
    if (!r.ok) return toast(r.pesan, true);
    form.reset();
    toast('Perubahan akun disimpan.');
    setTimeout(() => { location.href = 'dasbor-admin.html'; }, 900);
  };
})();
