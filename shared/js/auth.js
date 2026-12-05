/* Modul autentikasi web admin (simulasi sisi-klien).
   Catatan: tanpa server, ini hanya menghalangi akses biasa. Untuk produksi, autentikasi wajib diproses di server. */
window.Auth = (function () {
  'use strict';
  const KU = 'sia-auth-v2', KS = 'sia-sesi-v2', KL = 'sia-login-log-v2';
  const MAKS_GAGAL = 5, KUNCI_MENIT = 5;
  const AWAL = { admin: 'Admin@2026' };

  function sha256(str) {
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const b = unescape(encodeURIComponent(str)).split('').map((c) => c.charCodeAt(0));
    const l = b.length * 8;
    b.push(0x80);
    while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < b.length; i += 64) {
      const w = [];
      for (let t = 0; t < 16; t++) w[t] = (b[i+t*4] << 24) | (b[i+t*4+1] << 16) | (b[i+t*4+2] << 8) | b[i+t*4+3];
      for (let t = 16; t < 64; t++) { const s0 = r(w[t-15],7) ^ r(w[t-15],18) ^ (w[t-15] >>> 3), s1 = r(w[t-2],17) ^ r(w[t-2],19) ^ (w[t-2] >>> 10); w[t] = (w[t-16] + s0 + w[t-7] + s1) | 0; }
      let [a,bb,c,d,e,f,g,h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = r(e,6) ^ r(e,11) ^ r(e,25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[t] + w[t]) | 0;
        const S0 = r(a,2) ^ r(a,13) ^ r(a,22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H = [H[0]+a|0,H[1]+bb|0,H[2]+c|0,H[3]+d|0,H[4]+e|0,H[5]+f|0,H[6]+g|0,H[7]+h|0];
    }
    return H.map((x) => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
  }
  function garam() { const a = new Uint32Array(4); (window.crypto || window.msCrypto).getRandomValues(a); return Array.from(a).map((x) => x.toString(16)).join(''); }
  function hash(pw, g) { let h = pw + g; for (let i = 0; i < 2000; i++) h = sha256(h + g); return h; }

  function baca(k, s) { try { const j = (s || localStorage).getItem(k); return j ? JSON.parse(j) : null; } catch (e) { return null; } }
  function tulis(k, v, s) { try { (s || localStorage).setItem(k, JSON.stringify(v)); } catch (e) { return; } }

  function muat() {
    let d = baca(KU);
    if (d && d.users) return d;
    d = { timeout: 15, gagal: {}, users: ['admin'].map((r) => { const g = garam(); return { role: r, username: r, salt: g, hash: hash(AWAL[r], g), wajibGanti: true }; }) };
    tulis(KU, d);
    return d;
  }
  const simpan = (d) => tulis(KU, d);
  const catat = (u, ok, ket) => { const l = baca(KL) || []; l.unshift({ t: Date.now(), u: u, ok: ok, ket: ket || '' }); tulis(KL, l.slice(0, 30)); };
  const riwayat = () => baca(KL) || [];

  function masuk(username, pw) {
    const d = muat();
    const key = String(username || '').trim().toLowerCase();
    const sisa = d.gagal[key] && d.gagal[key].sampai > Date.now() ? Math.ceil((d.gagal[key].sampai - Date.now()) / 60000) : 0;
    if (sisa) return { ok: false, pesan: 'Akun terkunci sementara karena terlalu banyak percobaan. Coba lagi dalam ' + sisa + ' menit.' };
    const u = d.users.find((x) => x.username.toLowerCase() === key);
    if (!u || hash(pw, u.salt) !== u.hash) {
      const g = d.gagal[key] || { n: 0, sampai: 0 };
      g.n += 1;
      if (g.n >= MAKS_GAGAL) { g.sampai = Date.now() + KUNCI_MENIT * 60000; g.n = 0; }
      if (u) { d.gagal[key] = g; simpan(d); }
      catat(key || '-', false, g.sampai > Date.now() ? 'Akun dikunci' : 'Sandi salah');
      return { ok: false, pesan: g.sampai > Date.now() ? 'Terlalu banyak percobaan. Akun dikunci ' + KUNCI_MENIT + ' menit.' : 'Nama pengguna atau kata sandi salah.' };
    }
    delete d.gagal[key]; simpan(d);
    tulis(KS, { role: u.role, username: u.username, mulai: Date.now(), last: Date.now(), wajibGanti: !!u.wajibGanti }, sessionStorage);
    catat(u.username, true, 'Berhasil masuk');
    return { ok: true, role: u.role, wajibGanti: !!u.wajibGanti };
  }

  function sesi() {
    const s = baca(KS, sessionStorage);
    if (!s) return null;
    const d = muat();
    if (Date.now() - s.last > d.timeout * 60000) { keluar(); return null; }
    const u = d.users.find((x) => x.role === s.role);
    if (!u) { keluar(); return null; }
    s.username = u.username; s.wajibGanti = !!u.wajibGanti;
    return s;
  }
  function keluar() { try { sessionStorage.removeItem(KS); } catch (e) { return; } }
  function aktif() { const s = baca(KS, sessionStorage); if (s) { s.last = Date.now(); tulis(KS, s, sessionStorage); } }

  function kuat(pw) {
    const aturan = [pw.length >= 8, /[a-z]/.test(pw), /[A-Z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9]/.test(pw)];
    return { skor: aturan.filter(Boolean).length, aturan: aturan };
  }
  function ganti(role, lama, usernameBaru, pwBaru) {
    const d = muat(); const u = d.users.find((x) => x.role === role);
    if (hash(lama, u.salt) !== u.hash) return { ok: false, pesan: 'Kata sandi saat ini salah.' };
    const un = String(usernameBaru || '').trim();
    if (!/^[A-Za-z0-9_.]{4,20}$/.test(un)) return { ok: false, pesan: 'Nama pengguna 4 sampai 20 karakter: huruf, angka, titik, atau garis bawah.' };
    if (d.users.some((x) => x.role !== role && x.username.toLowerCase() === un.toLowerCase())) return { ok: false, pesan: 'Nama pengguna sudah dipakai akun lain.' };
    if (pwBaru) {
      if (kuat(pwBaru).skor < 5) return { ok: false, pesan: 'Kata sandi baru belum memenuhi semua syarat.' };
      if (pwBaru.toLowerCase().includes(un.toLowerCase())) return { ok: false, pesan: 'Kata sandi tidak boleh memuat nama pengguna.' };
      if (hash(pwBaru, u.salt) === u.hash) return { ok: false, pesan: 'Kata sandi baru harus berbeda dari yang lama.' };
      u.salt = garam(); u.hash = hash(pwBaru, u.salt); u.wajibGanti = false;
    } else if (u.wajibGanti) return { ok: false, pesan: 'Anda masih memakai kata sandi awal. Buat kata sandi baru.' };
    u.username = un; simpan(d);
    const s = baca(KS, sessionStorage); if (s) { s.username = un; s.wajibGanti = u.wajibGanti; tulis(KS, s, sessionStorage); }
    catat(un, true, pwBaru ? 'Kata sandi diganti' : 'Nama pengguna diganti');
    return { ok: true };
  }
  const setTimeoutMenit = (m) => { const d = muat(); d.timeout = +m; simpan(d); };
  const pengaturan = () => muat();

  // Penjaga halaman admin. perlu: 'admin' | '*'
  function jaga(perlu) {
    const s = sesi();
    const hal = location.pathname.split('/').pop();
    const alih = (u) => { window.__BLOK = true; document.documentElement.style.visibility = 'hidden'; location.replace(u); };
    if (!s) { alih('login.html?sesi=habis'); return null; }
    if (s.wajibGanti && hal !== 'keamanan.html') { alih('keamanan.html'); return null; }
    if (perlu !== '*' && s.role !== perlu) { alih('index.html'); return null; }
    ['click', 'keydown', 'touchstart'].forEach((e) => document.addEventListener(e, aktif, { passive: true }));
    setInterval(() => { if (!sesi()) location.replace('login.html?sesi=habis'); }, 30000);
    return s;
  }
  return { masuk: masuk, sesi: sesi, keluar: keluar, jaga: jaga, ganti: ganti, kuat: kuat, riwayat: riwayat, setTimeoutMenit: setTimeoutMenit, pengaturan: pengaturan, MAKS_GAGAL: MAKS_GAGAL };
})();
