// Link tải luôn trỏ tới bản mới nhất được ghi trong latest.json (do workflow phát hành cập nhật).
(function () {
  var FALLBACK = 'https://github.com/tatabot-app/tatabot-public/releases/latest';
  var links = document.querySelectorAll('[data-download]');
  var labels = document.querySelectorAll('[data-version]');
  links.forEach(function (a) { a.href = FALLBACK; });
  fetch('latest.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (m) {
      var p = m.platforms && m.platforms['windows-x86_64'];
      if (!p || !/^https:\/\/tatabot-app\.github\.io\//.test(p.url || '')) return;
      links.forEach(function (a) { a.href = p.url; });
      labels.forEach(function (l) { l.textContent = 'v' + m.version; });
    })
    .catch(function () { /* giữ liên kết dự phòng */ });
})();

// Bảng chọn chế độ ở trang chủ.
(function () {
  var buttons = document.querySelectorAll('.rail button');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (o) {
        o.setAttribute('aria-pressed', String(o === b));
        document.getElementById(o.getAttribute('aria-controls')).hidden = o !== b;
      });
    });
  });
})();

// Bấm vào ảnh để xem phóng to. Ảnh nằm trong nút để dùng được bằng bàn phím.
(function () {
  var dlg = document.createElement('dialog');
  if (!dlg.showModal) return;
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'Ảnh phóng to, bấm để đóng');
  var big = document.createElement('img');
  dlg.appendChild(big);
  document.body.appendChild(dlg);
  dlg.addEventListener('click', function () { dlg.close(); });
  document.querySelectorAll('figure > img').forEach(function (img) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'zoom';
    b.title = 'Phóng to';
    img.replaceWith(b);
    b.appendChild(img);
    b.addEventListener('click', function () {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      dlg.showModal();
    });
  });
})();
