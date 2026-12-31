// Rekap 2026: kartu pemberitahuan + pemutar video. Tampil mulai 1 Januari 2027 pukul 00.00 WIB, setelah masuk.
(function () {
  var MULAI = Date.parse('2027-01-01T00:00:00+07:00'), KUNCI = 'cc-rekap26-', VIDEO = 'assets/rekap/r26-k7wq3n.mp4', TEKS = [{"a": 0.8, "b": 3.3, "isi": "Setiap tahun punya cerita.", "g": ""}, {"a": 3.7, "b": 6.7, "isi": "Tapi tahun ini, ceritanya tentang kamu.", "g": ""}, {"a": 7.5, "b": 11.8, "isi": "FEBRUARI", "g": "b"}, {"a": 8.4, "b": 12.8, "isi": "Hari itu seharusnya biasa saja.", "g": ""}, {"a": 15.5, "b": 18, "isi": "Lalu aku melihatmu.", "g": ""}, {"a": 19, "b": 21.7, "isi": "Kamu, di balik meja jamu itu.", "g": ""}, {"a": 22.1, "b": 25, "isi": "Mempesona sekali.", "g": ""}, {"a": 25.7, "b": 29.5, "isi": "Jantungku lupa caranya diam.", "g": ""}, {"a": 30.3, "b": 36, "isi": "MARET", "g": "b"}, {"a": 31, "b": 36, "isi": "Aku hanya berani mencarimu di media sosial.", "g": "a"}, {"a": 36.7, "b": 42.3, "isi": "APRIL", "g": "b"}, {"a": 37.2, "b": 42.3, "isi": "Tiap hari menulis “Hai”. Tiap hari kuhapus lagi.", "g": "a"}, {"a": 44.5, "b": 46.1, "isi": "Ya… begitulah.", "g": ""}, {"a": 46.7, "b": 51, "isi": "MEI", "g": "b"}, {"a": 47.2, "b": 51.3, "isi": "Lalu seorang teman mengajakmu datang ke tempatku bekerja.", "g": ""}, {"a": 51.9, "b": 54.3, "isi": "Kupotret kamu dan putri kecilmu.", "g": ""}, {"a": 55.3, "b": 57.6, "isi": "Satu foto yang mengubah segalanya.", "g": ""}, {"a": 60, "b": 62.2, "isi": "Ternyata, kamu yang menyapa duluan.", "g": ""}, {"a": 62.8, "b": 65.9, "isi": "Dan duniaku jadi penuh warna.", "g": ""}, {"a": 67.1, "b": 72.2, "isi": "JUNI", "g": "b"}, {"a": 66.8, "b": 69.4, "isi": "Butter croissant. Salted caramel latte.", "g": ""}, {"a": 69.7, "b": 72.3, "isi": "Dan kamu, di seberang meja.", "g": ""}, {"a": 73.6, "b": 79.4, "isi": "Sejak hari itu, aku dan kamu jadi kita.", "g": ""}, {"a": 80.5, "b": 85.8, "isi": "JULI", "g": "b"}, {"a": 82.2, "b": 86.1, "isi": "Kita pernah saling melepaskan.", "g": ""}, {"a": 87, "b": 92.1, "isi": "AGUSTUS", "g": "b"}, {"a": 87.5, "b": 90, "isi": "Lalu ada yang kembali, membawa croissant.", "g": ""}, {"a": 90.4, "b": 93.1, "isi": "Dan kita mulai lagi.", "g": ""}, {"a": 93.9, "b": 98.9, "isi": "NOVEMBER", "g": "b"}, {"a": 94, "b": 95.3, "isi": "Putus lagi…", "g": ""}, {"a": 95.6, "b": 99.6, "isi": "Tapi hati ini selalu tahu jalan pulang.", "g": ""}, {"a": 100.6, "b": 104.4, "isi": "DESEMBER", "g": "b"}, {"a": 101, "b": 104.4, "isi": "Banyak hal terjadi di tahun 2026.", "g": ""}, {"a": 104.8, "b": 108, "isi": "Tapi bertemu denganmu adalah hal yang tak pernah kubayangkan,", "g": ""}, {"a": 108.2, "b": 111.6, "isi": "dan jadi bagian paling indah.", "g": ""}, {"a": 112.9, "b": 116.8, "isi": "Terima kasih sudah hadir di hidupku, Ana.", "g": ""}, {"a": 117.6, "b": 122.4, "isi": "Tahun depan, kita tulis lagi ceritanya, ya?", "g": ""}, {"a": 123.4, "b": 127.6, "isi": "Ryan ♥ Ana", "g": ""}];
  var uji = /[?&]rekap=uji/.test(location.search), kotak = null, ditutup = false;
  var baca = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var siapa = function () { return baca('cc-user') || 'x'; };
  var waktunya = function () { return uji || Date.now() >= MULAI; };
  var css = document.createElement('style');
  css.textContent = '#rekap26{position:fixed;inset:0;z-index:860;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,sans-serif;-webkit-user-select:none;user-select:none}' +
    '#rekap26.kartu{background:rgba(38,12,40,.55);animation:r26muncul .5s ease}' +
    '#rekap26 .k{width:min(86vw,340px);padding:30px 24px 22px;border-radius:30px;text-align:center;background:linear-gradient(160deg,#fff5f8,#ffe1ea 55%,#ffe9c9);box-shadow:0 24px 70px rgba(90,10,50,.45),inset 0 0 0 2px #fff;animation:r26naik .8s cubic-bezier(.2,1.5,.4,1) both;position:relative}' +
    '#rekap26 .s{font-size:66px;line-height:1;animation:r26denyut 1.3s ease-in-out infinite}' +
    '#rekap26 h2{margin:12px 0 4px;font:700 30px Georgia,serif;color:#b32654}#rekap26 .k p{color:#7a4560;font-size:15px;line-height:1.5;margin:0 0 18px}' +
    '#rekap26 button{font:800 16px Nunito,system-ui,sans-serif;border:0;border-radius:99px;padding:14px 20px;cursor:pointer}' +
    '#rekap26 .buka{width:100%;color:#fff;background:linear-gradient(135deg,#ff6f96,#e23d72);box-shadow:0 8px 22px rgba(226,61,114,.45)}#rekap26 .nanti{background:none;color:#a0708a;font-size:14px;padding:12px 20px 2px}' +
    '#rekap26 .h{position:absolute;bottom:-20px;font-size:20px;animation:r26terbang 4s linear infinite;pointer-events:none}' +
    '#rekap26.putar{background:#0c0816}#rekap26 .bioskop{position:relative;overflow:hidden;background:#0c0816}#rekap26 video{width:100%;height:100%;display:block;object-fit:cover}' +
    '#rekap26 .t{position:absolute;left:6%;right:6%;bottom:8.5%;text-align:center;color:#fff;font-weight:800;line-height:1.3;text-shadow:0 2px 3px rgba(40,14,34,.75),0 0 16px rgba(40,14,34,.7);pointer-events:none}' +
    '#rekap26 .t.a{bottom:auto;top:13.5%}#rekap26 .t.b{bottom:auto;top:6.5%;font-family:Georgia,serif;color:#ffe9b8;letter-spacing:.09em}' +
    '#rekap26 .x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:3;width:42px;height:42px;padding:0;background:rgba(0,0,0,.35);color:#fff;font-size:18px;transition:opacity .4s}' +
    '#rekap26 .akhir{position:absolute;inset:0;z-index:2;display:none;flex-direction:column;gap:12px;align-items:center;justify-content:center;background:#0c0816;color:#ffe9b8;text-align:center}#rekap26 .akhir div{font:700 30px Georgia,serif;margin-bottom:12px;line-height:1.35}#rekap26 .akhir .buka{width:220px}#rekap26 .akhir .nanti{color:#ffd3e2}' +
    '#rekap26 .muat{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:46px;animation:r26denyut 1.1s infinite;pointer-events:none}' +
    '@keyframes r26muncul{from{opacity:0}}@keyframes r26naik{from{transform:translateY(60px) scale(.7);opacity:0}}@keyframes r26denyut{50%{transform:scale(1.13)}}@keyframes r26terbang{to{transform:translateY(-105vh) rotate(40deg);opacity:0}}';
  document.head.appendChild(css);
  function tutup() { if (kotak) { var v = kotak.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } kotak.remove(); kotak = null; } }
  function kartu() {
    tutup(); kotak = document.createElement('div'); kotak.id = 'rekap26'; kotak.className = 'kartu';
    var h = ''; for (var i = 0; i < 9; i++) h += '<span class="h" style="left:' + (5 + i * 11) + '%;animation-delay:-' + (i * 1.7 % 4) + 's">' + ['💗', '✨', '🌸'][i % 3] + '</span>';
    kotak.innerHTML = h + '<div class="k"><div class="s">💌</div><h2>Rekap 2026</h2><p>Selamat tahun baru!<br>Ada sebuah cerita kecil untukmu.<br><small>Nyalakan suaranya, ya 🔊</small></p><button class="buka" type="button">Buka ceritanya ♥</button><button class="nanti" type="button">Nanti saja</button></div>';
    document.body.appendChild(kotak);
    kotak.querySelector('.buka').onclick = putar; kotak.querySelector('.nanti').onclick = function () { ditutup = true; tutup(); };
    if (navigator.vibrate) try { navigator.vibrate([60, 60, 60]); } catch (e) {}
  }
  function putar() {
    tutup(); var o = kotak = document.createElement('div'); o.id = 'rekap26'; o.className = 'putar';
    o.innerHTML = '<div class="bioskop"><div class="muat">💗</div><video playsinline webkit-playsinline preload="auto"></video><div class="teks"></div><div class="akhir"><div>Rekap 2026<br>♥</div><button class="buka" type="button">Putar lagi</button><button class="nanti" type="button">Kembali ke obrolan</button></div></div><button class="x" type="button" aria-label="Tutup">✕</button>';
    document.body.appendChild(o);
    var b = o.querySelector('.bioskop'), v = o.querySelector('video'), w = o.querySelector('.teks'), akhir = o.querySelector('.akhir'), muat = o.querySelector('.muat'), x = o.querySelector('.x'), aktif = [], jam;
    function ukur() { var W = o.clientWidth, H = o.clientHeight, l = Math.min(W, H * 9 / 16); b.style.width = l + 'px'; b.style.height = Math.min(H, l * 16 / 9) + 'px'; w.style.fontSize = l * 0.061 + 'px'; }
    function redup() { x.style.opacity = 1; clearTimeout(jam); jam = setTimeout(function () { x.style.opacity = 0.15; }, 2500); }
    TEKS.forEach(function (k) { var d = document.createElement('div'); d.className = 't ' + k.g; d.style.opacity = 0; if (k.g === 'b') d.style.fontSize = '1.65em'; d.textContent = k.isi; w.appendChild(d); aktif.push(d); });
    function gerak() {
      if (kotak !== o) { window.removeEventListener('resize', ukur); return; }
      var t = v.currentTime; TEKS.forEach(function (k, i) { var a = t < k.a || t > k.b ? 0 : Math.min(1, (t - k.a) / 0.4, (k.b - t) / 0.35); if (aktif[i]._a !== a) { aktif[i]._a = a; aktif[i].style.opacity = a; aktif[i].style.transform = 'translateY(' + (1 - a) * 8 + 'px)'; } });
      requestAnimationFrame(gerak);
    }
    v.onplaying = function () { muat.style.display = 'none'; }; v.onwaiting = function () { muat.style.display = 'flex'; };
    v.onerror = function () { if (kotak === o && v.getAttribute('src')) { muat.style.animation = 'none'; muat.style.cssText += ';font-size:16px;color:#fff;padding:30px;text-align:center'; muat.textContent = 'Video belum bisa dimuat. Periksa internet, lalu buka lagi.'; } };
    v.ontimeupdate = function () { if (!v.paused) document.dispatchEvent(new Event('mousemove')); }; // layar kunci menunggu sampai film selesai
    v.onended = function () { try { localStorage.setItem(KUNCI + siapa(), '1'); } catch (e) {} akhir.style.display = 'flex'; };
    v.onclick = function () { redup(); if (v.paused) v.play(); else v.pause(); };
    akhir.querySelector('.buka').onclick = function () { akhir.style.display = 'none'; v.currentTime = 0; v.play(); };
    akhir.querySelector('.nanti').onclick = tutup; x.onclick = function () { ditutup = true; tutup(); };
    window.addEventListener('resize', ukur); ukur(); redup(); v.src = VIDEO; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    var p = v.play(); if (p && p.catch) p.catch(function () {}); requestAnimationFrame(gerak);
  }
  window.putarRekap26 = function () { putar(); };
  setInterval(function () {
    var btn = document.getElementById('btn-rekap26'); if (btn) btn.style.display = waktunya() ? 'block' : 'none';
    if (!waktunya() || kotak || ditutup || document.hidden) return;
    var chat = document.getElementById('screen-chat'), kunci = document.getElementById('lock-overlay');
    if (!chat || !chat.classList.contains('active') || (kunci && !kunci.classList.contains('hidden')) || document.getElementById('blokirApp')) return;
    if (!uji && baca(KUNCI + siapa())) return;
    if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.value) return; // sedang mengetik
    kartu();
  }, 1200);
})();
