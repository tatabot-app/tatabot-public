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

// Bấm vào ảnh để xem phóng to.
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'lb';
  var big = document.createElement('img');
  dlg.appendChild(big);
  document.body.appendChild(dlg);
  dlg.addEventListener('click', function () { dlg.close(); });
  document.querySelectorAll('figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      if (dlg.showModal) dlg.showModal();
    });
  });
})();
