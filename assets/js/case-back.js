(function () {
  var link = document.querySelector('.case-main > .back-link');
  if (!link) return;

  var referrerPath = '';
  var cameFromSite = false;

  try {
    var referrer = new URL(document.referrer);
    if (referrer.origin === window.location.origin) {
      cameFromSite = true;
      referrerPath = referrer.pathname.replace(/\/+$/, '');
    }
  } catch (error) {
    // No referrer, or an invalid one. The markup fallback is the projects list.
  }

  if (cameFromSite) {
    if (referrerPath === '' || referrerPath === '/index.html') {
      link.href = '../index.html';
      link.textContent = '\u2190 Back to portfolio';
    } else if (referrerPath === '/projects' || referrerPath === '/projects/index.html') {
      link.href = '../projects/';
      link.textContent = '\u2190 Back to projects';
    }
  }

  link.addEventListener('click', function (event) {
    if (!cameFromSite || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (referrerPath !== '' && referrerPath !== '/index.html' && referrerPath !== '/projects' && referrerPath !== '/projects/index.html') return;
    if (window.history.length < 2) return;
    event.preventDefault();
    window.history.back();
  });
})();
