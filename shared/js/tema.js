/* Gerak halaman: "melangkah masuk" ke gang saat scroll + meter/grafik menyala saat terlihat. */
(function () {
  'use strict';
  var kurang = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var foto = document.querySelector('.gang-foto'), isi = document.querySelector('.gang-isi'), gang = document.querySelector('.gang'), tunggu = false;
  function geser() {
    tunggu = false;
    var p = Math.min(1, Math.max(0, window.scrollY / gang.offsetHeight));
    foto.style.setProperty('--z', (1 + p * 0.38).toFixed(3));
    if (isi) isi.style.setProperty('--y', (-p * 40).toFixed(1) + 'px');
    var l = document.querySelector('.lencana'); if (l) l.style.setProperty('--r', (window.scrollY * 0.35).toFixed(1));
  }
  if (foto && gang && !kurang) {
    window.addEventListener('scroll', function () { if (!tunggu) { tunggu = true; requestAnimationFrame(geser); } }, { passive: true });
  }
  window.addEventListener('DOMContentLoaded', function () {
    var els = document.querySelectorAll('[data-hidup]');
    if (!('IntersectionObserver' in window) || kurang) { els.forEach(function (e) { e.classList.add('hidup'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('hidup'); io.unobserve(e.target); } }); }, { threshold: 0.35 });
    els.forEach(function (e) { io.observe(e); });
  });
}());
