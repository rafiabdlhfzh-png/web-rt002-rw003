(function () {
  'use strict';
  const { S, A, pad, simpan, render, toast, dialogDokumen, suratHtml, HARI_INI, ROMAWI } = SIA;
  A.setujui = (el) => {
    const s = S.surat.find((x) => x.id === el.dataset.id);
    s.status = 'Disetujui';
    s.tglSetuju = HARI_INI;
    s.nomor = pad(S.surat.filter((x) => x.nomor).length + 1, 3) + '/RT002-RW003/' + ROMAWI[+HARI_INI.slice(5, 7) - 1] + '/' + HARI_INI.slice(0, 4);
    simpan(); render(); toast('Surat disetujui dengan nomor ' + s.nomor + '.');
  };
  A.tolak = (el) => {
    S.surat.find((x) => x.id === el.dataset.id).status = 'Ditolak';
    simpan(); render(); toast('Permohonan surat ditolak.');
  };
  A.lihat = (el) => { const s = S.surat.find((x) => x.id === el.dataset.id); dialogDokumen(s.jenis, suratHtml(s)); };
})();
