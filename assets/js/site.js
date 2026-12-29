// Shared behaviour for every tour page.
(function () {
  // Lightbox: any <img data-g> opens full-screen on tap.
  var lb = document.getElementById('lb');
  if (lb) {
    var im = lb.querySelector('img');
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t.hasAttribute && t.hasAttribute('data-g')) { im.src = t.src; lb.classList.add('on'); }
      else if (lb.classList.contains('on')) { lb.classList.remove('on'); }
    });
  }
  // Countdown: <p class="cd" data-deadline="YYYY-MM-DDTHH:MM" data-text="... {d} ...">
  // The text disappears automatically once the deadline has passed.
  document.querySelectorAll('[data-deadline]').forEach(function (el) {
    try {
      var d = Math.ceil((new Date(el.getAttribute('data-deadline')) - new Date()) / 864e5);
      if (d > 0) el.textContent = el.getAttribute('data-text').replace('{d}', d);
    } catch (e) {}
  });
  // Phone: the pinned WhatsApp button shows only between the first screen and the last call.
  var st = document.querySelector('.stick'), hero = document.querySelector('.hero'), last = document.getElementById('contacts');
  if (st && hero && last && 'IntersectionObserver' in window) {
    var seen = new Set([hero]);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      st.classList.toggle('on', seen.size === 0);
    });
    io.observe(hero); io.observe(last);
  }
})();
