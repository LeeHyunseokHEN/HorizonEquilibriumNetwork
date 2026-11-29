(function () {
  var progress = document.getElementById('progress');
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var headings = tocLinks.map(function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    return el ? { id: el.id, el: el, link: a } : null;
  }).filter(Boolean);

  function onScroll() {
    if (progress) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    }
    if (headings.length) {
      var offset = 120, current = headings[0];
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].el.getBoundingClientRect().top <= offset) current = headings[i];
      }
      for (var j = 0; j < headings.length; j++) {
        headings[j].link.classList.toggle('active', headings[j] === current);
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
